import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { dhams } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chardham Travel Guide",
  description: "Practical Chardham travel planning guidance, with reminders to verify changing official requirements, weather and access before travel.",
};

export default function TravelGuidePage() {
  return (
    <ContentPage
      eyebrow="Prepare with care"
      title="Chardham Travel Guide"
      description="A practical starting point for your journey. Conditions and official instructions can change, so verify current information before travel."
      image={dhams[0].image}
      notice="This guide is general information, not an official advisory. Registration rules, opening dates, road access and weather information may change. Check current government and local authority instructions."
      sections={[
        { heading: "Planning your travel dates", paragraphs: ["Check official announcements and current weather forecasts before choosing dates. Seasonal access and road conditions can vary. Build flexibility into your plan and avoid relying on an old itinerary or schedule."] },
        { heading: "Registration and documents", paragraphs: ["Review the current official registration process and document requirements before departure. Keep identification and any required confirmations accessible, and make sure details match your travel documents."] },
        { heading: "Clothing and packing", bullets: ["Pack layers suitable for changing temperatures and rain.", "Bring comfortable footwear suitable for your planned route.", "Carry personal medication, essential prescriptions and a basic first-aid kit.", "Keep important documents, a charged phone and emergency contacts accessible."] },
        { heading: "Health, fitness and altitude", paragraphs: ["Mountain travel can be physically demanding, and altitude may affect people differently. Discuss travel plans with a qualified medical professional if you have health concerns. Ascend at a manageable pace, rest as needed and seek medical help if you feel unwell."] },
        { heading: "Road and helicopter travel", paragraphs: ["Road travel may be affected by traffic, landslides, weather or local restrictions. Helicopter schedules and operations are subject to provider and safety decisions, including weather. Confirm the latest route, operator instructions and cancellation terms directly before travelling."] },
        { heading: "Stay informed", bullets: ["Follow official travel, weather and emergency advisories.", "Share your itinerary with someone you trust.", "Follow instructions from authorities and service operators.", "Keep extra time in your schedule for unexpected changes."] },
        { heading: "Travel dos", bullets: ["Check current registration requirements, opening dates, weather and route advisories before leaving.", "Carry valid identification, prescribed medicines, suitable layers, water and a charged phone.", "Travel at a manageable pace, take rest breaks and tell your group if you feel unwell.", "Follow instructions from local authorities and service operators, and use designated routes.", "Keep emergency contacts and an offline copy of your itinerary available.", "Carry your waste until you find a suitable disposal point."] },
        { heading: "Travel don'ts", bullets: ["Don't rely on old itineraries, social posts or unconfirmed schedules as current official information.", "Don't ignore closures, safety instructions or weather-related travel warnings.", "Don't continue strenuous travel if you feel unwell; stop and seek appropriate medical help.", "Don't litter, damage religious or heritage sites, or disturb local wildlife.", "Don't depend on mobile coverage being available throughout the route.", "Don't use travel services whose operator details and safety instructions you cannot verify."] },
      ]}
      cta={false}
    />
  );
}
