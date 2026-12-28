"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { enquirySchema, type EnquiryFormValues, type EnquiryInput } from "@/lib/enquiry-schema";
import { yatraCategories, yatraCategoryIds } from "@/lib/site";

export type EnquiryFormInitialBooking = {
  packageName: string;
  categoryId: (typeof yatraCategoryIds)[number];
  passengerCount?: number;
  hotelCategory?: string;
  vehicle?: string;
  travelType: "road" | "air";
  pickupLocation?: string;
  selectedRate?: number | null;
};

export function EnquiryForm({
  initialBooking,
}: {
  initialBooking?: EnquiryFormInitialBooking;
}) {
  const router = useRouter();
  const [responseMessage, setResponseMessage] = useState("");
  const [responseKind, setResponseKind] = useState<"success" | "error" | "">("");
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues, undefined, EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      travelOption: initialBooking?.travelType ?? "road",
      selectedPackages: initialBooking ? [initialBooking.categoryId] : [],
      packageDetails: initialBooking
        ? [
            initialBooking.packageName,
            initialBooking.passengerCount
              ? `${initialBooking.passengerCount} passengers`
              : "",
            initialBooking.hotelCategory ? `${initialBooking.hotelCategory} hotels` : "",
            initialBooking.vehicle ? `Vehicle: ${initialBooking.vehicle}` : "",
            initialBooking.selectedRate === undefined
              ? ""
              : initialBooking.selectedRate === null
              ? "Rate: Contact for Quote"
              : `Rate: ₹${initialBooking.selectedRate.toLocaleString("en-IN")} per person before GST`,
          ]
            .filter(Boolean)
            .join(" · ")
        : "",
      messagingConsent: false,
      adults: initialBooking?.passengerCount ?? 1,
      children: 0,
      pickupLocation: initialBooking?.pickupLocation ?? "",
    },
  });

  async function onSubmit(values: EnquiryInput) {
    setResponseMessage("");
    const requestId = submissionId ?? crypto.randomUUID();
    setSubmissionId(requestId);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, submissionId: requestId }),
      });
      const data: {
        message?: string;
        reference?: string;
        saved?: boolean;
        emailState?: "sent" | "failed" | "pending";
        phoneNotificationState?: "not-configured" | "partial";
      } = await response.json();

      if (!response.ok) {
        setResponseKind("error");
        setResponseMessage(
          data.message ??
            (data.saved
              ? `Your enquiry was recorded as ${data.reference}, but we could not complete its notifications. Please call us to confirm it.`
              : "We could not submit your enquiry. Please try again or contact us directly."),
        );
        return;
      }

      if (data.reference) {
        const query = new URLSearchParams();
        if (data.phoneNotificationState) query.set("notification", data.phoneNotificationState);
        if (data.emailState) query.set("email", data.emailState);
        const queryString = query.size > 0 ? `?${query.toString()}` : "";
        router.push(`/enquiry-received/${encodeURIComponent(data.reference)}${queryString}`);
        return;
      }
      setResponseMessage("Your enquiry was received, but we could not open its reference page. Please contact us to follow up.");
    } catch {
      setResponseKind("error");
      setResponseMessage("We could not reach the enquiry service. Please try again or contact us directly.");
    }
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-grid">
        <label>
          Full name <span>*</span>
          <input autoComplete="name" {...register("fullName")} />
          {errors.fullName && <small className="field-error">{errors.fullName.message}</small>}
        </label>
        <label>
          Mobile number <span>*</span>
          <input type="tel" autoComplete="tel" placeholder="+91 98765 43210" {...register("mobile")} />
          {errors.mobile && <small className="field-error">{errors.mobile.message}</small>}
        </label>
        <label>
          Email address <span>*</span>
          <input type="email" autoComplete="email" {...register("email")} />
          {errors.email && <small className="field-error">{errors.email.message}</small>}
        </label>
        <label>
          Travel option <span>*</span>
          <select {...register("travelOption")}>
            <option value="road">Chardham by Road</option>
            <option value="air">Chardham by Air / Helicopter enquiry</option>
          </select>
          {errors.travelOption && <small className="field-error">{errors.travelOption.message}</small>}
        </label>
        <fieldset className="package-options" aria-describedby={errors.selectedPackages ? "selected-packages-error" : undefined}>
          <legend>What would you like to explore? <span>(select all that apply)</span></legend>
          <div className="package-option-list">
            {yatraCategories.map((category) => (
              <label className="package-choice" key={category.id}>
                <input type="checkbox" value={category.id} {...register("selectedPackages")} />
                <span>{category.title}</span>
              </label>
            ))}
          </div>
          {errors.selectedPackages && <small className="field-error" id="selected-packages-error">{errors.selectedPackages.message}</small>}
        </fieldset>
        <label>
          Preferred travel date <span>*</span>
          <input type="date" {...register("preferredDate")} />
          {errors.preferredDate && <small className="field-error">{errors.preferredDate.message}</small>}
        </label>
        <label>
          Adults <span>*</span>
          <input type="number" min="1" max="30" {...register("adults", { valueAsNumber: true })} />
          {errors.adults && <small className="field-error">{errors.adults.message}</small>}
        </label>
        <label>
          Children
          <input type="number" min="0" max="30" {...register("children", { valueAsNumber: true })} />
          {errors.children && <small className="field-error">{errors.children.message}</small>}
        </label>
        <label className="form-span">
          Pickup location <span>*</span>
          <input autoComplete="address-level2" {...register("pickupLocation")} />
          {errors.pickupLocation && <small className="field-error">{errors.pickupLocation.message}</small>}
        </label>
        <label className="form-span">
          Special requirements
          <textarea rows={3} {...register("specialRequirements")} />
          {errors.specialRequirements && <small className="field-error">{errors.specialRequirements.message}</small>}
        </label>
        <label className="form-span">
          Additional message
          <textarea rows={3} {...register("message")} />
          {errors.message && <small className="field-error">{errors.message.message}</small>}
        </label>
        <label className="consent-label form-span">
          <input type="checkbox" {...register("messagingConsent")} />
          <span>
            I agree to receive both WhatsApp and SMS messages for this enquiry and related updates on the mobile number above.
            See our <Link href="/privacy-policy">privacy policy</Link>.
            {errors.messagingConsent && <small className="field-error">{errors.messagingConsent.message}</small>}
          </span>
        </label>
        <label className="honeypot" aria-hidden="true" tabIndex={-1}>
          Website <input tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
        <input type="hidden" {...register("packageDetails")} />
      </div>
      {responseMessage && (
        <p className={`form-response ${responseKind}`} role="status" aria-live="polite">
          {responseMessage}
        </p>
      )}
      <button className="button button-saffron" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending enquiry…" : "Send enquiry"}
      </button>
      <p className="form-disclaimer">Your enquiry is not a confirmed booking. Availability, itinerary and terms are confirmed separately. Message and data rates may apply.</p>
    </form>
  );
}
