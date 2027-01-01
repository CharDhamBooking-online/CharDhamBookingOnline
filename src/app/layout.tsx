import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://chardhambookingonline.com"),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/chardham-favicon.png", type: "image/png" },
    ],
    apple: [
      { url: "/chardham-favicon.png", type: "image/png" },
    ],
  },
  title: {
    default: "Chardham Booking Online | Plan Your Himalayan Yatra",
    template: "%s | Chardham Booking Online",
  },
  description:
    "Explore Chardham travel options and plan your Himalayan pilgrimage with Chardham Booking Online, a part of VacationHolidays.",
  openGraph: {
    type: "website",
    siteName: "Chardham Booking Online",
    title: "Chardham Booking Online",
    description: "Thoughtful travel planning for your Chardham Yatra.",
    url: "https://chardhambookingonline.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
