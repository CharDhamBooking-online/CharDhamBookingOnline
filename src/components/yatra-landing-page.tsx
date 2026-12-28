import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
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
import {
  dhams,
  getYatraPath,
  yatraCategories,
  type YatraMode,
} from "@/lib/site";

export function YatraLandingPage({ mode }: { mode: YatraMode }) {
  const isRoad = mode === "road";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: isRoad ? "Chardham Yatra by Road packages" : "Chardham Yatra by Air packages",
    itemListElement: yatraCategories.map((category, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: category.title,
      url: `https://chardhambookingonline.com${getYatraPath(mode, category.id)}`,
    })),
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
          title={
            isRoad
              ? "Chardham Yatra Packages from Haridwar & Delhi"
              : "Chardham Yatra Packages by Helicopter"
          }
          modeLabel={isRoad ? "Road journeys" : "Helicopter enquiries"}
        />

        <section className="yatra-intro section-pad">
          <div className="shell">
            <div className="yatra-intro-copy">
              <span className="eyebrow">
                {isRoad ? "Chardham by Road" : "Chardham by Air"}
              </span>
              <h2>
                {isRoad
                  ? "Chardham Yatra Packages from Haridwar & Delhi"
                  : "Chardham Yatra Packages by Helicopter"}
              </h2>
              <p>
                {isRoad
                  ? "Explore the divine temples of Uttarakhand with our Chardham Yatra 2027 packages. Choose from customized pilgrimage tours with comfortable accommodation, transportation and guided assistance."
                  : "Explore the divine temples of Uttarakhand with our Chardham Yatra 2027 helicopter travel options. Choose a dham combination and contact us to confirm the operator, itinerary and arrangements."}
              </p>
            </div>

            <div className="dham-card-grid">
              {dhams.map((dham) => (
                <article className="dham-card" key={dham.slug}>
                  <div className="yatra-image dham-card-image">
                    <Image
                      src={dham.image}
                      alt={`${dham.name} Temple`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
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

        {isRoad && (
          <section className="badrinath-feature section-pad">
            <div className="shell badrinath-feature-card">
              <div className="yatra-image badrinath-feature-image">
                <Image
                  src="/images/dhams/badrinath.jpg"
                  alt="Badrinath Temple in Uttarakhand"
                  fill
                  sizes="(max-width: 820px) 100vw, 45vw"
                />
              </div>
              <div className="badrinath-feature-copy">
                <span className="eyebrow">Official road package · 2027</span>
                <h2>Badrinath Dham Yatra from Delhi</h2>
                <p>
                  A single-dham 04 Nights / 05 Days itinerary from Delhi. This is
                  a Badrinath Dham package, not a complete Chardham Yatra.
                </p>
                <p className="badrinath-feature-rate">
                  Per-person rates by group size, vehicle and hotel category
                </p>
                <Link
                  className="button button-saffron"
                  href="/chardham-by-road/ek-dham-yatra#package-badrinath-delhi-04n05d"
                >
                  View Badrinath rates &amp; itinerary
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        )}

        <section className="yatra-packages-section section-pad">
          <div className="shell">
            <div className="yatra-section-heading">
              <span className="eyebrow">Choose your route</span>
              <h2>Uttarakhand Chardham Yatra Tour Packages</h2>
              <p>
                Each package has its own page. Select a card for the dham
                combination, current date notices and enquiry information.
              </p>
            </div>
            <div className="yatra-package-grid">
              {yatraCategories.map((category) => {
                const packageDhams = category.dhamSlugs
                  .map((slug) => dhams.find((dham) => dham.slug === slug))
                  .filter((dham): dham is (typeof dhams)[number] => Boolean(dham));

                return (
                  <article
                    className="yatra-package-card"
                    id={`package-${category.id}`}
                    key={category.id}
                  >
                    <div className={`package-photo-grid photo-count-${packageDhams.length}`}>
                      {packageDhams.map((dham) => (
                        <div className="yatra-image" key={dham.slug}>
                          <Image
                            src={dham.image}
                            alt={`${dham.name} Temple`}
                            fill
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 15vw"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="yatra-package-copy">
                      <span className="eyebrow">{category.shortTitle}</span>
                      <h3>{category.title}</h3>
                      <p>{category.description}</p>
                      <ul className="package-dham-list">
                        {packageDhams.map((dham) => (
                          <li key={dham.slug}>{dham.name}</li>
                        ))}
                        {category.id === "ek-dham-yatra" && (
                          <li className="package-choice">Choose either one</li>
                        )}
                      </ul>
                      <div className="package-card-footer">
                        <span>{category.priceLabel}</span>
                        <Link
                          className="package-card-link"
                          href={getYatraPath(mode, category.id)}
                        >
                          View package <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <YatraDatesSection />
        <YatraTransportSection mode={mode} />
        <YatraPriceSection mode={mode} />
        <YatraAccommodationSection />
        <YatraContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
