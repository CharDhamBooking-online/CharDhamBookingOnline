import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin-shell";
import { requireAdmin } from "@/lib/admin";

export const metadata: Metadata = {
  title: "Enquiry Details",
  robots: { index: false, follow: false },
};

const emailStatusLabel = (status: string) =>
  status === "sent" ? "Accepted by Resend" : status.replaceAll("_", " ");

export default async function AdminEnquiryDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    notFound();
  }

  const supabase = await requireAdmin();
  const { data: enquiry, error } = await supabase
    .from("enquiries")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error("Could not load enquiry details.");
  if (!enquiry) notFound();

  const fields = [
    ["Customer", enquiry.full_name],
    ["Email", enquiry.email],
    ["Mobile", enquiry.mobile],
    ["Travel type", enquiry.travel_option === "air" ? "Air / helicopter" : "Road"],
    ["Selected package", enquiry.package_name ?? "Not specified"],
    ["Package quote details", enquiry.package_details || "No specific quote selected"],
    ["Preferred travel date", enquiry.preferred_date],
    ["Adults", String(enquiry.adults)],
    ["Children", String(enquiry.children)],
    ["Pickup location", enquiry.pickup_location],
    ["WhatsApp / SMS updates consent", enquiry.messaging_consent_at ? `Yes · ${new Date(enquiry.messaging_consent_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}` : "No"],
    ["Special requirements", enquiry.special_requirements || "None provided"],
    ["Additional message", enquiry.message || "None provided"],
    ["Enquiry status", enquiry.status],
  ] as const;

  return (
    <AdminShell active="/admin/enquiries">
      <div className="admin-page-heading">
        <div>
          <span className="eyebrow">Customer request</span>
          <h1>Enquiry details</h1>
          <p>Reference {enquiry.reference} · Received {new Date(enquiry.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
        </div>
        <Link href="/admin/enquiries">Back to enquiries</Link>
      </div>
      <section className="admin-panel">
        <div className="admin-panel-heading">
          <h2>Customer and trip details</h2>
        </div>
        <dl className="admin-enquiry-details">
          {fields.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {label === "Email" ? <a href={`mailto:${value}`}>{value}</a>
                  : label === "Mobile" ? <a href={`tel:${value.replace(/[^\d+]/g, "")}`}>{value}</a>
                    : value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="admin-panel">
        <div className="admin-panel-heading">
          <h2>Email notification status</h2>
          <span>Accepted by Resend does not confirm delivery to the inbox.</span>
        </div>
        <dl className="admin-enquiry-details admin-enquiry-email-details">
          <div>
            <dt>Customer email</dt>
            <dd><span className={`status-pill status-${enquiry.customer_email_status}`}>{emailStatusLabel(enquiry.customer_email_status)}</span></dd>
            {enquiry.customer_email_sent_at && <dd>{new Date(enquiry.customer_email_sent_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</dd>}
          </div>
          <div>
            <dt>Owner email</dt>
            <dd><span className={`status-pill status-${enquiry.owner_email_status}`}>{emailStatusLabel(enquiry.owner_email_status)}</span></dd>
            {enquiry.owner_email_sent_at && <dd>{new Date(enquiry.owner_email_sent_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</dd>}
          </div>
        </dl>
      </section>
    </AdminShell>
  );
}
