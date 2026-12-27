import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { business } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Chardham Booking Online, a part of VacationHolidays, and our approach to pilgrimage travel planning.",
};

export default function AboutPage() {
  return (
    <ContentPage
      eyebrow="A part of VacationHolidays"
      title="About Chardham Booking Online"
      description="We help travellers explore options and organise the details of a Chardham Yatra through clear, considerate planning conversations."
      sections={[
        { heading: "Our purpose", paragraphs: ["A pilgrimage through the Himalaya takes preparation. Our purpose is to make it easier for travellers to ask questions, understand available travel options and discuss a plan suited to their group."] },
        { heading: "Our planning approach", bullets: ["Listen to your preferred dates, group size and travel needs.", "Explain what is known and what still needs confirmation.", "Encourage you to check current official travel and safety instructions.", "Confirm itinerary, services, availability and payment terms before a booking is considered final."] },
        { heading: "A part of VacationHolidays", paragraphs: ["Chardham Booking Online is associated with VacationHolidays."] },
        {
          heading: "Authorised with Uttarakhand Tourism Development Board",
          image: {
            src: "/images/utdb-logo.webp",
            alt: "Uttarakhand Tourism Development Board logo",
          },
        },
        {
          heading: "Speak with our team",
          paragraphs: [`Visit or contact us at ${business.address}`],
          links: [
            { href: business.phoneHref, label: `Call ${business.phone}` },
            { href: `mailto:${business.email}`, label: `Email ${business.email}` },
          ],
        },
      ]}
    />
  );
}
