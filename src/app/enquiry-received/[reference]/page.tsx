import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { business } from "@/lib/site";

export const metadata: Metadata = {
  title: "Enquiry Received",
  robots: { index: false, follow: false },
};

export default async function EnquiryReceivedPage({
  params,
  searchParams,
}: {
  params: Promise<{ reference: string }>;
  searchParams: Promise<{ notification?: string; email?: string }>;
}) {
  const { reference } = await params;
  const { notification, email } = await searchParams;
  const phoneNotificationState =
    notification === "not-configured" || notification === "partial" ? notification : null;
  const emailState =
    email === "sent" || email === "failed" || email === "pending" ? email : null;
  if (!/^CHB-\d{8}-[A-F0-9]{6}$/.test(reference)) {
    return (
      <>
        <SiteHeader />
        <main className="received-page">
          <div className="received-card">
            <h1>We could not find that enquiry reference.</h1>
            <p>Please contact our team if you have already sent an enquiry.</p>
            <Link className="button button-saffron" href="/contact">Contact us</Link>
          </div>
        </main>
        <SiteFooter />
      </>
    );
  }

  return (
    <>
      <SiteHeader />
      <main className="received-page">
        <div className="received-card">
          <span className="received-icon"><CheckCircle2 size={32} /></span>
          <span className="eyebrow">Enquiry received</span>
          <h1>Thank you for getting in touch.</h1>
          <p>
            Your enquiry reference is <strong>{reference}</strong>.{" "}
            {emailState === "failed"
              ? "Your enquiry is saved, but one or more email notifications could not be sent. Please call us using the contact link below if you need immediate follow-up."
              : "Our team will contact you to discuss your plans."}
          </p>
          {emailState === "failed" && (
            <div className="notice-box" role="status">
              Email delivery failed for at least one recipient. This does not affect the saved enquiry; please keep your reference when contacting us.
            </div>
          )}
          {emailState === "pending" && (
            <div className="notice-box" role="status">
              Your enquiry has been saved. We could not confirm the email notification status, so please keep your reference for follow-up.
            </div>
          )}
          {phoneNotificationState === "not-configured" && (
            <div className="notice-box" role="status">
              WhatsApp and SMS notifications are not configured yet. Your enquiry is saved; email status is shown separately above.
            </div>
          )}
          {phoneNotificationState === "partial" && (
            <div className="notice-box" role="status">
              One or more WhatsApp/SMS notifications could not be submitted. Email status is shown separately above.
            </div>
          )}
          <div className="notice-box">This is an enquiry acknowledgement, not a booking confirmation. Dates, availability, itinerary and terms must be confirmed separately.</div>
          <a className="received-phone" href={business.phoneHref}><Phone size={16} /> Need to follow up? Call {business.phone}</a>
          <Link className="text-link" href="/">Return to home</Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
