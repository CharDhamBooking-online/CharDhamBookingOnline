import { createHash, randomBytes } from "node:crypto";
import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";
import { enquirySchema } from "@/lib/enquiry-schema";
import { business, yatraCategories } from "@/lib/site";
import { getMsg91Configuration, sendMsg91Sms, sendMsg91WhatsApp, toMsg91Mobile } from "@/lib/msg91";

function configuration() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!url || !serviceKey || !resendKey || !from) return null;
  return {
    database: createClient(url, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    }),
    mailer: new Resend(resendKey),
    from,
    msg91: getMsg91Configuration(),
  };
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
      { message: "The enquiry service is not configured yet. Please contact us by phone or email." },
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

  const { database, mailer, from } = services;
  let record = await database
    .from("enquiries")
    .select("id, reference, business_notified_at, customer_acknowledged_at, customer_whatsapp_submitted_at, business_whatsapp_submitted_at, customer_sms_submitted_at, business_sms_submitted_at")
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
        package_name: packageName || null,
        messaging_consent_at: new Date().toISOString(),
        preferred_date: enquiry.preferredDate,
        adults: enquiry.adults,
        children: enquiry.children,
        pickup_location: enquiry.pickupLocation,
        special_requirements: enquiry.specialRequirements || null,
        message: enquiry.message || null,
      })
      .select("id, reference, business_notified_at, customer_acknowledged_at, customer_whatsapp_submitted_at, business_whatsapp_submitted_at, customer_sms_submitted_at, business_sms_submitted_at")
      .single();

    if (inserted.error) {
      const retryLookup = await database
        .from("enquiries")
        .select("id, reference, business_notified_at, customer_acknowledged_at, customer_whatsapp_submitted_at, business_whatsapp_submitted_at, customer_sms_submitted_at, business_sms_submitted_at")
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

  if (!saved.business_notified_at) {
    const details = enquiryDetails(saved.reference, enquiry, packageNames);
    const notification = await mailer.emails.send({
      from,
      to: business.email,
      replyTo: enquiry.email,
      subject: `New Chardham enquiry ${saved.reference}`,
      text: details,
    });

    if (notification.error) {
      await database.from("enquiries").update({ notification_status: "failed" }).eq("id", saved.id);
      return Response.json(
        { saved: true, reference: saved.reference, message: `Your enquiry was recorded as ${saved.reference}, but we could not notify our team by email. Please call ${business.phone} to follow up.` },
        { status: 502 },
      );
    }
    const marked = await database
      .from("enquiries")
      .update({ business_notified_at: new Date().toISOString(), notification_status: "pending" })
      .eq("id", saved.id);
    if (marked.error) {
      return Response.json(
        { saved: true, reference: saved.reference, message: `Your enquiry was recorded as ${saved.reference}, but its email status could not be saved. Please call ${business.phone} to follow up.` },
        { status: 502 },
      );
    }
  }

  if (!saved.customer_acknowledged_at) {
    const details = enquiryDetails(saved.reference, enquiry, packageNames);
    const acknowledgement = await mailer.emails.send({
      from,
      to: enquiry.email,
      subject: `We received your Chardham enquiry ${saved.reference}`,
      text: `Thank you for contacting ${business.name}. Your enquiry draft is below. This is not a booking confirmation. Our team will contact you to discuss the details. For urgent follow-up, call ${business.phone}.\n\n${details}`,
    });
    if (acknowledgement.error) {
      await database.from("enquiries").update({ notification_status: "failed" }).eq("id", saved.id);
      return Response.json(
        { saved: true, reference: saved.reference, message: `Your enquiry was recorded as ${saved.reference}, but we could not send the acknowledgement email. Please call ${business.phone} to follow up.` },
        { status: 502 },
      );
    }
    const marked = await database
      .from("enquiries")
      .update({
        customer_acknowledged_at: new Date().toISOString(),
        notification_status: "sent",
      })
      .eq("id", saved.id);
    if (marked.error) {
      return Response.json(
        { saved: true, reference: saved.reference, message: `Your enquiry was recorded as ${saved.reference}, but its notification status could not be saved. Please call ${business.phone} to follow up.` },
        { status: 502 },
      );
    }
  }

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
        message: `Your enquiry notifications were submitted, but their status could not be saved. Please keep reference ${saved.reference} for follow-up.`,
      },
      { status: 502 },
    );
  }

  return Response.json(
    { saved: true, reference: saved.reference },
    { status: 201 },
  );
}
