import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Insurance Claims Assistance",
  description:
    "We handle your roofing insurance claim from start to finish. Direct communication with your carrier, full restoration coordination. Serving Orange, New Haven, Milford & all of Connecticut.",
  alternates: {
    canonical: "https://www.newenglandroofingct.com/insurance-claims",
  },
  openGraph: {
    title: "Insurance Claims Assistance | New England Roofing & Home Repair",
    description:
      "We handle your roofing insurance claim from start to finish. Direct communication with your carrier and full restoration coordination.",
    url: "https://www.newenglandroofingct.com/insurance-claims",
    siteName: "New England Roofing & Home Repair",
    locale: "en_US",
    type: "website",
  },
};

const steps = [
  {
    step: "01",
    title: "Call Us Immediately",
    description: "As soon as you notice damage, give us a call. We can provide emergency tarping same-day to prevent further damage.",
  },
  {
    step: "02",
    title: "Free Damage Assessment",
    description: "Our team will inspect your property, document all damage, and provide a detailed assessment report.",
  },
  {
    step: "03",
    title: "We Contact Your Insurance",
    description: "We communicate directly with your insurance carrier, submit documentation, and advocate for your claim.",
  },
  {
    step: "04",
    title: "Full Restoration",
    description: "Once approved, we complete the full restoration — from roof to gutters to siding — getting your property back to new.",
  },
];

const BASE_URL = "https://www.newenglandroofingct.com";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Insurance Claims", item: `${BASE_URL}/insurance-claims` },
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Roofing Insurance Claims Assistance",
  description:
    "We handle your roofing insurance claim from start to finish. Direct communication with your carrier, full restoration coordination.",
  provider: {
    "@type": "RoofingContractor",
    "@id": `${BASE_URL}/#business`,
  },
  areaServed: { "@type": "State", name: "Connecticut" },
  url: `${BASE_URL}/insurance-claims`,
};

export default function InsuranceClaimsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Hero */}
      <section className="py-20 sm:py-28 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-primary mb-3">
              Insurance Claims
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              We Handle the Paperwork.<br />
              <span className="text-primary">You Get Your Home Back.</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="mt-6 font-body text-lg text-gray-300 max-w-2xl">
              Navigating insurance claims after storm damage is stressful. We take that burden off your shoulders by working directly with your insurance company every step of the way.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white font-ui text-base font-semibold px-8 py-4 rounded-md transition-all hover:-translate-y-0.5"
              >
                Get Free Damage Inspection
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 sm:py-28 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-primary mb-3">
                How It Works
              </h2>
              <p className="font-display text-3xl sm:text-4xl font-bold text-white">
                Our Claims Process
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 100}>
                <div className="relative">
                  <div className="bg-dark border border-gray-700/30 rounded-lg p-6 h-full">
                    <span className="font-display text-4xl font-bold text-primary/30">{item.step}</span>
                    <h3 className="font-heading text-base font-bold uppercase tracking-wide text-white mt-2 mb-3">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm text-gray-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* What We Handle */}
      <section className="py-20 sm:py-28 bg-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-primary mb-3">
              What We Handle
            </h2>
            <p className="font-display text-2xl sm:text-3xl font-bold text-white mb-8">
              Complete Claims Support
            </p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <ul className="space-y-4">
              {[
                "Direct communication with your insurance carrier",
                "Complete documentation of all damage",
                "Help navigating the entire claims process",
                "Experience with post-storm damage claims",
                "Full restoration coordination from start to finish",
                "Emergency tarping and weatherproofing while claims are processed",
                "Hail, wind, ice, and fallen tree damage",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 font-body text-gray-300">
                  <svg className="w-5 h-5 mt-0.5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 sm:py-28 bg-black">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="flex justify-center gap-0.5 mb-6">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <blockquote className="font-display italic text-xl sm:text-2xl text-white leading-relaxed mb-6">
              &ldquo;I hired New England Roofing after our building was broken into leaving a hole in the roof. They were able to come out after hours to secure the property. After contacting my insurance company they were able to communicate directly with my carrier to get the claim settled.&rdquo;
            </blockquote>
            <p className="font-ui text-sm font-semibold text-primary">Gary Isaac</p>
            <p className="font-ui text-xs text-gray-300">Google Review</p>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Storm Damage? Don&apos;t Wait.
            </h2>
            <p className="font-body text-white/90 text-lg mb-8">
              The sooner you call, the sooner we can prevent further damage and start your claim.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:2037953947"
                className="inline-flex items-center justify-center bg-black hover:bg-dark text-white font-ui text-base font-semibold px-8 py-4 rounded-md transition-all hover:-translate-y-0.5"
              >
                Call Now: 203-795-3947
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border-2 border-white text-white font-ui text-base font-semibold px-8 py-4 rounded-md transition-all hover:-translate-y-0.5 hover:bg-white/10"
              >
                Request Inspection
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
