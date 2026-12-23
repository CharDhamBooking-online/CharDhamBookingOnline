import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = { title: "Cancellation and Refund Policy" };

export default function CancellationPolicyPage() {
  return (
    <ContentPage
      eyebrow="Legal information · Draft"
      title="Cancellation and Refund Policy"
      description="Draft cancellation and refund information. No payment or cancellation terms are represented as confirmed."
      notice="DRAFT — This policy must be completed and approved by the business and a qualified legal professional before publication. Do not collect payments until applicable terms are clearly agreed with the customer."
      sections={[
        { heading: "Before a booking is confirmed", paragraphs: ["An enquiry is not a booking and does not create a payment or refund commitment. Written service terms should be provided and accepted before payment."] },
        { heading: "Cancellation and changes", paragraphs: ["The business must insert the actual cancellation timelines, change fees, service-provider rules and customer notification process here. These terms vary by service and must not be assumed."] },
        { heading: "Refunds", paragraphs: ["The business must specify how eligible refunds are calculated, approved and processed, including any provider charges, applicable timelines and payment methods. No refund guarantee or processing time is stated in this draft."] },
        { heading: "Questions", paragraphs: ["Please contact support@chardhambookingonline.com to discuss written terms for a specific proposed service."] },
      ]}
      cta={false}
    />
  );
}
