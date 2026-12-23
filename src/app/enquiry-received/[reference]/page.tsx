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
}: {
  params: Promise<{ reference: string }>;
}) {
  const { reference } = await params;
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
          <p>Your enquiry reference is <strong>{reference}</strong>. Our team will contact you to discuss your plans.</p>
          <div className="notice-box">This is an enquiry acknowledgement, not a booking confirmation. Dates, availability, itinerary and terms must be confirmed separately.</div>
          <a className="received-phone" href={business.phoneHref}><Phone size={16} /> Need to follow up? Call {business.phone}</a>
          <Link className="text-link" href="/">Return to home</Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
