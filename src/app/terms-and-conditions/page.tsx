import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Package Terms and Payment Policy",
  description: "Review Chardham package payment, accommodation, travel, safety and guest responsibility terms before enquiring.",
};

export default function TermsPage() {
  return (
    <ContentPage
      eyebrow="Package information"
      title="Terms and Conditions"
      description="The supplied package documents provide itinerary-specific travel and payment terms. Ask for the complete applicable terms in writing before confirming a booking."
      notice="Package terms below reflect the supplied Badrinath Dham Yatra 04 Nights / 05 Days PDF. They do not replace the written quotation and conditions for a different itinerary or a confirmed booking."
      sections={[
        { heading: "Payment and GST", paragraphs: ["The supplied Badrinath package requires 40% advance payment to confirm a booking and the remaining 60% on the first day of the tour. GST at 5% is extra. Obtain the written quotation and payment instructions before paying."] },
        { heading: "Availability and hotel substitution", paragraphs: ["Hotel rooms are subject to availability at confirmation. If needed, a similar-category property may be substituted. Basic room categories are included; upgrades and additional hotel facilities may cost extra. Confirm the actual property, room type, meal plan and charges in writing."] },
        { heading: "Road, weather and itinerary", paragraphs: ["Travel times are approximate. Weather, traffic, road conditions, landslides, restrictions, transport issues and other events outside the operator's control may delay or alter travel. Vehicles cover only listed or approved itinerary locations; extra or repeated sightseeing and route changes may cost extra. AC does not operate in hill areas."] },
        { heading: "Guest responsibilities and safety", paragraphs: ["Guests should assess their fitness for high-altitude travel, consult a doctor about health concerns, carry prescribed medication and valid identification, follow safety instructions and protect personal belongings. Comprehensive travel insurance, including high-altitude emergency evacuation coverage, is advised in the supplied terms."] },
        { heading: "Enquiry and booking status", paragraphs: ["An enquiry is not a confirmed booking and does not guarantee availability. Final services, prices, inclusions and applicable conditions must be confirmed in writing. The supplied terms state Indian law applies and identify competent courts in Haridwar, Uttarakhand for disputes."] },
      ]}
      cta={false}
    />
  );
}
