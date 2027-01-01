import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { officialHotels, b2bHotelRateValidity, hotelCategories } from "@/lib/yatra-packages";

export const metadata: Metadata = {
  title: "Our Hotels",
  description: "See hotel names and categories listed in supplied Chardham Yatra package and B2B rate documents. Properties and availability are subject to confirmation.",
};

export default function HotelsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Accommodation planning"
          title="Hotels listed in the supplied rate documents"
          description="Browse the hotel names by destination and category. These are source-document suggestions, not confirmed bookings or partnership claims."
        />
        <section className="official-hotels-section section-pad">
          <div className="shell">
            <p className="source-notice">
              Hotel rooms are subject to availability at booking. The source
              documents allow a same- or similar-category property where needed.
              Confirm the exact property, room type, meal plan, charges and
              cancellation terms in writing before booking.
            </p>
            <div className="official-hotels-grid">
              {officialHotels.map((hotel) => (
                <article className="official-hotel-card" key={hotel.destination}>
                  <h2>{hotel.destination}</h2>
                  {hotelCategories.map((category) => {
                    const names = hotel.categories[category];
                    return (
                      <div className="official-hotel-category" key={category}>
                        <h3>{category}</h3>
                        <p>{names.join(" / ")}</p>
                      </div>
                    );
                  })}
                  {hotel.destination === "Badrinath" && (
                    <div className="official-hotel-category">
                      <h3>More Luxury · B2B spreadsheet</h3>
                      <p>Amritara The Avadh / Srover Portico · rates on call</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
            <div className="hotel-photo-gallery">
              {Array.from({ length: 11 }, (_, index) => (
                <figure className="hotel-photo-card" key={index}>
                  <div className="hotel-photo-image">
                    <Image
                      src={`/images/hotels/hotel-${index + 1}.jpeg`}
                      alt={`Client-supplied hotel photo ${index + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <figcaption>Client-supplied hotel photo {index + 1}</figcaption>
                </figure>
              ))}
            </div>
            <section className="hotel-rate-sheet">
              <div>
                <span className="eyebrow">Supplied rate document</span>
                <h2>Chardham Hotels &amp; Transport B2B Rate Sheet</h2>
                <p>
                  Download the exact source workbook or the printable PDF with
                  the hotel and transport rates supplied for May and June 2027.
                  The PDF preserves the source’s rate-validity notice and
                  availability caveats.
                </p>
                <div className="hotel-rate-actions">
                  <a
                    className="button button-saffron"
                    href="/documents/Chardham-Hotels-Transport-B2B-Rates-May-June-2027.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download rate list PDF
                  </a>
                  <a
                    className="hotel-rate-secondary"
                    href="/documents/Chardham-Hotels-Transport-B2B-Rates-May-June-2027.xlsx"
                    download
                  >
                    Download source XLSX
                  </a>
                </div>
              </div>
            </section>
            <p className="official-hotel-footnote">
              The B2B spreadsheet states that room availability is subject to
              confirmation. It prints “Jwalaji” where the package PDFs print
              “Jwala Ji”; the canonical property spelling should be confirmed.
              {` ${b2bHotelRateValidity}`}
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
