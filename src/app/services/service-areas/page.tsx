import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "New England Roofing & Home Repair serves Orange, Milford, West Haven, New Haven, Shelton, Derby, Woodbridge, Bethany, Hamden & Cheshire CT. Free roof inspections.",
  alternates: {
    canonical: "https://www.newenglandroofingct.com/services/service-areas",
  },
  openGraph: {
    title: "Service Areas | New England Roofing & Home Repair",
    description:
      "Serving 10+ towns across Connecticut including Orange, Milford, New Haven, West Haven, Shelton, Hamden & Cheshire. Free roof inspections.",
    url: "https://www.newenglandroofingct.com/services/service-areas",
    siteName: "New England Roofing & Home Repair",
    locale: "en_US",
    type: "website",
  },
};

const serviceAreas = [
  {
    name: "Orange, CT",
    distance: "Headquarters",
    description: "Our home base. Serving Orange homeowners with same-day response for emergencies and free inspections.",
    highlight: true,
  },
  {
    name: "Milford, CT",
    distance: "5 miles",
    description: "Full residential and commercial roofing services for Milford's coastal properties and inland homes.",
  },
  {
    name: "West Haven, CT",
    distance: "6 miles",
    description: "Storm damage restoration, roof replacements, and siding for West Haven's shoreline community.",
  },
  {
    name: "New Haven, CT",
    distance: "7 miles",
    description: "Commercial and residential roofing for New Haven — from historic homes to modern developments.",
  },
  {
    name: "Woodbridge, CT",
    distance: "4 miles",
    description: "Premium roof replacements and exterior services for Woodbridge's beautiful residential properties.",
  },
  {
    name: "Bethany, CT",
    distance: "8 miles",
    description: "Roofing and home repair for Bethany's rural homes — including storm damage and new construction.",
  },
  {
    name: "Derby, CT",
    distance: "9 miles",
    description: "Reliable roofing solutions for Derby homeowners — repairs, replacements, and insurance claim support.",
  },
  {
    name: "Shelton, CT",
    distance: "10 miles",
    description: "Full-service roofing and exterior work for Shelton's growing residential and commercial properties.",
  },
  {
    name: "Hamden, CT",
    distance: "10 miles",
    description: "Expert roof care for Hamden — from quick repairs to complete replacements with financing available.",
  },
  {
    name: "Cheshire, CT",
    distance: "12 miles",
    description: "Serving Cheshire with premium roofing, siding, gutters, and interior remodeling services.",
  },
];

const topServices = [
  { name: "Roof Replacements", href: "/services/residential-roof-replacements", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { name: "Roof Repairs", href: "/services/residential-roof-repairs", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" },
  { name: "Storm Damage", href: "/services/storm-damage-restoration", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
  { name: "Siding", href: "/services/siding", icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 8a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1v-2z" },
  { name: "Gutters", href: "/services/gutters", icon: "M19 14l-7 7m0 0l-7-7m7 7V3" },
  { name: "Insurance Claims", href: "/insurance-claims", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
];

const BASE_URL = "https://www.newenglandroofingct.com";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
    { "@type": "ListItem", position: 3, name: "Service Areas", item: `${BASE_URL}/services/service-areas` },
  ],
};

const serviceAreaJsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  "@id": `${BASE_URL}/#business`,
  name: "New England Roofing & Home Repair LLC",
  areaServed: serviceAreas.map((area) => ({
    "@type": "City",
    name: area.name.replace(", CT", ""),
    containedInPlace: { "@type": "State", name: "Connecticut" },
  })),
};

export default function ServiceAreasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceAreaJsonLd) }}
      />

      {/* Hero */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
              Where We Work
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-black leading-tight">
              Service Areas
            </h1>
            <p className="mt-4 font-body text-lg text-gray-500 max-w-2xl">
              Based in Orange, CT, we serve homeowners and businesses throughout the greater New Haven area and beyond. Free inspections for all locations.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Map + Areas */}
      <section className="py-20 sm:py-28 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Map */}
            <ScrollReveal direction="left" className="lg:col-span-2">
              <div className="rounded-2xl overflow-hidden shadow-card sticky top-28">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3740.863341780355!2d-73.00304072394646!3d41.266675771315484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e7df51b85cd2cd%3A0x4db2eb0c1bc2bc11!2sNew%20England%20Roofing%20%26%20Home%20Repair!5e1!3m2!1sen!2sus!4v1774305552474!5m2!1sen!2sus"
                  width="100%"
                  height="500"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="New England Roofing service area map"
                />
              </div>
            </ScrollReveal>

            {/* Area Cards */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {serviceAreas.map((area, i) => (
                <ScrollReveal key={area.name} delay={i * 60}>
                  <div className={`rounded-2xl p-6 transition-all hover:shadow-lifted hover:-translate-y-1 ${
                    area.highlight
                      ? "bg-primary text-white shadow-orange"
                      : "bg-white shadow-card"
                  }`}>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className={`font-ui text-lg font-bold ${area.highlight ? "text-white" : "text-black"}`}>
                        {area.name}
                      </h3>
                      <span className={`font-ui text-xs font-semibold px-3 py-1 rounded-full ${
                        area.highlight
                          ? "bg-white/20 text-white"
                          : "bg-primary/10 text-primary"
                      }`}>
                        {area.distance}
                      </span>
                    </div>
                    <p className={`font-body text-sm leading-relaxed ${area.highlight ? "text-white/85" : "text-gray-500"}`}>
                      {area.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top Services */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
                What We Offer
              </span>
              <p className="font-display text-3xl sm:text-4xl font-bold text-black">
                Our Most Requested Services
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topServices.map((service, i) => (
              <ScrollReveal key={service.name} delay={i * 100}>
                <Link
                  href={service.href}
                  className="group flex items-center gap-5 bg-gray-100/60 rounded-2xl p-6 border border-gray-100 hover:shadow-card hover:-translate-y-1 transition-all"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={service.icon} />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-ui text-base font-bold text-black group-hover:text-primary transition-colors">
                      {service.name}
                    </h3>
                    <span className="font-ui text-sm text-gray-300">View details &rarr;</span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-hover to-primary-light" />
        <ScrollReveal>
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Don&apos;t See Your Town?
            </h2>
            <p className="font-body text-white/85 text-lg mb-8 max-w-2xl mx-auto">
              We serve all of Connecticut. Give us a call and we&apos;ll let you know if we cover your area — chances are, we do.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white text-primary font-ui text-lg font-bold px-10 py-5 rounded-lg transition-all hover:-translate-y-1 shadow-lifted"
              >
                Get Free Inspection
              </Link>
              <a
                href="tel:2037953947"
                className="inline-flex items-center justify-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 text-white font-ui text-lg font-bold px-10 py-5 rounded-lg transition-all hover:-translate-y-1 hover:bg-white/25"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call: 203-795-3947
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
