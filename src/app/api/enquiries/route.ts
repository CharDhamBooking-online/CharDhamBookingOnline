import { createHash, randomBytes } from "node:crypto";
import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";
import { enquirySchema } from "@/lib/enquiry-schema";
import { business, yatraCategories } from "@/lib/site";
import {
  buildCustomerEnquiryEmail,
  buildOwnerEnquiryEmail,
  type EnquiryEmailData,
} from "@/lib/enquiry-email";
import { getMsg91Configuration, sendMsg91Sms, sendMsg91WhatsApp, toMsg91Mobile } from "@/lib/msg91";

function configuration() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.FROM_EMAIL || process.env.RESEND_FROM_EMAIL;
  const ownerEmail = process.env.OWNER_EMAIL || business.email;
  if (!url || !serviceKey) return null;
  return {
    database: createClient(url, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    }),
    mailer: resendKey ? new Resend(resendKey) : null,
    from,
    ownerEmail,
    msg91: getMsg91Configuration(),
  };
}

type EmailStatus = "pending" | "sending" | "sent" | "failed";
type EmailRecipient = "customer" | "owner";

type SavedEnquiry = Omit<EnquiryEmailData, "submittedAt"> & {
  id: string;
  created_at: string;
  customer_email_status: EmailStatus;
  owner_email_status: EmailStatus;
};

function emailStatusColumn(recipient: EmailRecipient) {
  return recipient === "customer" ? "customer_email_status" : "owner_email_status";
}

function emailSentAtColumn(recipient: EmailRecipient) {
  return recipient === "customer" ? "customer_email_sent_at" : "owner_email_sent_at";
}

function emailErrorCategory(statusCode: number | undefined) {
  if (statusCode === 401) return "authentication_rejected";
  if (statusCode === 403) return "sender_not_authorized";
  if (statusCode === 422) return "invalid_email_request";
  if (statusCode === 429) return "provider_rate_limited";
  if (statusCode !== undefined && statusCode >= 500) return "provider_unavailable";
  return "provider_error";
}

function getErrorStatusCode(error: unknown) {
  if (typeof error !== "object" || error === null || !("statusCode" in error)) return undefined;
  const statusCode = error.statusCode;
  return typeof statusCode === "number" ? statusCode : undefined;
}

function emailData(enquiry: SavedEnquiry): EnquiryEmailData {
  return {
    reference: enquiry.reference,
    submittedAt: enquiry.created_at,
    fullName: enquiry.fullName,
    email: enquiry.email,
    mobile: enquiry.mobile,
    travelOption: enquiry.travelOption,
    packageName: enquiry.packageName,
    preferredDate: enquiry.preferredDate,
    adults: enquiry.adults,
    children: enquiry.children,
    pickupLocation: enquiry.pickupLocation,
    messagingConsentAt: enquiry.messagingConsentAt,
    specialRequirements: enquiry.specialRequirements,
    message: enquiry.message,
    packageDetails: enquiry.packageDetails || null,
  };
}

async function setEmailStatus(
  services: NonNullable<ReturnType<typeof configuration>>,
  enquiry: SavedEnquiry,
  recipient: EmailRecipient,
  status: Exclude<EmailStatus, "pending" | "sending">,
) {
  const statusColumn = emailStatusColumn(recipient);
  const sentAtColumn = emailSentAtColumn(recipient);
  const timestamp = new Date().toISOString();
  const update = {
    [statusColumn]: status,
    ...(status === "sent" ? { [sentAtColumn]: timestamp } : {}),
    ...(status === "sent" && recipient === "customer" ? { customer_acknowledged_at: timestamp } : {}),
    ...(status === "sent" && recipient === "owner" ? { business_notified_at: timestamp } : {}),
  };
  const { error } = await services.database
    .from("enquiries")
    .update(update)
    .eq("id", enquiry.id);
  if (error) {
    console.error("Could not save enquiry email status.", {
      recipient,
      code: error.code,
    });
    return false;
  }
  return true;
}

async function sendEnquiryEmail(
  services: NonNullable<ReturnType<typeof configuration>>,
  enquiry: SavedEnquiry,
  recipient: EmailRecipient,
): Promise<EmailStatus> {
  const statusColumn = emailStatusColumn(recipient);
  const currentStatus = enquiry[statusColumn];
  if (currentStatus !== "pending") return currentStatus;

  const { data: claim, error: claimError } = await services.database
    .from("enquiries")
    .update({ [statusColumn]: "sending" })
    .eq("id", enquiry.id)
    .eq(statusColumn, "pending")
    .select("id")
    .maybeSingle();
  if (claimError) {
    console.error("Could not claim enquiry email delivery.", {
      recipient,
      code: claimError.code,
    });
    return "pending";
  }
  if (!claim) return "sending";

  const recipientEmail = recipient === "customer" ? enquiry.email : services.ownerEmail;
  if (!services.mailer || !services.from || !recipientEmail) {
    console.error("Enquiry email delivery is not configured.", {
      recipient,
      missingApiKey: !services.mailer,
      missingFromAddress: !services.from,
      missingRecipient: !recipientEmail,
    });
    await setEmailStatus(services, enquiry, recipient, "failed");
    return "failed";
  }

  const data = emailData(enquiry);
  const email = recipient === "customer"
    ? buildCustomerEnquiryEmail(data)
    : buildOwnerEnquiryEmail(data);
  try {
    const result = await services.mailer.emails.send({
      from: services.from,
      to: recipientEmail,
      subject: email.subject,
      text: email.text,
      html: email.html,
      ...(recipient === "owner" ? { replyTo: enquiry.email } : {}),
    });
    if (result.error) {
      const statusCode = getErrorStatusCode(result.error);
      console.error("Resend rejected an enquiry email.", {
        recipient,
        statusCode,
        category: emailErrorCategory(statusCode),
      });
      await setEmailStatus(services, enquiry, recipient, "failed");
      return "failed";
    }
  } catch (error) {
    const statusCode = getErrorStatusCode(error);
    console.error("Resend enquiry email request failed.", {
      recipient,
      statusCode,
      category: emailErrorCategory(statusCode),
    });
    await setEmailStatus(services, enquiry, recipient, "failed");
    return "failed";
  }

  return await setEmailStatus(services, enquiry, recipient, "sent")
    ? "sent"
    : "sending";
}

function enquiryDetails(
  reference: string,
  enquiry: ReturnType<typeof enquirySchema.parse>,
  packageNames: string[],
) {
  return [
    `Reference: ${reference}`,
    `Name: ${enquiry.fullName}`,
    `Mobile: ${enquiry.mobile}`,
    `Email: ${enquiry.email}`,
    `Travel option: ${enquiry.travelOption === "air" ? "Chardham by Air / Helicopter" : "Chardham by Road"}`,
    `What to explore: ${packageNames.join(", ") || "Not specified"}`,
    `Package quote details: ${enquiry.packageDetails || "No specific quote selected"}`,
    `Preferred date: ${enquiry.preferredDate}`,
    `Adults: ${enquiry.adults}`,
    `Children: ${enquiry.children}`,
    `Pickup: ${enquiry.pickupLocation}`,
    `Special requirements: ${enquiry.specialRequirements || "None provided"}`,
    `Additional message: ${enquiry.message || "None provided"}`,
  ].join("\n");
}

function uniqueRecipients(mobiles: string[], message: string) {
  return [...new Set(mobiles)].map((mobile) => ({ mobile, message }));
}

function newReference() {
  return `CHB-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return Response.json({ message: "Invalid request origin." }, { status: 403 });
      }
    } catch {
      return Response.json({ message: "Invalid request origin." }, { status: 403 });
    }
  }

  const services = configuration();
  if (!services) {
    return Response.json(
      { message: "The enquiry service is temporarily unavailable. Please contact us by phone or email." },
      { status: 503 },
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return Response.json({ message: "Please check your enquiry details and try again." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return Response.json({ message: "Please check the highlighted enquiry details and try again." }, { status: 400 });
  }
  const enquiry = parsed.data;
  const packageNames = yatraCategories
    .filter(({ id }) => enquiry.selectedPackages.includes(id))
    .map(({ title }) => title);
  const packageName = packageNames.join(", ");
  if (enquiry.website) {
    return Response.json({ message: "Please check your enquiry details and try again." }, { status: 400 });
  }
  if (new Date(`${enquiry.preferredDate}T00:00:00Z`) < new Date(new Date().toISOString().slice(0, 10) + "T00:00:00Z")) {
    return Response.json({ message: "Choose a travel date that is today or later." }, { status: 400 });
  }

  const forwardedIp = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!forwardedIp) {
    return Response.json({ message: "The enquiry service could not verify this request. Please contact us directly." }, { status: 503 });
  }
  const ipHash = createHash("sha256").update(forwardedIp).digest("hex");
  const { data: withinLimit, error: rateError } = await services.database.rpc(
    "consume_enquiry_rate_limit",
    { p_key: ipHash },
  );
  if (rateError) {
    return Response.json({ message: "The enquiry service is temporarily unavailable. Please contact us directly." }, { status: 503 });
  }
  if (!withinLimit) {
    return Response.json({ message: "Too many enquiries were sent from this connection. Please try again later." }, { status: 429 });
  }

  const { database } = services;
  let record = await database
    .from("enquiries")
    .select("id, reference, full_name, email, mobile, travel_option, package_name, package_details, preferred_date, adults, children, pickup_location, messaging_consent_at, special_requirements, message, created_at, customer_email_status, owner_email_status, business_notified_at, customer_acknowledged_at, customer_whatsapp_submitted_at, business_whatsapp_submitted_at, customer_sms_submitted_at, business_sms_submitted_at")
    .eq("submission_id", enquiry.submissionId)
    .maybeSingle();

  if (record.error) {
    return Response.json({ message: "We could not save your enquiry. Please contact us directly." }, { status: 503 });
  }

  if (!record.data) {
    const inserted = await database
      .from("enquiries")
      .insert({
        submission_id: enquiry.submissionId,
        reference: newReference(),
        full_name: enquiry.fullName,
        mobile: enquiry.mobile,
        email: enquiry.email,
        travel_option: enquiry.travelOption,
        package_name:
          enquiry.packageDetails?.split(" · ")[0] || packageName || null,
        package_details: enquiry.packageDetails || null,
        messaging_consent_at: new Date().toISOString(),
        preferred_date: enquiry.preferredDate,
        adults: enquiry.adults,
        children: enquiry.children,
        pickup_location: enquiry.pickupLocation,
        special_requirements: enquiry.specialRequirements || null,
        message: enquiry.message || null,
      })
      .select("id, reference, full_name, email, mobile, travel_option, package_name, package_details, preferred_date, adults, children, pickup_location, messaging_consent_at, special_requirements, message, created_at, customer_email_status, owner_email_status, business_notified_at, customer_acknowledged_at, customer_whatsapp_submitted_at, business_whatsapp_submitted_at, customer_sms_submitted_at, business_sms_submitted_at")
      .single();

    if (inserted.error) {
      const retryLookup = await database
        .from("enquiries")
        .select("id, reference, full_name, email, mobile, travel_option, package_name, package_details, preferred_date, adults, children, pickup_location, messaging_consent_at, special_requirements, message, created_at, customer_email_status, owner_email_status, business_notified_at, customer_acknowledged_at, customer_whatsapp_submitted_at, business_whatsapp_submitted_at, customer_sms_submitted_at, business_sms_submitted_at")
        .eq("submission_id", enquiry.submissionId)
        .maybeSingle();
      if (retryLookup.error || !retryLookup.data) {
        return Response.json({ message: "We could not save your enquiry. Please contact us directly." }, { status: 503 });
      }
      record = retryLookup;
    } else {
      record = inserted;
    }
  }

  const saved = record.data;
  if (!saved) {
    return Response.json({ message: "We could not save your enquiry. Please contact us directly." }, { status: 503 });
  }

  const savedEnquiry: SavedEnquiry = {
    id: saved.id,
    reference: saved.reference,
    created_at: saved.created_at,
    fullName: saved.full_name,
    email: saved.email,
    mobile: saved.mobile,
    travelOption: saved.travel_option,
    packageName: saved.package_name,
    preferredDate: saved.preferred_date,
    adults: saved.adults,
    children: saved.children,
    pickupLocation: saved.pickup_location,
    messagingConsentAt: saved.messaging_consent_at,
    specialRequirements: saved.special_requirements,
    message: saved.message,
    packageDetails: saved.package_details,
    customer_email_status: saved.customer_email_status,
    owner_email_status: saved.owner_email_status,
  };
  const [customerEmailStatus, ownerEmailStatus] = await Promise.all([
    sendEnquiryEmail(services, savedEnquiry, "customer"),
    sendEnquiryEmail(services, savedEnquiry, "owner"),
  ]);
  const emailState = customerEmailStatus === "sent" && ownerEmailStatus === "sent"
    ? "sent"
    : customerEmailStatus === "failed" || ownerEmailStatus === "failed"
      ? "failed"
      : "pending";

  const { msg91 } = services;
  if (!msg91) {
    const { error } = await database
      .from("enquiries")
      .update({ notification_status: "failed" })
      .eq("id", saved.id);
    if (error) console.error("Could not record missing MSG91 configuration.", error);
    return Response.json(
      {
        saved: true,
        reference: saved.reference,
        emailState,
        phoneNotificationState: "not-configured",
      },
      { status: 201 },
    );
  }

  const message = enquiryDetails(saved.reference, enquiry, packageNames);
  const customerMobile = toMsg91Mobile(enquiry.mobile);
  const businessMobile = toMsg91Mobile(business.phone);
  const needsCustomerWhatsApp = !saved.customer_whatsapp_submitted_at;
  const needsBusinessWhatsApp = !saved.business_whatsapp_submitted_at;
  const needsCustomerSms = !saved.customer_sms_submitted_at;
  const needsBusinessSms = !saved.business_sms_submitted_at;
  const failedNotifications: string[] = [];

  if (needsCustomerWhatsApp || needsBusinessWhatsApp) {
    try {
      await sendMsg91WhatsApp(
        msg91,
        uniqueRecipients(
          [
            ...(needsCustomerWhatsApp ? [customerMobile] : []),
            ...(needsBusinessWhatsApp ? [businessMobile] : []),
          ],
          message,
        ),
      );
      const submittedAt = new Date().toISOString();
      const { error } = await database
        .from("enquiries")
        .update({
          ...(needsCustomerWhatsApp ? { customer_whatsapp_submitted_at: submittedAt } : {}),
          ...(needsBusinessWhatsApp ? { business_whatsapp_submitted_at: submittedAt } : {}),
        })
        .eq("id", saved.id);
      if (error) {
        console.error("Could not record MSG91 WhatsApp submission status.", error);
        failedNotifications.push("WhatsApp status");
      }
    } catch (error) {
      console.error("MSG91 WhatsApp notification failed.", error);
      failedNotifications.push("WhatsApp");
    }
  }

  if (needsCustomerSms || needsBusinessSms) {
    try {
      await sendMsg91Sms(
        msg91,
        uniqueRecipients(
          [
            ...(needsCustomerSms ? [customerMobile] : []),
            ...(needsBusinessSms ? [businessMobile] : []),
          ],
          message,
        ),
      );
      const submittedAt = new Date().toISOString();
      const { error } = await database
        .from("enquiries")
        .update({
          ...(needsCustomerSms ? { customer_sms_submitted_at: submittedAt } : {}),
          ...(needsBusinessSms ? { business_sms_submitted_at: submittedAt } : {}),
        })
        .eq("id", saved.id);
      if (error) {
        console.error("Could not record MSG91 SMS submission status.", error);
        failedNotifications.push("SMS status");
      }
    } catch (error) {
      console.error("MSG91 SMS notification failed.", error);
      failedNotifications.push("SMS");
    }
  }

  if (failedNotifications.length > 0) {
    const { error } = await database
      .from("enquiries")
      .update({ notification_status: "failed" })
      .eq("id", saved.id);
    if (error) console.error("Could not record failed enquiry notifications.", error);
    return Response.json(
      {
        saved: true,
        reference: saved.reference,
        emailState,
        phoneNotificationState: "partial",
      },
      { status: 201 },
    );
  }

  const markedSent = await database
    .from("enquiries")
    .update({ notification_status: "sent" })
    .eq("id", saved.id);
  if (markedSent.error) {
    return Response.json(
      {
        saved: true,
        reference: saved.reference,
        emailState,
        message: `Your enquiry notifications were submitted, but their status could not be saved. Please keep reference ${saved.reference} for follow-up.`,
      },
      { status: 502 },
    );
  }

  return Response.json(
    { saved: true, reference: saved.reference, emailState },
    { status: 201 },
  );
}
