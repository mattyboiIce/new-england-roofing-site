import type { Metadata } from "next";
import Link from "next/link";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about New England Roofing & Home Repair services, process, insurance claims, financing, and warranties. Serving Orange, CT and all of Connecticut.",
  alternates: {
    canonical: "https://www.newenglandroofingct.com/faq",
  },
  openGraph: {
    title: "FAQ | New England Roofing & Home Repair",
    description:
      "Frequently asked questions about our roofing services, insurance claims, financing, and warranties.",
    url: "https://www.newenglandroofingct.com/faq",
    siteName: "New England Roofing & Home Repair",
    locale: "en_US",
    type: "website",
  },
};

const faqs = [
  {
    category: "General",
    questions: [
      {
        q: "How long has New England Roofing been in business?",
        a: "Our team brings over 20 years of professional roofing experience. We're a fully licensed, insured, and A+ BBB accredited business.",
      },
      {
        q: "What areas do you serve?",
        a: "We serve all of Connecticut with a focus on New Haven, Cheshire, Milford, Bridgeport, and Orange. Contact us to see if we cover your area.",
      },
      {
        q: "Do you offer free estimates?",
        a: "Yes! All roof inspections and estimates are completely free with no obligation. Call us at 203-795-3947 or fill out our contact form to schedule.",
      },
      {
        q: "Are you licensed and insured?",
        a: "Absolutely. We are fully licensed, insured, and bonded. We're also A+ BBB accredited, GAF certified, and an Atlas PRO Select contractor.",
      },
    ],
  },
  {
    category: "Roofing",
    questions: [
      {
        q: "How do I know if I need a roof repair or replacement?",
        a: "We offer free inspections to assess your roof's condition. Generally, if damage is localized, a repair may suffice. If your roof is 25-30+ years old or has widespread issues, replacement is often more cost-effective.",
      },
      {
        q: "How long does a roof replacement take?",
        a: "Most residential roof replacements are completed in 1-3 days, depending on the size and complexity of the project. We'll give you an accurate timeline before we start.",
      },
      {
        q: "What roofing materials do you use?",
        a: "As an Atlas PRO Select contractor, we primarily use Atlas premium roofing products. However, we can install any brand or material type you prefer, including asphalt shingles, EPDM, and TPO.",
      },
      {
        q: "Do you handle commercial roofing?",
        a: "Yes! We provide full commercial roofing services including EPDM and TPO repair, maintenance, and complete re-roofing.",
      },
    ],
  },
  {
    category: "Insurance & Financing",
    questions: [
      {
        q: "Do you work with insurance companies?",
        a: "Yes, we communicate directly with your insurance carrier, help document damage, and navigate the entire claims process for you. This is one of our specialties.",
      },
      {
        q: "What should I do after storm damage?",
        a: "Call us immediately at 203-795-3947. We can provide emergency tarping same-day to prevent further damage, then conduct a full assessment and help file your insurance claim.",
      },
      {
        q: "Do you offer financing?",
        a: "Yes, we offer affordable financing options because we believe everyone deserves a safe and long-lasting roof. Contact us to learn about available plans.",
      },
    ],
  },
  {
    category: "Process & Warranty",
    questions: [
      {
        q: "What does the process look like from start to finish?",
        a: "It starts with a free inspection. We'll provide an honest assessment and fair quote. Once approved, we schedule the work, complete it efficiently, and follow up to ensure your satisfaction.",
      },
      {
        q: "Do you clean up after the job?",
        a: "Absolutely. Our team cleans all materials before leaving each day. We use magnetic nail sweepers and leave your property as clean as we found it.",
      },
      {
        q: "What warranty do you offer?",
        a: "Our work comes with both manufacturer material warranties and our own workmanship guarantee. As an Atlas PRO Select contractor, we can offer enhanced manufacturer warranties.",
      },
    ],
  },
];

const BASE_URL = "https://www.newenglandroofingct.com";

const allQuestions = faqs.flatMap((cat) => cat.questions);

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: allQuestions.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "FAQ", item: `${BASE_URL}/faq` },
  ],
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="py-20 sm:py-28 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-primary mb-3">
            FAQ
          </h2>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 font-body text-lg text-gray-300 max-w-2xl">
            Find answers to common questions about our services, process, and what makes us different.
          </p>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-20 sm:py-28 bg-black">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="font-body text-white/90 text-lg mb-8">
            We&apos;re happy to help. Give us a call or send us a message.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:2037953947"
              className="inline-flex items-center justify-center bg-black hover:bg-dark text-white font-ui text-base font-semibold px-8 py-4 rounded-md transition-all hover:-translate-y-0.5"
            >
              Call: 203-795-3947
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border-2 border-white text-white font-ui text-base font-semibold px-8 py-4 rounded-md transition-all hover:-translate-y-0.5 hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
