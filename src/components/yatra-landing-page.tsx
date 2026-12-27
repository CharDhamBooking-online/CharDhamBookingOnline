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

  return (
    <>
      <SiteHeader />
      <main className="yatra-page">
        <YatraBanner
          title={isRoad ? "Chardham Yatra" : "Chardham Yatra by Air"}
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
                Explore Yamunotri, Gangotri, Kedarnath and Badrinath in
                Uttarakhand. Choose a yatra below to see its dham combination
                and send an enquiry. Transport, accommodation and other
                arrangements are subject to confirmation for your dates.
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
                  <Link
                    className="yatra-package-card"
                    href={getYatraPath(mode, category.id)}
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
                        <span className="package-card-link">
                          View package <ArrowUpRight size={15} aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <YatraDatesSection />
        <YatraTransportSection mode={mode} />
        <YatraPriceSection />
        <YatraAccommodationSection />
        <YatraContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
