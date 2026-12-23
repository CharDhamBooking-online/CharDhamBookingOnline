import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = { title: "Terms and Conditions" };

export default function TermsPage() {
  return (
    <ContentPage
      eyebrow="Legal information · Draft"
      title="Terms and Conditions"
      description="Draft terms for review before publication."
      notice="DRAFT — These terms require review and approval by the business and a qualified legal professional before publication. Complete service, payment, liability and dispute details before accepting bookings."
      sections={[
        { heading: "Enquiries and booking status", paragraphs: ["Submitting an enquiry does not confirm a booking, reserve inventory or guarantee availability. Any service is subject to written confirmation of its itinerary, provider, price, inclusions, payment terms and applicable conditions."] },
        { heading: "Travel information", paragraphs: ["Travel routes, access, schedules and official requirements may change. Travellers are responsible for checking current instructions from relevant authorities and service providers."] },
        { heading: "Services and payment", paragraphs: ["The business must complete this draft with accurate descriptions of services, pricing, payment milestones, taxes, changes and service-provider terms before it is used for transactions."] },
        { heading: "Review before use", paragraphs: ["No additional warranties, guarantees, legal rights or limitations are created by this draft. Contact support@chardhambookingonline.com with questions."] },
      ]}
      cta={false}
    />
  );
}
