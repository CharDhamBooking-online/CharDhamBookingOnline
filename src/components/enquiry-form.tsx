"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { enquirySchema, type EnquiryFormValues, type EnquiryInput } from "@/lib/enquiry-schema";

export function EnquiryForm() {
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
      travelOption: "road",
      adults: 1,
      children: 0,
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
      const data: { message?: string; reference?: string; saved?: boolean } = await response.json();

      if (!response.ok) {
        setResponseKind("error");
        setResponseMessage(
          data.message ??
            (data.saved
              ? `Your enquiry was recorded as ${data.reference}, but we could not complete its email notifications. Please call us to confirm it.`
              : "We could not submit your enquiry. Please try again or contact us directly."),
        );
        return;
      }

      if (data.reference) {
        router.push(`/enquiry-received/${encodeURIComponent(data.reference)}`);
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
          <input type="tel" autoComplete="tel" {...register("mobile")} />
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
        <label>
          Preferred travel date <span>*</span>
          <input type="date" {...register("preferredDate")} />
          {errors.preferredDate && <small className="field-error">{errors.preferredDate.message}</small>}
        </label>
        <label>
          Package (if known)
          <input placeholder="Optional" {...register("selectedPackage")} />
          {errors.selectedPackage && <small className="field-error">{errors.selectedPackage.message}</small>}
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
        <label className="honeypot" aria-hidden="true" tabIndex={-1}>
          Website <input tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>
      {responseMessage && (
        <p className={`form-response ${responseKind}`} role="status" aria-live="polite">
          {responseMessage}
        </p>
      )}
      <button className="button button-saffron" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending enquiry…" : "Send enquiry"}
      </button>
      <p className="form-disclaimer">Your enquiry is not a confirmed booking. Availability, itinerary and terms are confirmed separately.</p>
    </form>
  );
}
