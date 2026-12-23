import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Our Hotels",
  description: "Ask about accommodation planning for your Chardham journey. No hotel partnerships or live room availability are represented.",
};

export default function HotelsPage() {
  return (
    <ContentPage
      eyebrow="Accommodation planning"
      title="Our Hotels"
      description="We are preparing an editable accommodation directory. Contact us to discuss stay preferences for your journey."
      notice="No hotel partners, property listings, room inventory or availability have been verified for publication yet. This page does not represent a hotel partnership."
      sections={[
        { heading: "Discuss your stay preferences", paragraphs: ["Tell us your preferred travel dates, group size, room requirements and accessibility needs. Accommodation suggestions can only be shared after property details and availability have been checked for your specific dates."] },
        { heading: "What to confirm before booking", bullets: ["Property name, location and contact details.", "Room category, occupancy and facilities.", "Meal arrangements and check-in details.", "Total charges, taxes, payment schedule and cancellation terms.", "Accessibility and any special requirements."] },
        { heading: "Listings coming after verification", paragraphs: ["The hotel directory will be updated when property information has been reviewed and approved. No availability is implied by contacting us."] },
      ]}
    />
  );
}
