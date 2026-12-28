import type { Metadata } from "next";
import { YatraLandingPage } from "@/components/yatra-landing-page";

export const metadata: Metadata = {
  title: "Chardham Yatra 2027 by Air | Helicopter Enquiries",
  description:
    "Explore Chardham Yatra 2027 helicopter travel-planning options in Uttarakhand. Chardham, Teen Dham, Do Dham and Ek Dham fares, operator and schedule require confirmation.",
};

export default function ChardhamByAirPage() {
  return <YatraLandingPage mode="air" />;
}
