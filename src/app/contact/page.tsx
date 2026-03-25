import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact New England Roofing & Home Repair for a free roof inspection. Call 203-795-3947 or fill out our form. Serving Orange, New Haven, Milford & Bridgeport, CT.",
  alternates: {
    canonical: "https://www.newenglandroofingct.com/contact",
  },
  openGraph: {
    title: "Contact Us | New England Roofing & Home Repair",
    description:
      "Get your free roof inspection. Call 203-795-3947 or fill out our form. Serving Orange, New Haven, Milford & Bridgeport, CT.",
    url: "https://www.newenglandroofingct.com/contact",
    siteName: "New England Roofing & Home Repair",
    locale: "en_US",
    type: "website",
  },
};

const BASE_URL = "https://www.newenglandroofingct.com";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Contact Us", item: `${BASE_URL}/contact` },
  ],
};

const contactPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact New England Roofing & Home Repair",
  description: "Get your free roof inspection. Call 203-795-3947 or fill out our contact form.",
  url: `${BASE_URL}/contact`,
  mainEntity: {
    "@type": "RoofingContractor",
    "@id": `${BASE_URL}/#business`,
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />

      {/* Hero */}
      <section className="py-20 sm:py-28 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="font-heading text-sm font-bold uppercase tracking-widest text-primary mb-3">
              Get in Touch
            </p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Contact Us
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="mt-4 font-body text-lg text-gray-300 max-w-2xl">
              Ready for your free roof inspection? Give us a call or fill out the form below and we&apos;ll get back to you within 24 hours.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-20 sm:py-28 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info */}
            <div>
              <ScrollReveal direction="left">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-10">
                  Let&apos;s Talk About Your Project
                </h2>
              </ScrollReveal>

              <div className="space-y-8">
                <ScrollReveal direction="left" delay={100}>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold uppercase tracking-wide text-white">
                        Phone
                      </h3>
                      <a
                        href="tel:2037953947"
                        className="font-ui text-lg text-primary hover:text-primary-hover transition-colors font-semibold"
                      >
                        203-795-3947
                      </a>
                      <p className="font-ui text-xs text-gray-500 mt-1">Fax: 203-553-9821</p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal direction="left" delay={150}>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold uppercase tracking-wide text-white">
                        Email
                      </h3>
                      <a
                        href="mailto:info@newenglandroofingct.com"
                        className="font-ui text-gray-300 hover:text-primary transition-colors"
                      >
                        info@newenglandroofingct.com
                      </a>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal direction="left" delay={200}>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold uppercase tracking-wide text-white">
                        Address
                      </h3>
                      <p className="font-ui text-gray-300">
                        284 Racebrook Road<br />
                        Orange, CT 06477
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal direction="left" delay={250}>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold uppercase tracking-wide text-white">
                        Service Area
                      </h3>
                      <p className="font-ui text-gray-300 text-sm">
                        New Haven &middot; Cheshire &middot; Milford &middot; Bridgeport &middot; Orange &middot; All of Connecticut
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Google Map */}
              <ScrollReveal direction="left" delay={300}>
                <div className="mt-10 rounded-lg overflow-hidden border border-gray-700/30">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3740.863341780355!2d-73.00304072394646!3d41.266675771315484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e7df51b85cd2cd%3A0x4db2eb0c1bc2bc11!2sNew%20England%20Roofing%20%26%20Home%20Repair!5e1!3m2!1sen!2sus!4v1774305552474!5m2!1sen!2sus"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="New England Roofing & Home Repair location"
                  />
                </div>
              </ScrollReveal>
            </div>

            {/* Form */}
            <ScrollReveal direction="right">
              <div className="bg-dark border border-gray-700/30 rounded-lg p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  Schedule Your Free Inspection
                </h3>
                <p className="font-body text-sm text-gray-300 mb-6">
                  Fill out the form below and our team will reach out within 24 hours.
                </p>
                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 sm:py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Prefer to Talk? We&apos;re Here.
            </h2>
            <p className="font-body text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Call us directly and speak to a real person. No phone trees, no runaround.
            </p>
            <a
              href="tel:2037953947"
              className="inline-flex items-center justify-center gap-3 bg-black hover:bg-dark text-white font-ui text-lg font-semibold px-10 py-5 rounded-md transition-all hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call 203-795-3947
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
