import type { Metadata } from "next";
import { YatraLandingPage } from "@/components/yatra-landing-page";

export const metadata: Metadata = {
  title: "Chardham Yatra 2027 by Road from Haridwar & Delhi",
  description:
    "Explore Chardham Yatra 2027 road-travel options in Uttarakhand, including Chardham, Teen Dham, Do Dham and Ek Dham. Contact us for confirmed package details and current rates.",
};

export default function ChardhamByRoadPage() {
  return <YatraLandingPage mode="road" />;
}
