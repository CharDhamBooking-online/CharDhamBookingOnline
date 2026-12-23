import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <ContentPage
      eyebrow="Legal information · Draft"
      title="Disclaimer"
      description="Important information about travel content and enquiries on this website."
      notice="DRAFT — Have this disclaimer reviewed by the business and a qualified legal professional before publication."
      sections={[
        { heading: "General information", paragraphs: ["Website information is provided for general travel-planning purposes and is not an official government advisory. Routes, opening information, registration requirements, weather, services and prices may change. Verify current details with official sources and providers."] },
        { heading: "Enquiries and availability", paragraphs: ["An enquiry does not confirm a booking, price, schedule, service, hotel, vehicle or ticket availability. Details are confirmed only in writing for a specific arrangement."] },
        { heading: "Third-party services", paragraphs: ["Where third-party providers are involved, their operational instructions and terms may apply. Provider names and relationships must be verified before they are represented on this website."] },
      ]}
      cta={false}
    />
  );
}
