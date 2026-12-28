import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { YatraBanner } from "@/components/yatra-banner";
import {
  YatraAccommodationSection,
  YatraContactSection,
  YatraDatesSection,
  YatraPriceSection,
  YatraTransportSection,
} from "@/components/yatra-information-sections";
import { OfficialRoadPackages } from "@/components/official-road-packages";
import {
  dhams,
  getYatraCategory,
  type YatraMode,
} from "@/lib/site";
import { officialRoadPackages } from "@/lib/yatra-packages";

export function YatraDetailPage({
  mode,
  categoryId,
}: {
  mode: YatraMode;
  categoryId: string;
}) {
  const category = getYatraCategory(categoryId);
  if (!category) notFound();

  const isRoad = mode === "road";
  const pagePath = `/chardham-by-${mode}`;
  const packageRates = officialRoadPackages.filter(
    (pack) => pack.categoryId === category.id,
  );
  const packageDhams = category.dhamSlugs
    .map((slug) => dhams.find((dham) => dham.slug === slug))
    .filter((dham): dham is (typeof dhams)[number] => Boolean(dham));
  const isSingleChoice = category.id === "ek-dham-yatra";
  const enquiryQuery = new URLSearchParams({
    package: category.title,
    categoryId: category.id,
    travelType: mode,
  });
  const enquiryHref = `/contact?${enquiryQuery.toString()}#enquiry-form`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: `${category.title} by ${mode === "road" ? "Road" : "Air"}`,
    description: category.description,
    url: `https://chardhambookingonline.com${pagePath}/${category.id}`,
  };

  return (
    <>
      <SiteHeader />
      <main className="yatra-page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <YatraBanner
          title={category.title}
          modeLabel={isRoad ? "Chardham by Road" : "Chardham by Air · Helicopter"}
          dhamSlugs={category.dhamSlugs}
        />

        <section className="yatra-intro section-pad">
          <div className="shell">
            <Link className="yatra-back-link" href={pagePath}>
              <ArrowLeft size={15} aria-hidden="true" />
              All {isRoad ? "road" : "air"} packages
            </Link>
            <div className="yatra-intro-copy">
              <span className="eyebrow">
                {isRoad ? "Chardham by Road" : "Chardham by Air"}
              </span>
              <h2>
                {isRoad
                  ? `${category.title} Packages from Haridwar & Delhi`
                  : `${category.title} by Helicopter`}
              </h2>
              <p>
                {category.description}{" "}
                {isRoad
                  ? "Ask us to discuss your road travel dates and preferences. The specific vehicle, route, accommodation and inclusions need written confirmation."
                  : "Helicopter operator, route, schedule, fare, availability and inclusions need direct confirmation before booking."}
              </p>
            </div>

            {isSingleChoice && (
              <p className="yatra-choice-note">
                Ek Dham means choosing one shrine. Select Kedarnath or
                Badrinath; both are shown below as alternatives, not as one
                combined itinerary.
              </p>
            )}

            <div className="dham-card-grid yatra-selected-dhams">
              {packageDhams.map((dham, index) => (
                <article className="dham-card" key={dham.slug}>
                  <div className="yatra-image dham-card-image">
                    <Image
                      src={dham.image}
                      alt={`${dham.name} Temple`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    {isSingleChoice && (
                      <span className="yatra-option-label">
                        Option {index + 1}
                      </span>
                    )}
                  </div>
                  <div className="dham-card-copy">
                    <span className="dham-location">
                      <MapPin size={13} aria-hidden="true" />
                      {dham.location}
                    </span>
                    <h3>{dham.name}</h3>
                    <p>{dham.description}</p>
                    <a
                      className="photo-credit"
                      href={dham.photoCredit.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Photo: {dham.photoCredit.author} · {dham.photoCredit.license}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="yatra-route-summary">
          <div className="shell yatra-route-summary-inner">
            <div>
              <span className="eyebrow">Your selected pilgrimage</span>
              <h2>{category.title}</h2>
              <p>{category.description}</p>
            </div>
            <Link className="button button-saffron" href={enquiryHref}>
              Ask about this package <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {isRoad ? (
          <OfficialRoadPackages packages={packageRates} />
        ) : (
          <YatraPriceSection title={`${category.title} Starting Price 2027`} mode="air" />
        )}
        <YatraDatesSection dhamSlugs={category.dhamSlugs} />
        <YatraTransportSection mode={mode} />
        <YatraAccommodationSection />
        <YatraContactSection
          packageName={category.title}
          categoryId={category.id}
          mode={mode}
        />
      </main>
      <SiteFooter />
    </>
  );
}
