import type { Metadata } from "next";
import Script from "next/script";
import { Raleway } from "next/font/google";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const BASE_URL = "https://www.newenglandroofingct.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "New England Roofing & Home Repair | Expert Roofing Solutions CT",
    template: "%s | New England Roofing & Home Repair",
  },
  description:
    "20+ years of expert roofing solutions in Connecticut. Residential & commercial roofing, storm damage restoration, siding, gutters & more. A+ BBB rated. Free inspections.",
  keywords: [
    "New England roofing",
    "roofing company Orange CT",
    "roof repair New Haven CT",
    "commercial roofing Connecticut",
    "storm damage restoration CT",
    "EPDM roof replacement CT",
    "roof replacement Milford CT",
    "roofer near me Connecticut",
    "roofing contractor New Haven County",
    "best roofer Orange CT",
  ],
  openGraph: {
    title: "New England Roofing & Home Repair | Expert Roofing Solutions CT",
    description:
      "20+ years of expert roofing solutions in Connecticut. A+ BBB rated. Free inspections available.",
    url: BASE_URL,
    siteName: "New England Roofing & Home Repair",
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: BASE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your Google Search Console verification code here
    // google: "your-verification-code",
  },
};

// JSON-LD: LocalBusiness + AggregateRating (site-wide)
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  "@id": `${BASE_URL}/#business`,
  name: "New England Roofing & Home Repair LLC",
  alternateName: "NE Roofing & Repair",
  description:
    "20+ years of expert roofing solutions in Connecticut. Residential & commercial roofing, storm damage restoration, siding, gutters & more. A+ BBB rated.",
  url: BASE_URL,
  telephone: "+1-203-795-3947",
  faxNumber: "+1-203-553-9821",
  email: "info@newenglandroofingct.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "284 Racebrook Road",
    addressLocality: "Orange",
    addressRegion: "CT",
    postalCode: "06477",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 41.2667,
    longitude: -73.0030,
  },
  areaServed: [
    { "@type": "City", name: "Orange", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "New Haven", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Milford", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Bridgeport", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Cheshire", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "West Haven", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Shelton", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Derby", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Woodbridge", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Bethany", containedInPlace: { "@type": "State", name: "Connecticut" } },
    { "@type": "City", name: "Hamden", containedInPlace: { "@type": "State", name: "Connecticut" } },
  ],
  sameAs: [
    "https://www.facebook.com/NewEnglandRoofingCT",
    "https://www.instagram.com/newenglandroofingct",
    "https://www.bbb.org/us/ct/orange/profile/roofing-contractors/new-england-roofing-home-repair-llc-0111-110077",
  ],
  priceRange: "$$",
  paymentAccepted: "Cash, Check, Credit Card, Financing Available",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "84",
    bestRating: "5",
    worstRating: "1",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Roofing & Home Repair Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Residential Roof Repairs" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Residential Roof Replacements" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Commercial Roof Repairs" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Commercial Roof Replacements" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Storm Damage Restoration" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Siding Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gutter Services" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Window Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Insurance Claims Assistance" } },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${raleway.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-black text-white">
        <Navigation />
        <main className="flex-1 pt-24">{children}</main>
        <Footer />
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="69c119683d9084034b660989"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
