import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about New England Roofing & Home Repair — founded on honesty, transparency, and 20+ years of professional experience. A+ BBB rated roofing company in Orange, CT.",
  alternates: {
    canonical: "https://www.newenglandroofingct.com/about",
  },
  openGraph: {
    title: "About Us | New England Roofing & Home Repair",
    description:
      "Founded on honesty, transparency, and 20+ years of professional experience. A+ BBB rated roofing company serving Connecticut.",
    url: "https://www.newenglandroofingct.com/about",
    siteName: "New England Roofing & Home Repair",
    locale: "en_US",
    type: "website",
  },
};

const values = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Transparency & Honest Pricing",
    description: "No hidden fees. No surprises. We give you a fair quote and stick to it.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "20+ Years of Experience",
    description: "Our team brings decades of hands-on roofing and home repair expertise to every job.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "100% Customer Satisfaction",
    description: "We don't consider a job done until you're completely happy with the results.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: "High-Quality Materials Only",
    description: "As an Atlas PRO Select partner, we use only the best materials with manufacturer warranties.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: "A+ BBB / Award-Winning",
    description: "Recognized for our commitment to ethical business practices and outstanding service.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Insurance Claims Assistance",
    description: "We work directly with your carrier to make the claims process stress-free.",
  },
];

const BASE_URL = "https://www.newenglandroofingct.com";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "About Us", item: `${BASE_URL}/about` },
  ],
};

const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About New England Roofing & Home Repair",
  description:
    "Founded on honesty, transparency, and 20+ years of professional experience. Learn our origin story and core values.",
  url: `${BASE_URL}/about`,
  mainEntity: {
    "@type": "RoofingContractor",
    "@id": `${BASE_URL}/#business`,
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }}
      />

      {/* Hero */}
      <section className="py-20 sm:py-28 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="font-heading text-sm font-bold uppercase tracking-widest text-primary mb-3">
              About Us
            </p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Our Story
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="mt-4 font-body text-lg text-gray-300 max-w-2xl">
              How a bad roof, broken promises, and a dinner conversation turned into
              Connecticut&apos;s most trusted roofing company.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Origin Story — Editorial Layout */}
      <section className="py-20 sm:py-28 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Pull Quote — Left */}
            <ScrollReveal direction="left">
              <div className="lg:sticky lg:top-32">
                <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-primary mb-6">
                  Why We Started
                </h2>
                <blockquote className="border-l-4 border-primary pl-6 py-2">
                  <p className="font-display italic text-3xl sm:text-4xl text-white leading-snug">
                    &ldquo;We wished a company like ours existed when we needed one. So we built it.&rdquo;
                  </p>
                </blockquote>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-12 h-0.5 bg-primary" />
                  <p className="font-ui text-sm text-gray-300 uppercase tracking-wider">
                    Founded on Trust
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Body Text — Right */}
            <ScrollReveal direction="right">
              <div className="space-y-6 font-body text-gray-300 leading-relaxed text-lg">
                <p>
                  The founder and his wife purchased their dream home and were told it had a new roof. Within a few years, the roof was leaking badly. They filed warranty claims, but every one was denied.
                </p>
                <p>
                  Two different roofing companies were hired to fix the problem. Neither was honest about the scope of the work or the pricing. By the time the dust settled, there was over{" "}
                  <strong className="text-primary font-semibold">$20,000 in water damage</strong>{" "}
                  &mdash; and still a leaking roof.
                </p>
                <p>
                  Finally, they found a trustworthy independent roofer who fixed everything properly and became a family friend. Over dinner one night, the conversation turned to how many homeowners must be going through the same nightmare. The joke became a plan, and the plan became{" "}
                  <strong className="text-white">New England Roofing & Home Repair</strong>.
                </p>
                <p>
                  The mission was simple:{" "}
                  <strong className="text-white">proper workmanship for normal prices</strong>. Every crew member brings 20+ years of professional experience. Every quote is honest. Every job is done right.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Your Trusted Roofers — Stats */}
      <section className="py-20 sm:py-28 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-primary mb-3">
                Your Trusted Roofers
              </h2>
              <p className="font-display text-3xl sm:text-4xl font-bold text-white">
                20+ Years of Professional Excellence
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { stat: "20+", label: "Years Experience" },
              { stat: "A+", label: "BBB Rating" },
              { stat: "84", label: "5-Star Reviews" },
            ].map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 100}>
                <div className="bg-black border border-gray-700/30 rounded-lg p-10 hover:border-primary/40 transition-all hover:-translate-y-1">
                  <p className="font-display text-6xl font-bold text-primary mb-3">{item.stat}</p>
                  <p className="font-ui text-sm text-gray-300 uppercase tracking-wider">{item.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-28 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-primary mb-3">
                Our Values
              </h2>
              <p className="font-display text-3xl sm:text-4xl font-bold text-white">
                What We Stand For
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 75}>
                <div className="bg-black border border-gray-700/30 rounded-lg p-8 hover:border-primary/40 transition-all hover:-translate-y-1 group h-full">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-5 group-hover:bg-primary/20 transition-colors">
                    {value.icon}
                  </div>
                  <h3 className="font-heading text-base font-bold uppercase tracking-wide text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="font-body text-sm text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Work with a Team You Can Trust?
            </h2>
            <p className="font-body text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Schedule your free consultation today and experience the New England difference.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-black hover:bg-dark text-white font-ui text-base font-semibold px-8 py-4 rounded-md transition-all hover:-translate-y-0.5"
              >
                Get Free Consultation
              </Link>
              <a
                href="tel:2037953947"
                className="inline-flex items-center justify-center border-2 border-white/30 hover:border-white text-white font-ui text-base font-semibold px-8 py-4 rounded-md transition-all hover:-translate-y-0.5"
              >
                Call 203-795-3947
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
