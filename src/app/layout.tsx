import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import { clinic } from "@/data/clinic";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-dm-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(clinic.siteUrl),
  title: "Lumora Dental | Thoughtful Dental Care",
  description: clinic.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: clinic.name, title: "Lumora Dental | Thoughtful Dental Care", description: clinic.description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The Reveal component adds a `js` class on the client.
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
