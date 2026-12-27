import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Bus,
  CalendarDays,
  Car,
  ChevronRight,
  Helicopter,
  Hotel,
  MapPin,
  Utensils,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  accommodationOverview,
  business,
  dhams,
  helicopterOption,
  roadVehicles,
  yatraCategories,
  yatraDates,
  yatraPriceNotice,
} from "@/lib/site";

type YatraLandingPageProps = {
  mode: "road" | "air";
};

export function YatraLandingPage({ mode }: YatraLandingPageProps) {
  const isRoad = mode === "road";
  const title = isRoad
    ? "Chardham Yatra Packages from Haridwar & Delhi"
    : "Chardham Yatra by Air Packages from Haridwar & Delhi";
  const description = isRoad
    ? "Explore the divine temples of Uttarakhand with our Chardham Yatra 2027 packages. Choose from customized pilgrimage tours with comfortable accommodation, transportation and guided assistance."
    : "Explore the divine temples of Uttarakhand and enquire about helicopter-based Chardham travel planning. Dates, routes, schedules and availability are subject to provider confirmation.";
  const heroDham = isRoad ? dhams[1] : dhams[2];

  return (
    <>
      <SiteHeader />
      <PageHero
        eyebrow={isRoad ? "Chardham by Road" : "Chardham by Air"}
        title={title}
        description={description}
        image={heroDham.image}
        photoCredit={heroDham.photoCredit}
      />

      <main>
        <section className="yatra-intro section-pad">
          <div className="shell">
            <div className="section-title">
              <span className="eyebrow">Plan your pilgrimage</span>
              <h2>Four sacred destinations in Uttarakhand</h2>
              <p>
                Explore each shrine and choose a yatra category below. Routes,
                travel arrangements and current access conditions should be
                confirmed before departure.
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

        <section className="yatra-packages-section section-pad" id="packages">
          <div className="shell">
            <div className="section-title">
              <span className="eyebrow">Choose your route</span>
              <h2>Uttarakhand Chardham Yatra Tour Packages</h2>
              <p>
                Select a pilgrimage plan to view the dham combination. Final
                route details and rates can be shared after an enquiry.
              </p>
            </div>
            <nav className="package-jump-nav" aria-label="Yatra package sections">
              {yatraCategories.map((category) => (
                <a href={`#${category.id}`} key={category.id}>
                  {category.shortTitle}
                  <ChevronRight size={16} aria-hidden="true" />
                </a>
              ))}
            </nav>
            <div className="yatra-package-grid">
              {yatraCategories.map((category) => {
                const packageDhams = category.dhamSlugs
                  .map((slug) => dhams.find((dham) => dham.slug === slug))
                  .filter((dham): dham is (typeof dhams)[number] => Boolean(dham));

                return (
                  <article
                    className="yatra-package-card"
                    id={category.id}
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
                        <Link href="/contact" aria-label={`Enquire about ${category.title}`}>
                          Enquire <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="yatra-dates-section section-pad">
          <div className="shell">
            <div className="section-title">
              <span className="eyebrow">Season information</span>
              <h2>Chardham Yatra Opening & Closing Dates</h2>
              <p>
                Dates remain editable and will be updated when confirmed by
                official sources. Check current announcements before making
                travel plans.
              </p>
            </div>
            <div className="yatra-dates-grid">
              {yatraDates.map((date) => (
                <article className="yatra-date-card" key={date.slug}>
                  <h3>{date.name}</h3>
                  <p>
                    <CalendarDays size={17} aria-hidden="true" />
                    <span>
                      <strong>Opening Dates 2027</strong>
                      {date.opening2027}
                    </span>
                  </p>
                  <p>
                    <CalendarDays size={17} aria-hidden="true" />
                    <span>
                      <strong>Closing Dates 2026</strong>
                      {date.closing2026}
                    </span>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="yatra-transport-section section-pad">
          <div className="shell">
            <div className="section-title">
              <span className="eyebrow">Travel your way</span>
              <h2>Customize Your Group Tour</h2>
              <p>
                {isRoad
                  ? "Discuss a road transport option that suits your group. Vehicle type and availability are confirmed after enquiry."
                  : "Enquire about helicopter-based travel planning. Operator, schedule, fares and availability must be confirmed before booking."}
              </p>
            </div>
            <div className={`transport-card-grid${isRoad ? "" : " helicopter-only"}`}>
              {isRoad
                ? roadVehicles.map((vehicle, index) => {
                    const Icon = index === 0 ? Car : index === 1 ? Car : Bus;
                    return (
                      <article className="transport-card" key={vehicle.title}>
                        <div className="yatra-image transport-card-image">
                          <Image
                            src={vehicle.image}
                            alt={vehicle.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                          <span className="transport-icon">
                            <Icon size={21} aria-hidden="true" />
                          </span>
                        </div>
                        <div className="transport-card-copy">
                          <h3>{vehicle.title}</h3>
                          <p>{vehicle.description}</p>
                        </div>
                      </article>
                    );
                  })
                : (
                    <article className="transport-card helicopter-card">
                      <div className="helicopter-illustration" aria-hidden="true">
                        <Helicopter size={84} strokeWidth={1.2} />
                      </div>
                      <div className="transport-card-copy">
                        <h3>{helicopterOption.title}</h3>
                        <p>{helicopterOption.description}</p>
                      </div>
                    </article>
                  )}
            </div>
          </div>
        </section>

        <section className="yatra-price-section section-pad">
          <div className="shell yatra-price-panel">
            <div>
              <span className="eyebrow eyebrow-light">2027 package information</span>
              <h2>Chardham Yatra Starting Price 2027</h2>
              <p>
                {yatraPriceNotice}. Contact our team for the latest rates.
                Package prices and a downloadable price list will be added
                after they are confirmed.
              </p>
            </div>
            <Link className="button button-light" href="/contact">
              Contact for latest rates <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="yatra-stay-section section-pad">
          <div className="shell">
            <div className="section-title">
              <span className="eyebrow">Trip essentials</span>
              <h2>Accommodation &amp; Food Overview</h2>
              <p>
                Details will be updated when confirmed for each itinerary.
                Please request written information before booking.
              </p>
            </div>
            <div className="stay-card-grid">
              {accommodationOverview.map((item, index) => {
                const Icon = index === 0 ? Hotel : Utensils;
                return (
                  <article className="stay-card" key={item.title}>
                    <div className="yatra-image stay-card-image">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                    </div>
                    <div className="stay-card-copy">
                      <span className="stay-icon">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="stay-status">{item.status}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="yatra-footnote">
              Specific hotels, meal plans, partnerships and inclusions are not
              implied until shared in a confirmed itinerary.
            </p>
          </div>
        </section>

        <section className="yatra-contact-section">
          <div className="shell yatra-contact-inner">
            <div>
              <span className="eyebrow">Start planning</span>
              <h2>Need help choosing your yatra?</h2>
              <p>Contact our team to discuss your preferred dham combination and travel mode.</p>
            </div>
            <Link className="button" href="/contact">
              Plan your yatra <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a className="yatra-phone" href={business.phoneHref}>
              {business.phone}
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
