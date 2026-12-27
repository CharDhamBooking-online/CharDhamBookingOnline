import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <ContentPage
      eyebrow="Legal information · Draft"
      title="Privacy Policy"
      description="Draft privacy information for review before publication."
      notice="DRAFT — This policy requires review and approval by the business and a qualified legal professional before publication. Update it to reflect the actual data collected, vendors, retention and user rights."
      sections={[
        { heading: "Information you provide", paragraphs: ["When you contact the business or submit a travel enquiry, information such as your name, contact details, travel preferences and message may be collected to respond to you and manage your request. The final scope must be confirmed by the business."] },
        { heading: "How information may be used", paragraphs: ["Information may be used to respond to enquiries, discuss requested travel arrangements and provide service-related communications. If you submit the enquiry form and consent, your enquiry details and mobile number may be used to send enquiry-related messages by WhatsApp and SMS. Message and data rates may apply. Any additional purposes, sharing, retention periods and legal bases must be reviewed and completed before publication."] },
        { heading: "Service providers and security", paragraphs: ["The website may use hosting, database and email service providers, including Resend for email and MSG91 for WhatsApp and SMS notifications. The business should document appropriate safeguards, retention periods and any relevant data transfers before this draft is approved."] },
        { heading: "Contact", paragraphs: ["For privacy questions, contact support@chardhambookingonline.com. This draft is not a substitute for a complete legal review."] },
      ]}
      cta={false}
    />
  );
}
