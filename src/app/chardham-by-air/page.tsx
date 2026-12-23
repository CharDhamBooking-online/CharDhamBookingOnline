import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { dhams } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chardham Yatra by Air",
  description: "Enquire about helicopter-based Chardham travel planning. Services and availability require provider confirmation.",
};

export default function ChardhamByAirPage() {
  return (
    <ContentPage
      eyebrow="Helicopter travel enquiries"
      title="Chardham Yatra by Air"
      description="Ask about helicopter-based travel planning for the Chardham Yatra. This is distinct from ordinary scheduled flight travel."
      image={dhams[2].image}
      photoCredit={dhams[2].photoCredit}
      notice="No live helicopter inventory or confirmed provider service is connected to this website. Dates, routes, fares, baggage limits and availability must be confirmed by the service provider."
      sections={[
        { heading: "Understanding helicopter travel", paragraphs: ["Helicopter services, when offered by an operator, follow provider-specific schedules and operating conditions. They are not the same as ordinary airline flights. Ask for the operator's current written service details before making plans."] },
        { heading: "Enquiry and service details", paragraphs: ["Share your preferred dates, passenger count and any mobility considerations. Any proposed service, route, schedule, fare and inclusions are subject to provider confirmation and may change."] },
        { heading: "Weather and safety", bullets: ["Flights can be delayed, changed or cancelled due to weather, visibility, operational requirements or other safety considerations.", "Follow instructions provided by the operating company and relevant authorities.", "Check passenger eligibility, baggage restrictions, reporting times and refund terms before paying.", "Do not travel to a helipad based only on an enquiry or an unverified schedule."] },
      ]}
    />
  );
}
