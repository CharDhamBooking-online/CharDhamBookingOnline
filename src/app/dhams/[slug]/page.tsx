import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/content-page";
import { dhams } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return dhams.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const dham = dhams.find((item) => item.slug === slug);
  return dham ? {
    title: `${dham.name} Travel Guide`,
    description: `Travel planning information for ${dham.name}, Uttarakhand. Verify current official guidance and access information before travelling.`,
  } : {};
}

export default async function DhamDetailPage({ params }: Props) {
  const { slug } = await params;
  const dham = dhams.find((item) => item.slug === slug);
  if (!dham) notFound();

  return (
    <ContentPage
      eyebrow="Destination guide"
      title={dham.name}
      description={`${dham.location}. ${dham.description}`}
      image={dham.image}
      photoCredit={dham.photoCredit}
      notice="Travel access, opening information, registration rules and local conditions can change. Confirm current details with official sources before your journey."
      sections={[
        { heading: "About this destination", paragraphs: [`${dham.name} is one of the destinations commonly included in Chardham Yatra planning. Religious and historical content for this guide is intentionally kept brief until reviewed and approved for publication.`] },
        { heading: "Location and route planning", paragraphs: [`${dham.location}. Route selection, journey times, access and any walking sections depend on current conditions and your itinerary. Confirm the latest route information before setting out.`] },
        { heading: "Visitor information", bullets: ["Check current official opening and registration information.", "Plan for changing weather and high-altitude conditions where applicable.", "Carry required identification and any permits or registrations specified by authorities.", "Allow time for rest and follow local and official safety instructions."] },
        { heading: "Nearby places and packages", paragraphs: ["Nearby attractions and package options are not listed until details have been verified. Contact the team to discuss a travel plan, subject to current routes, services and availability."] },
      ]}
    />
  );
}
