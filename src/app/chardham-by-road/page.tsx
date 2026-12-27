import type { Metadata } from "next";
import { YatraLandingPage } from "@/components/yatra-landing-page";

export const metadata: Metadata = {
  title: "Chardham Yatra Packages by Road from Haridwar & Delhi",
  description:
    "Explore Yamunotri, Gangotri, Kedarnath and Badrinath with Chardham, Teen Dham, Do Dham and Ek Dham road-yatra options. Ask for current details.",
};

export default function ChardhamByRoadPage() {
  return <YatraLandingPage mode="road" />;
}
