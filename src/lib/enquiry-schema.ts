import { z } from "zod";
import { yatraCategoryIds } from "@/lib/site";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your name").max(100),
  mobile: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{8,20}$/, "Enter a valid phone number")
    .refine((value) => {
      const digits = value.replace(/\D/g, "").length;
      return digits >= 8 && digits <= 15;
    }, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email address").max(254),
  travelOption: z.enum(["road", "air"], { message: "Choose a travel option" }),
  selectedPackages: z
    .array(z.enum(yatraCategoryIds))
    .max(yatraCategoryIds.length)
    .refine((ids) => new Set(ids).size === ids.length, "Choose each package only once")
    .optional()
    .default([]),
  packageDetails: z.string().trim().max(800).optional().default(""),
  messagingConsent: z.boolean().refine((consented) => consented, "Please consent to WhatsApp and SMS updates"),
  preferredDate: z.string().date("Choose a valid travel date"),
  adults: z.number().int().min(1).max(30),
  children: z.number().int().min(0).max(30),
  pickupLocation: z.string().trim().min(2, "Enter a pickup location").max(120),
  specialRequirements: z.string().trim().max(1000).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
  website: z.string().max(0).optional(),
  submissionId: z.string().uuid(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type EnquiryFormValues = z.input<typeof enquirySchema>;
