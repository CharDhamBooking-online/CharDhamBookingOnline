import type { Metadata } from "next";
import { YatraLandingPage } from "@/components/yatra-landing-page";

export const metadata: Metadata = {
  title: "Chardham Yatra Packages by Air",
  description:
    "Explore helicopter-based Chardham, Teen Dham, Do Dham and Ek Dham travel-planning options. Operator, schedule and availability require confirmation.",
};

export default function ChardhamByAirPage() {
  return <YatraLandingPage mode="air" />;
}
