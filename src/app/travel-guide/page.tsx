import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { dhams } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chardham Travel Guide",
  description: "Practical Chardham travel planning guidance, with reminders to verify changing official requirements, weather and access before travel.",
};

export default function TravelGuidePage() {
  return (
    <div className="travel-guide-page">
      <ContentPage
        eyebrow="Prepare with care"
        title="Chardham Travel Guide"
        description="A calmer, safer pilgrimage starts with a few simple checks. Use these pointers to prepare, then confirm current guidance before you set out."
        image={dhams[0].image}
        notice="A quick planning guide, not an official advisory. Requirements and conditions can change; check current government and local instructions before travel."
        sections={[
          {
            heading: "Before you go",
            bullets: [
              "Confirm official opening dates, route access and current registration or document requirements.",
              "Keep your ID and required confirmations somewhere easy to reach.",
              "Leave room in your schedule for weather, road and service changes.",
            ],
          },
          {
            heading: "Pack for changing weather",
            bullets: [
              "Bring warm layers, rain protection and comfortable footwear for your route.",
              "Pack prescribed medicines, water and a charged phone.",
              "Keep travel documents and emergency contacts close at hand.",
            ],
          },
          {
            heading: "Look after your health",
            bullets: [
              "Choose a manageable pace and take breaks when you need them.",
              "If you have health concerns, discuss your plans with a qualified medical professional before travelling.",
              "If you feel unwell, stop and seek appropriate medical help rather than pushing on.",
            ],
          },
          {
            heading: "Road and helicopter journeys",
            bullets: [
              "Check routes, operator details, safety instructions and cancellation terms directly.",
              "Weather, traffic, landslides or local restrictions can change travel plans.",
              "Follow the latest instructions from authorities and service operators.",
            ],
          },
          {
            heading: "Travel dos",
            bullets: [
              "Share your itinerary with someone you trust and keep an offline copy.",
              "Stay on designated routes and follow current official guidance.",
              "Carry your rubbish to a suitable disposal point and respect local communities, shrines and wildlife.",
            ],
          },
          {
            heading: "Travel don'ts",
            bullets: [
              "Don't rely on old itineraries or unconfirmed online schedules.",
              "Don't ignore closures, weather alerts or safety instructions.",
              "Don't continue strenuous travel when unwell; stop and seek medical help.",
              "Don't litter, damage heritage sites or depend only on mobile coverage.",
              "Don't book a service until you have checked the operator's details and safety instructions.",
            ],
          },
        ]}
        cta={false}
      />
    </div>
  );
}
