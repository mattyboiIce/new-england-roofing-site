import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Complete roofing and home repair services in Connecticut. Residential & commercial roofing, storm damage restoration, siding, gutters, windows, and more. Serving Orange, New Haven, Milford CT.",
  alternates: {
    canonical: "https://www.newenglandroofingct.com/services",
  },
  openGraph: {
    title: "Our Services | New England Roofing & Home Repair",
    description:
      "Complete roofing and home repair services in Connecticut. Residential & commercial roofing, storm damage, siding, gutters, windows, and more.",
    url: "https://www.newenglandroofingct.com/services",
    siteName: "New England Roofing & Home Repair",
    locale: "en_US",
    type: "website",
  },
};

const serviceCategories = [
  {
    title: "Residential Roofing",
    description:
      "Dependable roof care for New England homes. From quick repairs to full replacements, we protect what matters most.",
    bg: "bg-white",
    services: [
      { name: "Roof Repairs", href: "/services/residential-roof-repairs", items: ["Shingle repair & replacement", "Leak diagnosis & patching", "Flashing repair", "Emergency tarping"] },
      { name: "Roof Replacements", href: "/services/residential-roof-replacements", items: ["Full roof replacement", "30+ year old home specialist", "Design through installation"], popular: true },
      { name: "New Construction", href: "/services/new-construction-roofing", items: ["New build installs", "Complete design-through-install", "Premium material selection"] },
      { name: "Storm Damage", href: "/services/storm-damage-restoration", items: ["Emergency response", "Insurance claim coordination", "Full restoration"], popular: true },
    ],
  },
  {
    title: "Commercial Roofing",
    description:
      "Top-tier commercial roofing — EPDM, TPO, and flat roof specialists with 20+ years experience.",
    bg: "bg-gradient-to-b from-gray-100 to-white",
    services: [
      { name: "Commercial Repairs", href: "/services/commercial-roof-repairs", items: ["EPDM roof repair", "TPO roof repair", "Leak resolution", "Preventative maintenance"] },
      { name: "Commercial Replacements", href: "/services/commercial-roof-replacements", items: ["EPDM re-roofing", "TPO re-roofing", "Full commercial replacement"] },
    ],
  },
  {
    title: "Exterior Services",
    description:
      "Complete exterior home improvement — siding, gutters, windows, paint, and chimney services.",
    bg: "bg-white",
    services: [
      { name: "Siding", href: "/services/siding", items: ["Vinyl siding", "Wood siding", "Full replacement"] },
      { name: "Gutters", href: "/services/gutters", items: ["Gutter replacement", "Leaf guards", "Sealing & repair"] },
      { name: "Windows", href: "/services/windows", items: ["Installation", "Replacement", "Energy-efficient"] },
      { name: "Exterior Paint", href: "/services/exterior-paint", items: ["Professional painting", "Surface prep", "Premium products"] },
      { name: "Chimneys", href: "/services/chimneys", items: ["Chimney repair", "Flashing", "Cap installation"] },
    ],
  },
  {
    title: "Interior Services",
    description: "Full interior remodeling to transform your living spaces.",
    bg: "bg-gradient-to-b from-gray-100 to-white",
    services: [
      { name: "Interior Remodeling", href: "/services/interior-remodeling", items: ["Kitchen remodeling", "Bathroom remodeling", "Full renovation"] },
    ],
  },
];

const BASE_URL = "https://www.newenglandroofingct.com";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="py-20 sm:py-28 bg-white relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal>
            <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
              What We Do
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-black leading-tight">
              Our Services
            </h1>
            <p className="mt-4 font-body text-lg text-gray-500 max-w-2xl">
              Residential and commercial services for our New England neighbors. Contact us for a free consultation.
            </p>
          </ScrollReveal>

          {/* Quick links */}
          <ScrollReveal delay={200}>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Residential", "Commercial", "Exterior", "Interior", "Service Areas"].map((label) => (
                <Link
                  key={label}
                  href={label === "Service Areas" ? "/services/service-areas" : `#${label.toLowerCase()}`}
                  className="font-ui text-sm font-semibold px-5 py-2.5 rounded-full bg-gray-100 text-gray-700 hover:bg-primary hover:text-white transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Service Categories */}
      {serviceCategories.map((category) => (
        <section
          key={category.title}
          id={category.title.split(" ")[0].toLowerCase()}
          className={`py-20 sm:py-24 ${category.bg}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
                {category.title}
              </span>
              <p className="font-body text-gray-500 max-w-3xl mb-10 leading-relaxed">
                {category.description}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.services.map((service, i) => (
                <ScrollReveal key={service.href} delay={i * 100}>
                  <Link
                    href={service.href}
                    className="group relative bg-white rounded-2xl p-7 shadow-card hover:shadow-lifted hover:-translate-y-1 transition-all duration-300 block h-full border border-gray-100"
                  >
                    {"popular" in service && service.popular && (
                      <span className="absolute -top-3 right-4 bg-primary text-white font-ui text-xs font-bold px-3 py-1 rounded-full shadow-orange">
                        Popular
                      </span>
                    )}
                    <h3 className="font-ui text-lg font-bold text-black group-hover:text-primary transition-colors mb-4">
                      {service.name}
                    </h3>
                    <ul className="space-y-2 mb-6">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 font-body text-sm text-gray-500">
                          <svg className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <span className="font-ui text-sm text-primary font-semibold group-hover:translate-x-1 transition-transform inline-block">
                      Learn More &rarr;
                    </span>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Service Areas Banner */}
      <section className="py-16 bg-gradient-to-r from-gray-100 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white rounded-2xl p-8 sm:p-10 shadow-card">
              <div>
                <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-3">
                  Service Areas
                </span>
                <p className="font-display text-2xl sm:text-3xl font-bold text-black">
                  Serving 10+ Towns Across Connecticut
                </p>
                <p className="mt-2 font-body text-gray-500">
                  Orange, Milford, New Haven, West Haven, Shelton, Hamden, Cheshire & more.
                </p>
              </div>
              <Link
                href="/services/service-areas"
                className="flex-shrink-0 inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-ui text-base font-bold px-8 py-4 rounded-lg transition-all hover:-translate-y-1 shadow-orange"
              >
                View All Areas
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-hover to-primary-light" />
        <ScrollReveal>
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Not Sure What You Need?
            </h2>
            <p className="font-body text-white/85 text-lg mb-8">
              Schedule a free inspection and we&apos;ll assess your property and recommend the best solution.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white text-primary font-ui text-lg font-bold px-10 py-5 rounded-lg transition-all hover:-translate-y-1 shadow-lifted"
            >
              Get Free Inspection
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
