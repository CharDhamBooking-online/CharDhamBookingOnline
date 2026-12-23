import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { dhams } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chardham Yatra by Road",
  description: "Explore road travel planning for the Chardham Yatra. Itinerary, dates and package details are confirmed after enquiry.",
};

export default function ChardhamByRoadPage() {
  return (
    <ContentPage
      eyebrow="Explore a road journey"
      title="Chardham Yatra by Road"
      description="Explore a road-based pilgrimage plan through Uttarakhand. Routes, travel time and arrangements depend on your dates and current conditions."
      image={dhams[1].image}
      photoCredit={dhams[1].photoCredit}
      notice="Package prices, confirmed schedules, inclusions and vehicle availability have not been published. Please request current details before making travel arrangements."
      sections={[
        { heading: "About the road journey", paragraphs: ["A road itinerary can be discussed around your group size, preferred travel dates and comfort requirements. Mountain roads, weather and official travel advisories can affect the journey, so the final plan should be checked close to departure."] },
        { heading: "Route and itinerary", paragraphs: ["The route and stop sequence should be agreed with the travel team after reviewing current access information. No fixed itinerary or duration is represented here as confirmed.", "Typical discussions may include pickup location, overnight stops, walking sections and time for rest. Exact details are subject to review and written confirmation."] },
        { heading: "Vehicle, stay and meals", paragraphs: ["Vehicle type, accommodation, meals and any other inclusions are not confirmed until they are listed in a written itinerary. No hotel or transport partnership or availability is implied by this page."] },
        { heading: "Before you depart", bullets: ["Check current official registration requirements and travel advisories.", "Allow flexibility for weather, road conditions and altitude.", "Discuss mobility, health needs and luggage with your travel coordinator.", "Confirm every inclusion, exclusion, payment term and cancellation condition in writing."] },
      ]}
    />
  );
}
