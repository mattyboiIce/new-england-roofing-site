import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";

interface ServiceData {
  title: string;
  metaDescription: string;
  headline: string;
  intro: string[];
  included: string[];
  whyChoose: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: { name: string; href: string }[];
}

const services: Record<string, ServiceData> = {
  "residential-roof-repairs": {
    title: "Residential Roof Repairs",
    metaDescription: "Expert residential roof repair services in Connecticut. Shingle repair, leak diagnosis, flashing repair & emergency tarping. Free inspections available.",
    headline: "Residential Roof Repairs",
    intro: [
      "The homes in New England and the Fairfield Counties are stunningly beautiful. But, with unpredictable weather patterns and frequently changing climates, a lot can go wrong with your roof.",
      "Our experienced team specializes in diagnosing and repairing all types of residential roof issues quickly and effectively, minimizing damage to your home and your wallet.",
    ],
    included: [
      "Shingle repair and replacement (asphalt)",
      "Flat roof repair",
      "Leak diagnosis and patching",
      "Flashing repair",
      "Emergency tarping and securing",
      "Free roof inspection and estimate",
    ],
    whyChoose: [
      { title: "Fast Response", text: "We respond quickly — often next day — to protect your home from further damage." },
      { title: "Honest Assessment", text: "We'll tell you exactly what's wrong and give you an honest, fair quote." },
      { title: "Quality Guaranteed", text: "All repairs use premium materials and are backed by our workmanship guarantee." },
    ],
    faqs: [
      { q: "How quickly can you come out for a repair?", a: "We typically schedule inspections within 24-48 hours and can provide emergency tarping same-day." },
      { q: "Do you offer free estimates?", a: "Yes! All roof inspections and estimates are completely free with no obligation." },
      { q: "Can you work with my insurance company?", a: "Absolutely. We communicate directly with your insurance carrier and help navigate the claims process." },
    ],
    related: [
      { name: "Roof Replacements", href: "/services/residential-roof-replacements" },
      { name: "Storm Damage", href: "/services/storm-damage-restoration" },
      { name: "Gutters", href: "/services/gutters" },
    ],
  },
  "residential-roof-replacements": {
    title: "Residential Roof Replacements",
    metaDescription: "Full residential roof replacement in Connecticut. 20+ years experience, premium materials, Atlas PRO Select contractor. Free estimates.",
    headline: "Residential Roof Replacements",
    intro: [
      "When repairs are no longer enough, a full roof replacement is the smartest investment you can make in your home. Our team specializes in complete residential roof replacements, particularly for homes 30+ years old.",
      "From the initial design consultation through final installation, we handle every step of the process with the care and precision your home deserves.",
    ],
    included: [
      "Full residential roof replacement",
      "Complete tear-off and disposal of old roofing",
      "Premium Atlas shingle installation",
      "New underlayment and ice/water shield",
      "Flashing replacement and ridge vent installation",
      "Final inspection and cleanup",
    ],
    whyChoose: [
      { title: "Atlas PRO Select Contractor", text: "We use Atlas premium roofing products backed by enhanced manufacturer warranties." },
      { title: "Homes 30+ Years Specialist", text: "We specialize in older New England homes that need special care during replacement." },
      { title: "Clean Job Sites", text: "We clean all materials before leaving each day — your property is respected throughout." },
    ],
    faqs: [
      { q: "How long does a roof replacement take?", a: "Most residential roof replacements are completed in 1-3 days depending on size and complexity." },
      { q: "What materials do you use?", a: "We're an Atlas PRO Select contractor and use premium Atlas shingles, but we can install any brand you prefer." },
      { q: "Do you offer financing?", a: "Yes, we offer affordable financing options so everyone can have a safe, long-lasting roof." },
    ],
    related: [
      { name: "Roof Repairs", href: "/services/residential-roof-repairs" },
      { name: "Storm Damage", href: "/services/storm-damage-restoration" },
      { name: "Siding", href: "/services/siding" },
    ],
  },
  "commercial-roof-repairs": {
    title: "Commercial Roof Repairs",
    metaDescription: "Commercial roof repair services in CT. EPDM, TPO, and flat roof specialists. 20+ years experience. Fast response times.",
    headline: "Commercial Roof Repairs",
    intro: [
      "We're committed to offering top-tier commercial roofing services. We understand the unique challenges of commercial roofing and work hard to ensure you get the absolute best results.",
      "Whether it's a small leak or significant damage, our team has the experience and equipment to handle commercial roof repairs of any scale.",
    ],
    included: [
      "EPDM roof repair",
      "TPO roof repair",
      "Flat roof leak resolution",
      "Seam and flashing repair",
      "Preventative maintenance programs",
      "Waterproofing services",
    ],
    whyChoose: [
      { title: "Commercial Specialists", text: "20+ years working with EPDM, TPO, and all commercial roofing systems." },
      { title: "Minimal Disruption", text: "We work around your business schedule to minimize impact on operations." },
      { title: "Maintenance Programs", text: "Proactive maintenance plans to prevent costly repairs and extend roof life." },
    ],
    faqs: [
      { q: "What types of commercial roofs do you repair?", a: "We service EPDM, TPO, flat roofs, and most other commercial roofing systems." },
      { q: "Do you offer maintenance contracts?", a: "Yes, we offer preventative maintenance programs including regular inspections, waterproofing, and gutter cleaning." },
      { q: "Can you handle emergency repairs?", a: "Yes, we provide emergency commercial roof repair services to protect your business and assets." },
    ],
    related: [
      { name: "Commercial Replacements", href: "/services/commercial-roof-replacements" },
      { name: "Storm Damage", href: "/services/storm-damage-restoration" },
    ],
  },
  "commercial-roof-replacements": {
    title: "Commercial Roof Replacements",
    metaDescription: "Commercial roof replacement in Connecticut. EPDM and TPO re-roofing specialists. Full commercial replacement with minimal business disruption.",
    headline: "Commercial Roof Replacements",
    intro: [
      "When your commercial roof has reached the end of its life, our team delivers full replacement solutions with industrial-grade materials and expert installation.",
      "We work efficiently to minimize disruption to your business while ensuring a roof that will protect your investment for decades to come.",
    ],
    included: [
      "EPDM re-roofing",
      "TPO re-roofing",
      "Full commercial roof replacement",
      "Complete tear-off and disposal",
      "New insulation and membrane installation",
      "Final inspection and warranty documentation",
    ],
    whyChoose: [
      { title: "Industrial-Grade Materials", text: "We use only the highest quality commercial roofing materials for maximum durability." },
      { title: "Experienced Crew", text: "Our team has 20+ years of commercial roofing experience on projects of all sizes." },
      { title: "On-Time Completion", text: "We commit to timelines and budgets — your business operations matter to us." },
    ],
    faqs: [
      { q: "How long does a commercial roof replacement take?", a: "Timeline depends on size and scope, but we work efficiently and communicate timelines clearly upfront." },
      { q: "What warranty do you offer?", a: "Commercial replacements come with both manufacturer material warranties and our workmanship guarantee." },
      { q: "Do you handle permits?", a: "Yes, we handle all permitting and inspections as part of the project." },
    ],
    related: [
      { name: "Commercial Repairs", href: "/services/commercial-roof-repairs" },
      { name: "New Construction", href: "/services/new-construction-roofing" },
    ],
  },
  "new-construction-roofing": {
    title: "New Construction Roofing",
    metaDescription: "New construction roofing services in CT. Complete design-through-installation for new builds. Premium materials and expert installation.",
    headline: "New Construction Roofing",
    intro: [
      "Building a new home or commercial property? We provide complete roofing solutions from design through installation, ensuring your new build starts with the best protection possible.",
      "Our team works closely with builders, architects, and homeowners to select the right materials and execute a flawless installation.",
    ],
    included: [
      "New build roofing installation",
      "Material selection consultation",
      "Complete design-through-install service",
      "Coordination with builders and architects",
      "All roofing system types available",
      "Warranty documentation and final inspection",
    ],
    whyChoose: [
      { title: "Builder Partnerships", text: "We work seamlessly with your construction team for smooth, on-schedule installation." },
      { title: "Material Expertise", text: "Expert guidance on the best roofing system for your new build's design and budget." },
      { title: "Done Right the First Time", text: "20+ years of experience means your new roof is installed perfectly from day one." },
    ],
    faqs: [
      { q: "When should roofing be scheduled in the build process?", a: "We coordinate with your builder to install at the optimal time in the construction sequence." },
      { q: "What roofing options are available for new builds?", a: "We offer all roofing types including asphalt shingles, flat roofing systems, and specialty materials." },
      { q: "Do you work with custom home builders?", a: "Yes, we work with builders of all sizes from custom homes to development projects." },
    ],
    related: [
      { name: "Roof Replacements", href: "/services/residential-roof-replacements" },
      { name: "Commercial Replacements", href: "/services/commercial-roof-replacements" },
    ],
  },
  "storm-damage-restoration": {
    title: "Storm Damage Restoration",
    metaDescription: "Emergency storm damage restoration in CT. Insurance claim coordination, emergency response, and full restoration after hail, wind, and ice damage.",
    headline: "Storm Damage Restoration",
    intro: [
      "When severe weather strikes, you need a team that responds fast and handles everything — from emergency tarping to insurance claims to full restoration.",
      "We've helped hundreds of Connecticut homeowners and business owners recover from storm damage with minimal stress and maximum results.",
    ],
    included: [
      "Emergency response and tarping",
      "Complete damage assessment",
      "Insurance claim coordination",
      "Direct communication with your carrier",
      "Full restoration after hail, wind, and ice damage",
      "Temporary weatherproofing while claims process",
    ],
    whyChoose: [
      { title: "Emergency Response", text: "We respond quickly — often same day — to secure your property and prevent further damage." },
      { title: "Insurance Experts", text: "We communicate directly with your insurance company and handle the paperwork for you." },
      { title: "Full Restoration", text: "From emergency tarping to complete roof replacement, we handle every step." },
    ],
    faqs: [
      { q: "What should I do immediately after storm damage?", a: "Call us right away. We can provide emergency tarping to prevent further damage and begin the assessment process." },
      { q: "Will you work with my insurance company?", a: "Yes! We communicate directly with your insurance carrier to get your claim settled quickly and fairly." },
      { q: "How long does storm damage restoration take?", a: "Timeline depends on the damage extent and insurance process, but we start emergency work immediately." },
    ],
    related: [
      { name: "Roof Repairs", href: "/services/residential-roof-repairs" },
      { name: "Insurance Claims", href: "/insurance-claims" },
      { name: "Roof Replacements", href: "/services/residential-roof-replacements" },
    ],
  },
  siding: {
    title: "Siding Installation & Repair",
    metaDescription: "Professional siding installation and replacement in CT. Vinyl and wood siding options. Free estimates available.",
    headline: "Siding",
    intro: [
      "Quality siding protects your home from the elements while enhancing its curb appeal. We offer both vinyl and wood siding options to match your style and budget.",
      "Our installation team ensures every panel is perfectly placed for maximum protection and beauty.",
    ],
    included: [
      "Vinyl siding installation and replacement",
      "Natural wood siding options",
      "Complete removal of old siding",
      "Insulation and weather barrier installation",
      "Trim and accent work",
      "Final inspection and cleanup",
    ],
    whyChoose: [
      { title: "Multiple Options", text: "Choose from vinyl or wood siding in a variety of colors and styles." },
      { title: "Expert Installation", text: "Proper installation means your siding will last for decades and perform flawlessly." },
      { title: "Complete Service", text: "We handle everything from tear-off to final trim work." },
    ],
    faqs: [
      { q: "What's the difference between vinyl and wood siding?", a: "Vinyl is low-maintenance and affordable. Wood offers a classic natural look but requires more upkeep." },
      { q: "How long does siding installation take?", a: "Most homes can be completed in 1-2 weeks depending on size and complexity." },
      { q: "Do you remove the old siding first?", a: "Yes, we perform a complete tear-off so we can inspect the structure and install proper weather barriers." },
    ],
    related: [
      { name: "Exterior Paint", href: "/services/exterior-paint" },
      { name: "Windows", href: "/services/windows" },
      { name: "Gutters", href: "/services/gutters" },
    ],
  },
  gutters: {
    title: "Gutter Services",
    metaDescription: "Professional gutter replacement and repair in CT. Leaf guard installation, gutter sealing, and full replacement. Free estimates.",
    headline: "Gutters",
    intro: [
      "Properly functioning gutters are essential to protecting your roof, walls, and foundation from water damage. We provide complete gutter services from repair to full replacement.",
      "Don't wait until water damage occurs — regular gutter maintenance and timely replacement can save you thousands.",
    ],
    included: [
      "Full gutter replacement",
      "Leaf guard installation",
      "Gutter sealing and repair",
      "Downspout installation and routing",
      "Gutter cleaning services",
      "Free inspection and estimate",
    ],
    whyChoose: [
      { title: "Complete Service", text: "From cleaning to full replacement, we handle all your gutter needs." },
      { title: "Leaf Guards", text: "Keep your gutters clear year-round with professional leaf guard installation." },
      { title: "Prevent Damage", text: "Proper gutters protect your roof, walls, foundation, and landscaping." },
    ],
    faqs: [
      { q: "How often should gutters be replaced?", a: "Gutters typically last 20-30 years. If you see sagging, leaking, or pulling away from the house, it's time." },
      { q: "Are leaf guards worth it?", a: "Absolutely. Leaf guards dramatically reduce maintenance and prevent clogs that can cause water damage." },
      { q: "Do you offer gutter cleaning?", a: "Yes, we offer both one-time cleaning and regular maintenance programs." },
    ],
    related: [
      { name: "Roof Repairs", href: "/services/residential-roof-repairs" },
      { name: "Siding", href: "/services/siding" },
    ],
  },
  windows: {
    title: "Window Installation",
    metaDescription: "Professional window installation and replacement in CT. Energy-efficient options. Free estimates available.",
    headline: "Windows",
    intro: [
      "New windows can transform your home's appearance while dramatically improving energy efficiency. We offer professional window installation and replacement with a variety of options.",
      "Our team ensures every window is properly installed and sealed for maximum performance and longevity.",
    ],
    included: [
      "Window installation",
      "Window replacement",
      "Energy-efficient window options",
      "Proper sealing and insulation",
      "Trim and finish work",
      "Disposal of old windows",
    ],
    whyChoose: [
      { title: "Energy Savings", text: "Modern energy-efficient windows can significantly reduce your heating and cooling costs." },
      { title: "Expert Installation", text: "Proper installation is crucial for window performance — our team gets it right." },
      { title: "Variety of Options", text: "We offer multiple styles, materials, and brands to match your home and budget." },
    ],
    faqs: [
      { q: "How much can new windows save on energy bills?", a: "Energy-efficient windows can reduce heating and cooling costs by 10-25% depending on your current windows." },
      { q: "How long does window replacement take?", a: "Most windows can be replaced in under an hour each. A full-home project typically takes 1-3 days." },
      { q: "Do you install all window types?", a: "Yes, we install double-hung, casement, sliding, bay, picture, and specialty windows." },
    ],
    related: [
      { name: "Siding", href: "/services/siding" },
      { name: "Exterior Paint", href: "/services/exterior-paint" },
    ],
  },
  "exterior-paint": {
    title: "Exterior Painting",
    metaDescription: "Professional exterior painting services in CT. Surface preparation, premium paints, and expert application. Free estimates.",
    headline: "Exterior Paint",
    intro: [
      "A fresh coat of paint is one of the most cost-effective ways to protect and beautify your home. Our professional exterior painting services deliver lasting results.",
      "We take the time to properly prepare every surface before painting, ensuring your finish looks great and lasts for years.",
    ],
    included: [
      "Professional exterior painting",
      "Complete surface preparation",
      "Power washing",
      "Scraping and sanding",
      "Primer application",
      "Premium paint products",
    ],
    whyChoose: [
      { title: "Proper Preparation", text: "We don't cut corners — thorough prep work is the key to a lasting paint job." },
      { title: "Premium Products", text: "We use high-quality paints designed to withstand New England's harsh weather." },
      { title: "Clean Results", text: "Crisp lines, even coverage, and a meticulous cleanup when we're done." },
    ],
    faqs: [
      { q: "How often should a house be painted?", a: "Most exterior paint jobs last 5-10 years in New England. We can assess your current condition." },
      { q: "Do you offer color consultation?", a: "We can help you select colors that complement your home's style and neighborhood." },
      { q: "What weather conditions are needed for painting?", a: "We schedule painting during optimal conditions — dry weather above 50°F for best results." },
    ],
    related: [
      { name: "Siding", href: "/services/siding" },
      { name: "Windows", href: "/services/windows" },
    ],
  },
  chimneys: {
    title: "Chimney Services",
    metaDescription: "Professional chimney repair and service in CT. Chimney flashing, cap installation, and masonry repair. Free inspections.",
    headline: "Chimneys",
    intro: [
      "Your chimney takes a beating from New England weather. Cracked mortar, damaged flashing, and missing caps can lead to leaks and structural issues.",
      "Our team provides complete chimney services from minor repairs to full restoration, keeping your chimney safe and watertight.",
    ],
    included: [
      "Chimney repair and restoration",
      "Flashing repair and replacement",
      "Chimney cap installation",
      "Mortar and masonry repair",
      "Waterproofing",
      "Chimney inspection",
    ],
    whyChoose: [
      { title: "Prevent Leaks", text: "Chimney flashing is the #1 source of roof leaks. We make sure it's sealed properly." },
      { title: "Full Service", text: "From caps to masonry to waterproofing, we handle every aspect of chimney care." },
      { title: "Experienced Team", text: "20+ years of experience working with New England chimneys in all conditions." },
    ],
    faqs: [
      { q: "How do I know if my chimney needs repair?", a: "Look for cracked mortar, missing cap, water stains on ceilings near the chimney, or damaged flashing." },
      { q: "Can chimney problems cause roof leaks?", a: "Yes — chimney flashing failure is one of the most common causes of roof leaks." },
      { q: "Do you do chimney cleaning?", a: "We focus on structural repair, flashing, and weatherproofing. We can recommend chimney sweep partners." },
    ],
    related: [
      { name: "Roof Repairs", href: "/services/residential-roof-repairs" },
      { name: "Exterior Paint", href: "/services/exterior-paint" },
    ],
  },
  "interior-remodeling": {
    title: "Interior Remodeling",
    metaDescription: "Full interior remodeling services in CT. Kitchen and bathroom renovation, full interior renovation. Free consultations.",
    headline: "Interior Remodeling",
    intro: [
      "Beyond our exterior expertise, we offer complete interior remodeling services to transform your living spaces.",
      "From kitchen and bathroom updates to full interior renovations, our team brings the same commitment to quality and craftsmanship that defines all our work.",
    ],
    included: [
      "Kitchen remodeling",
      "Bathroom remodeling",
      "Full interior renovation",
      "Flooring installation",
      "Drywall and painting",
      "Finish carpentry",
    ],
    whyChoose: [
      { title: "One Contractor", text: "Handle your roof, exterior, AND interior with one trusted team." },
      { title: "Quality Craftsmanship", text: "The same attention to detail we bring to roofing, we bring to your interior." },
      { title: "Full Project Management", text: "We coordinate every aspect of your remodel from start to finish." },
    ],
    faqs: [
      { q: "Do you handle all aspects of interior remodeling?", a: "Yes, we manage complete interior renovations including electrical and plumbing coordination." },
      { q: "Can I live in my home during a remodel?", a: "In most cases, yes. We work to minimize disruption and keep your home livable throughout the project." },
      { q: "Do you offer design help?", a: "We can help with material selection and layout planning, and work with your designer if you have one." },
    ],
    related: [
      { name: "Windows", href: "/services/windows" },
      { name: "Exterior Paint", href: "/services/exterior-paint" },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

const BASE_URL = "https://www.newenglandroofingct.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services[slug];
  if (!service) return {};
  return {
    title: service.title,
    description: service.metaDescription,
    alternates: {
      canonical: `${BASE_URL}/services/${slug}`,
    },
    openGraph: {
      title: `${service.title} | New England Roofing & Home Repair`,
      description: service.metaDescription,
      url: `${BASE_URL}/services/${slug}`,
      siteName: "New England Roofing & Home Repair",
      locale: "en_US",
      type: "website",
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services[slug];

  if (!service) {
    notFound();
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    provider: {
      "@type": "RoofingContractor",
      "@id": `${BASE_URL}/#business`,
      name: "New England Roofing & Home Repair LLC",
    },
    areaServed: {
      "@type": "State",
      name: "Connecticut",
    },
    url: `${BASE_URL}/services/${slug}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
      { "@type": "ListItem", position: 3, name: service.title, item: `${BASE_URL}/services/${slug}` },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="py-20 sm:py-28 bg-white relative">
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <nav className="flex items-center gap-2 font-ui text-sm text-gray-300 mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
            <span>/</span>
            <span className="text-black">{service.title}</span>
          </nav>
          <ScrollReveal>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-black leading-tight">
              {service.headline}
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-ui text-lg font-bold px-8 py-4 rounded-lg transition-all hover:-translate-y-1 shadow-orange"
              >
                Get Free Inspection
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 sm:py-24 bg-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
              Overview
            </span>
            <div className="space-y-4 font-body text-gray-500 text-lg leading-relaxed">
              {service.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
              What&apos;s Included
            </span>
            <p className="font-display text-2xl sm:text-3xl font-bold text-black mb-8">
              Scope of Service
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {service.included.map((item, i) => (
              <ScrollReveal key={item} delay={i * 60}>
                <div className="flex items-start gap-3 bg-gray-100/60 rounded-xl p-4 border border-gray-100">
                  <svg className="w-5 h-5 mt-0.5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-body text-sm text-gray-700">{item}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-gray-100 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
              Why Choose Us
            </span>
            <p className="font-display text-2xl sm:text-3xl font-bold text-black mb-10">
              The New England Difference
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.whyChoose.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 100}>
                <div className="bg-white rounded-2xl p-7 shadow-card hover:shadow-lifted transition-all h-full border-l-4 border-l-primary">
                  <h3 className="font-ui text-base font-bold text-black mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-gray-500 leading-relaxed">{item.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
              FAQ
            </span>
            <p className="font-display text-2xl sm:text-3xl font-bold text-black mb-10">
              Common Questions
            </p>
          </ScrollReveal>
          <div className="space-y-4">
            {service.faqs.map((faq, i) => (
              <ScrollReveal key={faq.q} delay={i * 100}>
                <div className="bg-gray-100/60 border border-gray-100 rounded-2xl p-6">
                  <h3 className="font-ui text-base font-bold text-black mb-2">{faq.q}</h3>
                  <p className="font-body text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              Related Services
            </span>
          </ScrollReveal>
          <div className="flex flex-wrap gap-3">
            {service.related.map((rel, i) => (
              <ScrollReveal key={rel.href} delay={i * 80}>
                <Link
                  href={rel.href}
                  className="bg-white rounded-full px-5 py-2.5 font-ui text-sm text-gray-700 hover:text-primary hover:shadow-card transition-all inline-block border border-gray-200"
                >
                  {rel.name} &rarr;
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + Form */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-black mb-2">
                Ready to Get Started?
              </h2>
              <p className="font-body text-gray-500">
                Schedule your free inspection today.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
