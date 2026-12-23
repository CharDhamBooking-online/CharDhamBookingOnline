import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Our Transport",
  description: "Discuss vehicle and transport requirements for your Chardham journey. Vehicle listings and live availability are not yet published.",
};

export default function TransportPage() {
  return (
    <ContentPage
      eyebrow="Transport planning"
      title="Our Transport"
      description="Share your route and group requirements with our team. Vehicle details and availability must be confirmed for your dates."
      notice="No vehicle inventory or live availability is connected to this website. Vehicle images, fleet details and seating options will be published only after verification."
      sections={[
        { heading: "Plan around your group", paragraphs: ["When you enquire, include passenger count, luggage requirements, pickup location and any mobility needs. We can discuss appropriate options after checking the route and current availability."] },
        { heading: "Confirm the details", bullets: ["Vehicle type and seating capacity.", "Pickup point, route and travel dates.", "Driver, fuel, toll and parking inclusions or exclusions.", "Luggage limits and accessibility.", "Total fare, payment and cancellation terms."] },
        { heading: "No assumed availability", paragraphs: ["A request for transport does not reserve a vehicle. Do not make travel plans until the vehicle and complete terms have been confirmed in writing."] },
      ]}
    />
  );
}
