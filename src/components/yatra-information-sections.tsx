import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Bus,
  CalendarDays,
  Car,
  Helicopter,
  Hotel,
  Utensils,
} from "lucide-react";
import {
  accommodationOverview,
  helicopterOption,
  roadVehicles,
  yatraDates,
  yatraPriceNotice,
  type YatraMode,
} from "@/lib/site";

export function YatraDatesSection({
  dhamSlugs,
}: {
  dhamSlugs?: readonly string[];
}) {
  const dates = dhamSlugs
    ? yatraDates.filter((date) => dhamSlugs.includes(date.slug))
    : yatraDates;

  return (
    <section className="yatra-dates-section section-pad">
      <div className="shell">
        <div className="yatra-section-heading">
          <span className="eyebrow">Season information</span>
          <h2>Chardham Yatra Opening Dates 2027</h2>
          <p>
            Dates will be updated when confirmed by official sources. Check
            current announcements before making travel plans.
          </p>
        </div>
        <div className="yatra-dates-grid">
          {dates.map((date) => (
            <article className="yatra-date-card" key={date.slug}>
              <h3>{date.name}</h3>
              <p>
                <CalendarDays size={17} aria-hidden="true" />
                <span>
                  <strong>Opening Dates 2027</strong>
                  {date.opening2027}
                </span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function YatraTransportSection({ mode }: { mode: YatraMode }) {
  const isRoad = mode === "road";

  return (
    <section className="yatra-transport-section section-pad">
      <div className="shell">
        <div className="yatra-section-heading">
          <span className="eyebrow">Travel your way</span>
          <h2>Customize Your Group Tour</h2>
          <p>
            {isRoad
              ? "Ask about the road vehicle options below. Actual vehicle, route and availability are confirmed for your travel dates."
              : "Ask about helicopter travel planning. Operator, route, schedule, fares and availability must be confirmed before booking."}
          </p>
        </div>
        <div className={`transport-card-grid${isRoad ? "" : " helicopter-only"}`}>
          {isRoad
            ? roadVehicles.map((vehicle, index) => {
                const Icon = index === 2 ? Bus : Car;
                return (
                  <article className="transport-card" key={vehicle.title}>
                  <div className={`transport-photo-gallery transport-photo-count-${vehicle.images.length}`}>
                    {vehicle.images.map((image, imageIndex) => (
                      <div className="yatra-image transport-card-image" key={image}>
                        <Image
                          src={image}
                          alt={`${vehicle.alt} ${imageIndex + 1}`}
                          fill
                          sizes={
                            vehicle.images.length > 1
                              ? "(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                              : "(max-width: 640px) 100vw, 33vw"
                          }
                        />
                      </div>
                    ))}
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
                  <div className="yatra-image transport-card-image">
                    <Image
                      src={helicopterOption.image}
                      alt={helicopterOption.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 560px"
                    />
                    <span className="transport-icon">
                      <Helicopter size={21} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="transport-card-copy">
                    <h3>{helicopterOption.title}</h3>
                    <p>{helicopterOption.description}</p>
                  </div>
                </article>
              )}
        </div>
        {isRoad && (
          <p className="yatra-photo-credit">
            Client-supplied vehicle photos · actual vehicle and availability require confirmation.
          </p>
        )}
      </div>
    </section>
  );
}

export function YatraPriceSection({
  title = "Chardham Yatra Starting Price 2027",
  mode = "air",
}: {
  title?: string;
  mode?: YatraMode;
}) {
  const isRoad = mode === "road";
  return (
    <section className="yatra-price-section section-pad">
      <div className="shell yatra-price-panel">
        <div>
          <span className="eyebrow eyebrow-light">
            {isRoad ? "2027 published package rates" : "2027 package information"}
          </span>
          <h2>{title}</h2>
          <p>
            {isRoad
              ? "Official road rates are listed by route, departure city, passenger count, vehicle and hotel category in the package details. Teen Dham rates have not been supplied. GST at 5% is extra."
              : `${yatraPriceNotice}. Helicopter fares are not supplied; contact our team for a quote. Road rates are not used for air packages.`}
          </p>
        </div>
        <Link
          className="button button-light"
          href={isRoad ? "/chardham-by-road/chardham-yatra" : "/contact#enquiry-form"}
        >
          {isRoad ? "View official road rates" : "Contact for Quote"}{" "}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function YatraAccommodationSection() {
  return (
    <section className="yatra-stay-section section-pad">
      <div className="shell">
        <div className="yatra-section-heading">
          <span className="eyebrow">Trip essentials</span>
          <h2>Accommodation &amp; Food Overview</h2>
          <p>
            Information and photos will be added after the client confirms
            details for publication.
          </p>
        </div>
        <div className="stay-card-grid">
          {accommodationOverview.map((item, index) => {
            const Icon = index === 0 ? Hotel : Utensils;
            return (
              <article className="stay-card" key={item.title}>
                <div className="stay-placeholder" aria-hidden="true">
                  <Icon size={39} strokeWidth={1.3} />
                  <span>Photo to be added</span>
                </div>
                <div className="stay-card-copy">
                  <span className="stay-status">{item.status}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {index === 0 && (
                    <Link className="stay-directory-link" href="/hotels">
                      View source-listed hotel names
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <p className="yatra-footnote">
          Hotel names, meal plans, partnerships and inclusions are not implied
          until listed in a confirmed itinerary.
        </p>
      </div>
    </section>
  );
}

export function YatraContactSection({
  packageName,
  categoryId,
  mode,
}: {
  packageName?: string;
  categoryId?: string;
  mode?: YatraMode;
}) {
  const enquiryQuery =
    packageName && categoryId && mode
      ? new URLSearchParams({
          package: packageName,
          categoryId,
          travelType: mode,
        }).toString()
      : "";
  const enquiryHref = enquiryQuery
    ? `/contact?${enquiryQuery}#enquiry-form`
    : "/contact#enquiry-form";

  return (
    <section className="yatra-contact-section">
      <div className="shell yatra-contact-inner">
        <div>
          <span className="eyebrow">Start planning</span>
          <h2>Need help choosing your yatra?</h2>
          <p>Contact our team to discuss your preferred dham combination and travel mode.</p>
        </div>
        <Link className="button" href={enquiryHref}>
          Plan your yatra <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
