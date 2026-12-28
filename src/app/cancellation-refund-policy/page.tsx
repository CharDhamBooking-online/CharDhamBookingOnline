import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Cancellation and Refund Policy",
  description: "The supplied Badrinath package terms do not define cancellation deadlines or percentage-based refund fees. Request written terms before payment.",
};

export default function CancellationPolicyPage() {
  return (
    <ContentPage
      eyebrow="Package information"
      title="Cancellation and Refund Policy"
      description="Cancellation terms vary by service. The supplied Badrinath Dham Yatra 04 Nights / 05 Days PDF does not specify cancellation deadlines or a percentage-based refund schedule."
      notice="Request and review the written cancellation and refund conditions for your specific package and service providers before making any payment."
      sections={[
        { heading: "What the supplied package says", paragraphs: ["The source states that no refund is provided for unused services, shortened stays or facilities not used. It also says no cancellation or refund will be provided for services affected by listed circumstances beyond the company's control, such as bad weather, landslides, natural disasters, heavy snowfall, roadblocks, strikes, government restrictions, political unrest, transport disruptions, or hotel/transporter issues."] },
        { heading: "Information not specified", paragraphs: ["The supplied Badrinath package does not state a cancellation notice period, tiered cancellation fee, refund processing time or how provider charges are calculated. These details are not inferred here. Obtain the applicable written schedule from the travel team before paying."] },
        { heading: "Changes and enquiries", paragraphs: ["Any booking-specific cancellation, date-change or service-provider terms should be confirmed in the written quotation or booking confirmation. Submitting an enquiry alone does not confirm a booking or create a refund commitment. Contact support@chardhambookingonline.com with questions."] },
      ]}
      cta={false}
    />
  );
}
