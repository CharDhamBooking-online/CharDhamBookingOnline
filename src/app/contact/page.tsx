import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { EnquiryForm } from "@/components/enquiry-form";
import { business, contactMapHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Chardham Booking Online in Kankhal, Haridwar to discuss your Chardham Yatra plans.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero eyebrow="We’re here to help" title="Talk to our team" description="Share your questions and travel preferences. We’ll help you understand the next steps for planning your yatra." />
        <section className="content-section">
          <div className="shell contact-page-layout">
            <div className="contact-details">
              <span className="eyebrow">Get in touch</span>
              <h2>Start with a conversation.</h2>
              <p>Tell us what you are considering, and include your preferred travel dates and group size if you know them.</p>
              <a href={business.phoneHref} aria-label={`Call ${business.phone}`}><Phone /><span><small>Call us</small><strong>{business.phone}</strong></span></a>
              <a href={`mailto:${business.email}`}><Mail /><span><small>Email</small><strong>{business.email}</strong></span></a>
              <a href={contactMapHref} target="_blank" rel="noreferrer"><MapPin /><span><small>Visit our office</small><strong>{business.address}</strong></span></a>
              <a className="button button-saffron contact-whatsapp" href={business.whatsappHref} target="_blank" rel="noreferrer" aria-label="Open WhatsApp to enquire">
                <MessageCircle size={18} aria-hidden="true" />
                Enquire on WhatsApp
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="contact-form-panel" id="enquiry-form">
              <h2>Send us an enquiry</h2>
              <p>Share your travel preferences and our team will follow up about the details.</p>
              <EnquiryForm />
            </div>
          </div>
          <div className="shell map-wrap">
            <iframe
              title="Map showing Chardham Booking Online office location"
              src="https://maps.google.com/maps?q=Shop%20No.%203%2C%20Near%20Daksh%20Balaji%20Hospital%2C%20Kankhal%2C%20Haridwar%2C%20Uttarakhand%20249408&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
