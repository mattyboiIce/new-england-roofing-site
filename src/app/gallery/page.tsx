import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View our portfolio of completed roofing and home repair projects in Orange, Milford, New Haven & Bridgeport CT. Before & after photos of roof replacements, storm damage restoration, and more.",
  alternates: {
    canonical: "https://www.newenglandroofingct.com/gallery",
  },
  openGraph: {
    title: "Project Gallery | New England Roofing & Home Repair",
    description:
      "Browse our portfolio of completed roofing and home repair projects across Connecticut.",
    url: "https://www.newenglandroofingct.com/gallery",
    siteName: "New England Roofing & Home Repair",
    locale: "en_US",
    type: "website",
  },
};

const projects = [
  { title: "Full Roof Replacement — Orange, CT", category: "Residential", description: "Complete tear-off and replacement with Atlas premium shingles on a 30+ year old colonial home." },
  { title: "Storm Damage Restoration — Milford, CT", category: "Storm Damage", description: "Emergency response and full restoration after severe wind and hail damage." },
  { title: "Commercial Flat Roof — New Haven, CT", category: "Commercial", description: "TPO re-roofing on a 10,000 sq ft commercial building." },
  { title: "Vinyl Siding Installation — Cheshire, CT", category: "Siding", description: "Complete siding replacement with insulated vinyl siding in classic gray." },
  { title: "Roof Replacement — Bridgeport, CT", category: "Residential", description: "Two-day complete roof replacement with architectural shingles." },
  { title: "Gutter & Leaf Guard — Orange, CT", category: "Gutters", description: "Full gutter replacement with leaf guard system installation." },
  { title: "EPDM Commercial Repair — Milford, CT", category: "Commercial", description: "Major leak repair on aging EPDM commercial roof membrane." },
  { title: "Chimney Repair & Flashing — New Haven, CT", category: "Chimneys", description: "Complete chimney flashing replacement and mortar repair." },
  { title: "Insurance Claim Restoration — Bridgeport, CT", category: "Storm Damage", description: "Full roof and gutter restoration coordinated through homeowner insurance claim." },
];

const categories = ["All", "Residential", "Commercial", "Storm Damage", "Siding", "Gutters", "Chimneys"];

const BASE_URL = "https://www.newenglandroofingct.com";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Gallery", item: `${BASE_URL}/gallery` },
  ],
};

const galleryJsonLd = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "New England Roofing Project Gallery",
  description:
    "Portfolio of completed roofing and home repair projects across Connecticut including roof replacements, storm damage restoration, siding, and more.",
  url: `${BASE_URL}/gallery`,
  about: {
    "@type": "RoofingContractor",
    "@id": `${BASE_URL}/#business`,
  },
};

export default function GalleryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }}
      />

      {/* Hero */}
      <section className="py-20 sm:py-28 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="font-heading text-sm font-bold uppercase tracking-widest text-primary mb-3">
              Our Work
            </p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Project Gallery
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="mt-4 font-body text-lg text-gray-300 max-w-2xl">
              Browse our portfolio of completed projects across Connecticut. Each project represents our commitment to quality craftsmanship and customer satisfaction.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter Tags */}
      <section className="py-8 bg-black border-b border-gray-700/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`font-ui text-sm px-4 py-2 rounded-full transition-colors ${
                  cat === "All"
                    ? "bg-primary text-white"
                    : "bg-dark border border-gray-700/30 text-gray-300 hover:text-primary hover:border-primary/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 sm:py-28 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ScrollReveal key={project.title} delay={(i % 3) * 100}>
              <div
                className="group bg-dark border border-gray-700/30 rounded-lg overflow-hidden hover:border-primary/40 transition-all h-full"
              >
                {/* Image Placeholder */}
                <div className="aspect-[4/3] bg-gray-500/20 flex items-center justify-center">
                  <div className="text-center p-4">
                    <svg className="w-12 h-12 text-gray-500/50 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="font-ui text-xs text-gray-500/50">Project Photo</p>
                  </div>
                </div>
                <div className="p-6">
                  <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
                    {project.category}
                  </span>
                  <h3 className="font-heading text-base font-bold uppercase tracking-wide text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="font-body text-sm text-gray-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="font-body text-white/90 text-lg mb-8">
              Let us add your home to our portfolio of satisfied customers.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-black hover:bg-dark text-white font-ui text-base font-semibold px-8 py-4 rounded-md transition-all hover:-translate-y-0.5"
            >
              Get Free Inspection
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
