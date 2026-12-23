import type { MetadataRoute } from "next";
import { dhams } from "@/lib/site";

const baseUrl = "https://chardhambookingonline.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/chardham-by-road",
    "/chardham-by-air",
    "/dhams",
    "/travel-guide",
    "/hotels",
    "/transport",
    "/about-us",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cancellation-refund-policy",
    "/disclaimer",
  ];

  return [
    ...pages.map((path) => ({ url: `${baseUrl}${path}`, changeFrequency: "monthly" as const })),
    ...dhams.map(({ slug }) => ({ url: `${baseUrl}/dhams/${slug}`, changeFrequency: "monthly" as const })),
  ];
}
