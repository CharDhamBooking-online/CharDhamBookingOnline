"use client";

import { useState } from "react";
import Link from "next/link";
import {
  badrinathDelhiExclusions,
  badrinathDelhiInclusions,
  badrinathDelhiItinerary,
  badrinathDelhiTerms,
  hotelCategories,
  type HotelCategory,
  type OfficialRoadPackage,
  type PackageRateRow,
} from "@/lib/yatra-packages";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function getRateForCategory(row: PackageRateRow, category: HotelCategory) {
  switch (category) {
    case "Standard":
      return row[2];
    case "Deluxe":
      return row[3];
    case "Premium":
      return row[4];
    case "Luxury":
      return row[5];
  }
}

function enquiryHref(
  pack: OfficialRoadPackage,
  passengers?: number,
  hotelCategory?: string,
  vehicle?: string,
  rate?: number | null,
) {
  const query = new URLSearchParams({
    package: `${pack.name} · ${pack.duration} · Ex. ${pack.departure}`,
    categoryId: pack.categoryId,
    travelType: "road",
    pickupLocation: pack.departure,
  });
  if (passengers !== undefined) query.set("passengers", String(passengers));
  if (hotelCategory) query.set("hotelCategory", hotelCategory);
  if (vehicle) query.set("vehicle", vehicle);
  if (rate !== undefined && rate !== null) query.set("selectedRate", String(rate));
  if (rate === null && passengers !== undefined) query.set("selectedRate", "quote");
  return `/contact?${query.toString()}#enquiry-form`;
}

function RateCalculator({ pack }: { pack: OfficialRoadPackage }) {
  const passengerOptions = [...new Set(pack.rates.map(([passengers]) => passengers))];
  const [passengers, setPassengers] = useState(passengerOptions[0]);
  const [hotelCategory, setHotelCategory] = useState<(typeof hotelCategories)[number]>("Standard");
  const matchingRows = pack.rates.filter(([count]) => count === passengers);

  return (
    <div className="official-rate-calculator">
      <div className="rate-controls">
        <label>
          Passengers
          <select
            value={passengers}
            onChange={(event) => setPassengers(Number(event.target.value))}
          >
            {passengerOptions.map((count) => (
              <option value={count} key={count}>
                {count} passengers
              </option>
            ))}
          </select>
        </label>
        <label>
          Hotel category
          <select
            value={hotelCategory}
            onChange={(event) =>
              setHotelCategory(event.target.value as (typeof hotelCategories)[number])
            }
          >
            {hotelCategories.map((category) => (
              <option value={category} key={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="rate-match-list" aria-live="polite">
        {matchingRows.map((row) => {
          const rate = getRateForCategory(row, hotelCategory);
          return (
            <article className="rate-match-card" key={`${row[0]}-${row[1]}`}>
              <div>
                <span className="eyebrow">{hotelCategory} · {passengers} passengers</span>
                <h4>{row[1]}</h4>
                {rate === null ? (
                  <p className="rate-contact">Contact for Quote</p>
                ) : (
                  <>
                    <p className="rate-per-person">
                      {formatCurrency(rate)} <span>per person</span>
                    </p>
                    <p className="rate-total">
                      Group estimate: {formatCurrency(rate * passengers)} before GST
                    </p>
                  </>
                )}
              </div>
              <Link
                className="button button-saffron"
                href={enquiryHref(pack, passengers, hotelCategory, row[1], rate)}
              >
                Enquire about this option
              </Link>
            </article>
          );
        })}
      </div>

      <p className="rate-disclaimer">
        Prices are per person. GST at 5% is extra. Rates and validity are as
        printed in the source document; final arrangements and availability
        require confirmation.
      </p>

      <details className="full-rate-list">
        <summary>View complete official rate list</summary>
        <div className="rate-table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Passengers</th>
                <th scope="col">Vehicle</th>
                {hotelCategories.map((category) => (
                  <th scope="col" key={category}>{category}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pack.rates.map((row: PackageRateRow, index) => (
                <tr key={`${row[0]}-${row[1]}-${index}`}>
                  <th scope="row">{row[0]}</th>
                  <td>{row[1]}</td>
                  {hotelCategories.map((_, categoryIndex) => {
                    const rate = getRateForCategory(row, hotelCategories[categoryIndex]);
                    return (
                      <td key={categoryIndex}>
                        {rate === null ? "Contact for Quote" : `${formatCurrency(rate)} pp`}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{pack.validity}</p>
      </details>
    </div>
  );
}

function BadrinathDelhiDetails() {
  return (
    <div className="official-package-details">
      <section>
        <h4>Five-day itinerary</h4>
        <ol className="itinerary-timeline">
          {badrinathDelhiItinerary.map((day) => (
            <li key={day.day}>
              <span className="itinerary-day">{day.day}</span>
              <div>
                <h5>{day.route}</h5>
                <p className="itinerary-distance">{day.distance} · {day.duration}</p>
                <p>{day.details}</p>
                <p className="itinerary-overnight">Overnight: {day.overnight}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="rate-disclaimer">
          Travel times are approximate and may vary with road conditions, traffic
          and weather.
        </p>
      </section>

      <div className="package-terms-grid">
        <section>
          <h4>Package inclusions</h4>
          <ul>{badrinathDelhiInclusions.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section>
          <h4>Package exclusions</h4>
          <ul>{badrinathDelhiExclusions.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>

      <section className="payment-policy">
        <h4>Payment policy</h4>
        <p>40% advance payment is required to confirm the booking. The remaining 60% is due on the first day of the tour. GST at 5% is extra.</p>
      </section>
      <p className="source-notice">
        The source gives no cancellation deadline or percentage-based refund
        schedule. It says unused services are non-refundable and excludes
        refunds for qualifying events beyond the company&apos;s control. Request
        written cancellation and refund terms for the actual booking before
        paying.
      </p>

      <details className="package-terms">
        <summary>Read package terms, cancellation and travel conditions</summary>
        <ol>{badrinathDelhiTerms.map((item) => <li key={item}>{item}</li>)}</ol>
        <h5>Legal jurisdiction and guest responsibility</h5>
        <p>
          The source document states that Indian law applies and disputes are
          subject to competent courts in Haridwar, Uttarakhand. It asks guests
          to acknowledge high-altitude travel risks, follow safety instructions
          and applicable rules, and accept that weather, roads, political
          situations, helicopter/flight changes, accommodation and other
          unforeseen circumstances may affect the tour.
        </p>
      </details>
    </div>
  );
}

function SourcePackageDetails({ pack }: { pack: OfficialRoadPackage }) {
  if (!pack.itinerary || !pack.inclusions || !pack.exclusions) return null;

  return (
    <div className="official-package-details">
      <section>
        <h4>Source itinerary</h4>
        <ol className="itinerary-timeline">
          {pack.itinerary.map((day) => (
            <li key={day.day}>
              <span className="itinerary-day">{day.day}</span>
              <div>
                <h5>{day.destination}</h5>
                {day.route && <p>{day.route}</p>}
                {day.distance && day.duration && (
                  <p className="itinerary-distance">{day.distance} · {day.duration}</p>
                )}
                {day.details && <p>{day.details}</p>}
                {day.overnight && (
                  <p className="itinerary-overnight">Overnight: {day.overnight}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
        <p className="rate-disclaimer">
          Distances and travel durations are shown only when specified in the
          source itinerary.
        </p>
      </section>

      <div className="package-terms-grid">
        <section>
          <h4>Package inclusions</h4>
          <ul>{pack.inclusions.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section>
          <h4>Package exclusions</h4>
          <ul>{pack.exclusions.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>

      <section className="payment-policy">
        <h4>Payment policy</h4>
        <p>
          The supplied package terms require 40% advance payment to confirm the
          booking and the remaining 60% on the first day of the tour. GST at 5%
          is extra.
        </p>
      </section>
      {pack.cancellationTerms && (
        <details className="package-terms">
          <summary>Cancellation and refund conditions</summary>
          <ul>{pack.cancellationTerms.map((item) => <li key={item}>{item}</li>)}</ul>
        </details>
      )}
      <p className="source-notice">
        This page summarizes the itinerary-specific source. Request and review
        the complete applicable terms and written quotation before confirming or
        paying for this itinerary.
      </p>
    </div>
  );
}

export function OfficialRoadPackages({
  packages,
}: {
  packages: readonly OfficialRoadPackage[];
}) {
  if (packages.length === 0) {
    return (
      <section className="official-packages-section section-pad">
        <div className="shell">
          <div className="yatra-section-heading">
            <span className="eyebrow">Official package rates</span>
            <h2>Contact for Quote</h2>
            <p>No official road rate sheet was supplied for this route category.</p>
          </div>
          <p className="official-package-empty">
            Teen Dham rates have not been supplied. We do not estimate or reuse
            rates from another itinerary.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="official-packages-section section-pad">
      <div className="shell">
        <div className="yatra-section-heading">
          <span className="eyebrow">Official 2027 road rates</span>
          <h2>Packages, rates &amp; itinerary</h2>
          <p>
            Select a source itinerary to see the rates exactly as supplied,
            including vehicle-specific alternatives and unavailable quotes.
          </p>
        </div>
        <div className="official-package-list">
          {packages.map((pack) => (
            <article
              className="official-package-card"
              id={`package-${pack.id}`}
              key={pack.id}
            >
              <div className="official-package-heading">
                <div>
                  <span className="eyebrow">{pack.duration} · Ex. {pack.departure}</span>
                  <h3>{pack.name}</h3>
                  <p>{pack.validity}</p>
                </div>
                <Link
                  className="button button-saffron"
                  href={enquiryHref(pack)}
                >
                  Ask about this package
                </Link>
              </div>
              {pack.sourceNotice && (
                <p className="source-notice" role="note">{pack.sourceNotice}</p>
              )}
              <RateCalculator pack={pack} />
              {pack.id === "badrinath-delhi-04n05d" ? (
                <BadrinathDelhiDetails />
              ) : (
                <SourcePackageDetails pack={pack} />
              )}
              <p className="official-package-source">Source: {pack.source}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
