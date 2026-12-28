import { business } from "@/lib/site";

export type EnquiryEmailData = {
  reference: string;
  submittedAt: string;
  fullName: string;
  email: string;
  mobile: string;
  travelOption: "road" | "air";
  packageName: string | null;
  packageDetails: string | null;
  preferredDate: string;
  adults: number;
  children: number;
  pickupLocation: string;
  messagingConsentAt: string | null;
  specialRequirements: string | null;
  message: string | null;
};

type EmailContent = {
  subject: string;
  text: string;
  html: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function safeSubject(value: string) {
  return value.replace(/[\r\n\0-\x1f\x7f]/g, " ").replace(/\s+/g, " ").trim();
}

function formatSubmissionDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unavailable";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function detailsRows(data: EnquiryEmailData) {
  return [
    ["Reference ID", data.reference],
    ["Selected package", data.packageName || "Not specified"],
    ["Package quote details", data.packageDetails || "No specific quote selected"],
    ["Travel type", data.travelOption === "air" ? "Air / helicopter enquiry" : "Road"],
    ["Travel date", data.preferredDate],
    ["Travellers", `${data.adults} adult(s), ${data.children} child(ren)`],
    ["Pickup location", data.pickupLocation],
    ["Mobile number", data.mobile],
    ["WhatsApp / SMS updates consent", data.messagingConsentAt ? "Yes" : "No"],
    ["Special requirements", data.specialRequirements || "None provided"],
    ["Additional message", data.message || "None provided"],
  ] as const;
}

function detailsTable(rows: ReadonlyArray<readonly [string, string]>) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:11px 12px;border-bottom:1px solid #e8ebee;color:#526174;font:13px Arial,sans-serif;width:38%;vertical-align:top">${escapeHtml(label)}</td><td style="padding:11px 12px;border-bottom:1px solid #e8ebee;color:#16263b;font:600 13px Arial,sans-serif;vertical-align:top;word-break:break-word">${escapeHtml(value)}</td></tr>`,
    )
    .join("")}</table>`;
}

function emailLayout(content: string) {
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="x-apple-disable-message-reformatting"><title>${escapeHtml(business.name)}</title>
<style>@media screen and (max-width:620px){.email-shell{width:100%!important}.email-pad{padding:22px 18px!important}.email-title{font-size:25px!important}.email-button{display:block!important;text-align:center!important;margin:10px 0!important}}</style></head>
<body style="margin:0;padding:0;background:#f3f5f7;color:#16263b;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f5f7"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" class="email-shell" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:100%;background:#fff;border:1px solid #e5e9ed">
<tr><td class="email-pad" style="padding:24px 32px;background:#102d46">
<img src="https://chardhambookingonline.com/chardham-booking-online-logo.png" width="180" alt="Chardham Booking Online" style="display:block;width:180px;max-width:65%;height:auto;border:0">
<p style="margin:12px 0 0;color:#e3bd73;font:12px Arial,sans-serif;letter-spacing:.04em">A Part of VacationHolidays</p>
</td></tr>
${content}
<tr><td class="email-pad" style="padding:22px 32px;background:#f8f6f1;border-top:1px solid #e8ebee">
<p style="margin:0 0 8px;color:#16263b;font:600 13px Arial,sans-serif">${escapeHtml(business.name)} · A Part of VacationHolidays</p>
<p style="margin:0 0 8px;color:#526174;font:12px/1.7 Arial,sans-serif">Call <a href="tel:+918077064895" style="color:#102d46">+91-8077064895</a> · <a href="https://chardhambookingonline.com" style="color:#102d46">chardhambookingonline.com</a></p>
<p style="margin:0;color:#728093;font:11px/1.6 Arial,sans-serif">Please do not treat this enquiry email as confirmation of a booking or payment.</p>
</td></tr>
</table></td></tr></table></body></html>`;
}

export function buildCustomerEnquiryEmail(data: EnquiryEmailData): EmailContent {
  const rows = detailsRows(data);
  const text = [
    `Hello ${data.fullName},`,
    "",
    `We have received your Chardham Yatra enquiry. Your reference is ${data.reference}. Our travel team will contact you shortly.`,
    "This is an enquiry confirmation only. It is not a confirmed booking or payment confirmation.",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    `${business.name} — A Part of VacationHolidays`,
    `WhatsApp / call: ${business.phone}`,
    "https://chardhambookingonline.com",
  ].join("\n");
  const html = emailLayout(`
<tr><td class="email-pad" style="padding:32px">
<p style="margin:0 0 10px;color:#aa7a25;font:700 11px Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase">Enquiry received · ${escapeHtml(data.reference)}</p>
<h1 class="email-title" style="margin:0 0 14px;color:#102d46;font:400 30px Georgia,serif">Thank you, ${escapeHtml(data.fullName)}.</h1>
<p style="margin:0 0 14px;color:#526174;font:14px/1.75 Arial,sans-serif">We have received your yatra enquiry. Our travel team will review the details and contact you shortly.</p>
<p style="margin:0 0 22px;padding:12px 14px;border-left:3px solid #c99a45;background:#fbf7ef;color:#584b35;font:12px/1.7 Arial,sans-serif"><strong>This is an enquiry confirmation only.</strong> It is not a confirmed booking or payment confirmation. Travel arrangements are confirmed separately by our team.</p>
<h2 style="margin:0 0 10px;color:#102d46;font:600 16px Georgia,serif">Your enquiry details</h2>
${detailsTable(rows)}
<p style="margin:24px 0 10px;color:#526174;font:13px/1.6 Arial,sans-serif">Questions? Message our travel team on WhatsApp.</p>
<a class="email-button" href="${business.whatsappHref}" style="display:inline-block;padding:12px 18px;background:#c99a45;color:#102d46;font:700 13px Arial,sans-serif;text-decoration:none">Chat on WhatsApp · +91-8077064895</a>
</td></tr>`);
  return {
    subject: "Your Chardham Yatra Enquiry Has Been Received!",
    text,
    html,
  };
}

export function buildOwnerEnquiryEmail(data: EnquiryEmailData): EmailContent {
  const rows = [
    ["Reference ID", data.reference],
    ["Submitted", formatSubmissionDate(data.submittedAt)],
    ["Customer name", data.fullName],
    ["Customer email", data.email],
    ["Customer phone", data.mobile],
    ...detailsRows(data).slice(1).filter(([label]) => label !== "Mobile number"),
  ] as const;
  const text = [
    "NEW BOOKING ENQUIRY",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
  ].join("\n");
  const html = emailLayout(`
<tr><td class="email-pad" style="padding:32px">
<p style="margin:0 0 10px;color:#aa7a25;font:700 11px Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase">New customer request</p>
<h1 class="email-title" style="margin:0 0 8px;color:#102d46;font:400 29px Georgia,serif">NEW ENQUIRY</h1>
<p style="margin:0 0 22px;color:#526174;font:13px/1.6 Arial,sans-serif">Reference <strong style="color:#102d46">${escapeHtml(data.reference)}</strong> · Submitted ${escapeHtml(formatSubmissionDate(data.submittedAt))}</p>
${detailsTable(rows)}
<p style="margin:22px 0 0;color:#526174;font:13px/1.7 Arial,sans-serif">Reply directly to this email to respond to the customer, or use the quick links below.</p>
<p style="margin:14px 0 0;font:13px/1.8 Arial,sans-serif"><a href="mailto:${encodeURIComponent(data.email)}" style="color:#102d46">Email ${escapeHtml(data.email)}</a><br><a href="tel:${escapeHtml(data.mobile.replace(/[^\d+]/g, ""))}" style="color:#102d46">Call ${escapeHtml(data.mobile)}</a></p>
</td></tr>`);
  return {
    subject: `New Booking Enquiry – ${safeSubject(data.fullName)} – ${data.reference}`,
    text,
    html,
  };
}
