import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "New England Roofing & Home Repair | Expert Roofing Solutions CT",
  description:
    "Connecticut's trusted roofing company with 20+ years experience. Residential & commercial roof repair, replacement, storm damage restoration. A+ BBB rated. Free inspections in Orange, New Haven, Milford & Bridgeport CT.",
  alternates: {
    canonical: "https://www.newenglandroofingct.com",
  },
  openGraph: {
    title: "New England Roofing & Home Repair | Expert Roofing Solutions CT",
    description:
      "Connecticut's trusted roofing company with 20+ years experience. A+ BBB rated. Free inspections available.",
    url: "https://www.newenglandroofingct.com",
    siteName: "New England Roofing & Home Repair",
    locale: "en_US",
    type: "website",
  },
};

const reviews = [
  {
    name: "Kate Daymon",
    text: "New England Roofing and Siding has been fantastic to work with. What started with water leaking into my bedroom via the chimney — the team was out that day. I was blown away by the drone usage to inspect my entire roof, chimney, siding and other areas. They are highly efficient, thorough and fair. You can sense you are working with honest, reliable humans who perform quality work.",
  },
  {
    name: "MaryKate Ruff",
    text: "Whole heartedly recommend this company. Good communication, reliable, and extremely honest. Can tell they really care about making the customer happy. Will use them for future projects!",
  },
  {
    name: "Geoff Millenson",
    text: "Dan and JC and the team of New England Roofing and Home Repair did an amazing job! They worked non-stop! And they were great with communication and very professional! Would HIGHLY recommend them for any roofing job!",
  },
  {
    name: "Bob Shannon",
    text: "New England Roofing was by far the best. I got a very reasonable quote... The installer was skilled, on-time, polite and very professional. The office staff followed up at every step.",
  },
  {
    name: "Gary Isaac",
    text: "They were able to come out after hours to secure the property. After contacting my insurance company they communicated directly with my carrier to get the claim settled.",
  },
  {
    name: "Dave LaRonde",
    text: "Next day JC was on site... I went ahead with full roof replacement and the team banged it out in two days, not a nail misplaced. The team cleaned all material before leaving each day.",
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* ===== 1. HERO ===== */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <Image
          src="/NE-roofing-hero.avif"
          alt="New England Roofing & Home Repair — residential roof replacement on a Connecticut home in Orange CT"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/65" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left — Content */}
            <div>
              {/* Rating badge */}
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 animate-fade-up">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white font-ui text-xs font-bold">
                  4.9
                </span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="font-ui text-sm text-white/70">Trusted by CT Homeowners</span>
              </div>

              {/* Headline */}
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-extrabold leading-[1.08] tracking-tight text-white animate-fade-up animation-delay-100">
                A Roof You Can Trust.<br />
                <span className="text-primary">People</span> You Can<br className="hidden sm:inline" /> Count On.
              </h1>

              {/* Subtitle */}
              <p className="mt-8 font-body text-lg sm:text-xl text-white/80 max-w-xl leading-relaxed animate-fade-up animation-delay-200">
                New England Roofing has been protecting Connecticut homes for over <span className="text-white font-semibold">20 years</span>. Family-owned. <strong className="text-white">GAF Certified</strong>. Workmanship warranty.
              </p>

              {/* CTA Buttons */}
              <div className="mt-10 flex flex-col sm:flex-row items-start gap-4 animate-fade-up animation-delay-300">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary-hover text-white font-ui text-lg font-bold px-9 py-5 rounded-xl transition-all hover:-translate-y-1 animate-orange-pulse shadow-orange"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Schedule My Inspection
                </Link>
                <a
                  href="tel:2037953947"
                  className="inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-ui text-lg font-semibold px-9 py-5 rounded-xl transition-all hover:-translate-y-1 hover:bg-white/15"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Now
                </a>
              </div>
            </div>

            {/* Right — Quick Contact Form */}
            <div className="flex justify-center lg:justify-end animate-fade-up animation-delay-200">
              <div className="w-full sm:w-[380px] bg-dark/85 backdrop-blur-xl rounded-2xl border border-white/10 shadow-lifted pb-4">
                {/* Card header */}
                <div className="text-center pt-8 pb-4 px-6">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary text-white mb-4">
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <h3 className="font-ui text-xl font-bold text-white">Get a Quick Quote</h3>
                  <p className="font-ui text-sm text-white/50 mt-1">No obligation. No pressure. Just honest answers.</p>
                </div>
                {/* GHL form */}
                <div className="px-2">
                  <iframe
                    src="https://api.leadconnectorhq.com/widget/form/McNO7d0oqV31Ha1tkKTY"
                    style={{ width: "100%", height: "520px", border: "none", borderRadius: "0 0 12px 12px" }}
                    id="inline-McNO7d0oqV31Ha1tkKTY"
                    data-layout="{&quot;id&quot;:&quot;INLINE&quot;}"
                    data-trigger-type="alwaysShow"
                    data-activation-type="alwaysActivated"
                    data-deactivation-type="neverDeactivate"
                    data-form-name="Quick Contact Quote Form"
                    data-height="520"
                    data-layout-iframe-id="inline-McNO7d0oqV31Ha1tkKTY"
                    data-form-id="McNO7d0oqV31Ha1tkKTY"
                    title="Quick Contact Quote Form"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust strip at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10">
          <div className="bg-black/40 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 font-ui text-sm">
                {[
                  { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "GAF Certified" },
                  { icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z", label: "BBB Accredited" },
                  { icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z", label: "Workmanship Warranty" },
                  { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", label: "20+ Years" },
                ].map((badge) => (
                  <div key={badge.label} className="flex items-center gap-2.5">
                    <svg className="w-5 h-5 text-primary/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={badge.icon} />
                    </svg>
                    <span className="text-white/70">{badge.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SCROLLING TESTIMONIAL MARQUEE ===== */}
      <div className="bg-black py-4 overflow-hidden">
        <div className="marquee-track flex gap-12 whitespace-nowrap">
          {[...Array(2)].map((_, setIndex) => (
            <div key={setIndex} className="flex gap-12 shrink-0 marquee-content">
              {reviews.map((review) => (
                <div key={`${setIndex}-${review.name}`} className="flex items-center gap-3 shrink-0">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="font-ui text-sm text-white/60">&ldquo;{review.text}&rdquo;</span>
                  <span className="font-ui text-xs font-semibold text-primary">&mdash; {review.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ===== 2. THE PROBLEM ===== */}
      <section className="py-24 sm:py-32 bg-white relative">
        <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-[100px] -translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
                Common Problems
              </span>
              <p className="font-display text-3xl sm:text-4xl font-bold text-black">
                Your Home Deserves Better
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: "Storm Damage",
                text: "Hail, wind, and ice can wreck your roof overnight — and the damage isn't always visible from the ground.",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Leaks & Water Damage",
                text: "A small leak today becomes $20,000 in damage tomorrow. Every day you wait costs more.",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Aging Roof",
                text: "If your roof is 25+ years old, it's living on borrowed time. New England weather doesn't wait.",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                ),
                title: "Insurance Nightmares",
                text: "Filing claims, chasing adjusters, decoding denials — you shouldn't need a law degree to fix your roof.",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 100}>
              <div
                className="bg-white rounded-2xl p-7 shadow-card hover:shadow-lifted hover:-translate-y-1 transition-all duration-300 border-l-4 border-l-primary"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary mb-5">
                  {item.icon}
                </div>
                <h3 className="font-ui text-base font-bold text-black mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-gray-500 leading-relaxed">
                  {item.text}
                </p>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3. THE GUIDE ===== */}
      <section className="py-24 sm:py-32 bg-gradient-to-br from-gray-100 via-white to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
            <div>
              <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
                About Us
              </span>
              <p className="font-display text-3xl sm:text-4xl font-bold text-black mb-6">
                We&apos;ve Been Where You Are.
              </p>
              <div className="space-y-4 font-body text-gray-500 leading-relaxed">
                <p>
                  Our founders started this company after their own roofing nightmare &mdash; a &ldquo;new&rdquo; roof that leaked, $20,000+ in water damage, and two dishonest contractors.
                </p>
                <p>
                  That experience became our mission: <strong className="text-black">honest pricing, proper workmanship, and real accountability.</strong> Every crew member brings 20+ years of hands-on experience. We don&apos;t cut corners — because we know what it feels like when someone does.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-5 text-center shadow-card">
                  <p className="font-display text-3xl font-bold text-primary">20+</p>
                  <p className="font-ui text-xs text-gray-500 uppercase tracking-wider mt-1">Years</p>
                </div>
                <div className="bg-white rounded-xl p-5 text-center shadow-card">
                  <p className="font-display text-3xl font-bold text-success">A+</p>
                  <p className="font-ui text-xs text-gray-500 uppercase tracking-wider mt-1">BBB</p>
                </div>
                <div className="bg-white rounded-xl p-5 text-center shadow-card">
                  <p className="font-display text-3xl font-bold text-primary">84</p>
                  <p className="font-ui text-xs text-gray-500 uppercase tracking-wider mt-1">Reviews</p>
                </div>
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-8 font-ui text-primary font-semibold hover:text-primary-hover transition-colors"
              >
                Read Our Full Story
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={200}>
            <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-lifted">
              <blockquote className="font-display italic text-xl sm:text-2xl text-gray-700 leading-relaxed border-l-4 border-primary pl-6">
                &ldquo;We started this company because we wished a company like it existed when we needed one.&rdquo;
              </blockquote>
              <p className="mt-6 font-ui text-sm text-gray-500 font-semibold">
                &mdash; Founders, New England Roofing
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {["GAF Certified", "Atlas PRO Select", "HomeAdvisor Approved", "Licensed & Insured"].map((badge) => (
                  <span key={badge} className="inline-flex items-center gap-1.5 bg-primary/8 rounded-full px-3 py-1.5 font-ui text-xs font-semibold text-gray-700">
                    <span className="text-primary text-sm">&#10003;</span> {badge}
                  </span>
                ))}
              </div>
            </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== 4. THE PLAN ===== */}
      <section className="py-24 sm:py-32 bg-white relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
                How It Works
              </span>
              <p className="font-display text-3xl sm:text-4xl font-bold text-black">
                Three Simple Steps
              </p>
              <p className="mt-4 font-body text-gray-500 max-w-xl mx-auto">
                No pressure, no runaround. Here&apos;s exactly how we work:
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Free Inspection",
                description: "We come to you, inspect your roof thoroughly, and give you an honest assessment — no charge, no obligation. We'll document everything with photos.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                ),
              },
              {
                step: "2",
                title: "Clear Pricing & Options",
                description: "You'll get a detailed quote with clear pricing — no hidden fees. We'll walk you through your options including materials, timeline, and financing if needed.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                ),
              },
              {
                step: "3",
                title: "Expert Installation",
                description: "Our 20+ year crew handles everything — permits, materials, installation, and cleanup. We leave your property spotless and your roof built to last.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                ),
              },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 150}>
              <div
                className="relative bg-gradient-to-b from-primary/5 to-white rounded-2xl p-8 text-center hover:shadow-lifted hover:-translate-y-1 transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white font-display text-xl font-bold shadow-orange">
                    {item.step}
                  </span>
                  <div className="text-primary">
                    {item.icon}
                  </div>
                </div>
                <h3 className="font-heading text-xl font-bold text-black mb-3 uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 5. CTA — Why Act Now ===== */}
      <section className="py-20 sm:py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-hover to-primary-light opacity-100" />
        <ScrollReveal>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-5xl font-black text-white mb-6">
            Don&apos;t Wait for the Next Storm
          </h2>
          <p className="font-body text-white/90 text-lg max-w-2xl mx-auto mb-4">
            Every day you delay, minor damage compounds into major expense. The best time to fix your roof is <strong>before</strong> it becomes an emergency.
          </p>

          <div className="flex flex-wrap justify-center gap-6 my-10">
            {[
              { label: "Flexible Financing Available", icon: "$" },
              { label: "Free Inspections, No Obligation", icon: "0" },
              { label: "Storm Season Is Coming", icon: "!" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 bg-black/20 backdrop-blur-sm rounded-full px-5 py-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-primary font-ui text-sm font-bold">
                  {item.icon}
                </span>
                <span className="font-ui text-sm font-semibold text-white">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-black hover:bg-dark text-white font-ui text-lg font-bold px-10 py-5 rounded-lg transition-all hover:-translate-y-1 shadow-lifted"
            >
              Schedule Free Inspection
            </Link>
            <a
              href="tel:2037953947"
              className="inline-flex items-center justify-center bg-white text-primary font-ui text-lg font-bold px-10 py-5 rounded-lg transition-all hover:-translate-y-1 shadow-lifted"
            >
              Call Now: 203-795-3947
            </a>
          </div>
        </div>
        </ScrollReveal>
      </section>

      {/* ===== 6. PROTECTION ===== */}
      <section className="py-24 sm:py-32 bg-gradient-to-b from-white to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="inline-block bg-success/10 text-success font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
                Your Protection
              </span>
              <p className="font-display text-3xl sm:text-4xl font-bold text-black">
                Zero Risk. Total Peace of Mind.
              </p>
              <p className="mt-4 font-body text-gray-500 max-w-2xl mx-auto">
                We stand behind every job because we know what it&apos;s like to be burned by a contractor who doesn&apos;t. Here&apos;s how we protect you:
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Workmanship Warranty",
                description: "Every installation is backed by our comprehensive workmanship guarantee. If something's not right, we fix it — period.",
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
              },
              {
                title: "Manufacturer Warranties",
                description: "As an Atlas PRO Select contractor, we offer enhanced manufacturer warranties on all materials we install.",
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                ),
              },
              {
                title: "100% Satisfaction Guarantee",
                description: "We don't consider a job done until you're completely happy with the results. Your satisfaction is our reputation.",
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                title: "Fully Licensed & Insured",
                description: "A+ BBB accredited, GAF certified, Atlas PRO Select. We carry full liability and workers' comp insurance.",
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                ),
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 100}>
              <div className="bg-white rounded-2xl p-7 shadow-card hover:shadow-lifted transition-all text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-success/10 text-success mb-5">
                  {item.icon}
                </div>
                <h3 className="font-ui text-base font-bold text-black mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 7. TESTIMONIALS ===== */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
              Real Reviews
            </span>
            <p className="font-display text-3xl sm:text-4xl font-bold text-black mb-4">
              Homeowners Who Took Action
            </p>
            <div className="flex items-center justify-center gap-3 mt-4">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="font-ui text-sm text-gray-500">
                <span className="text-black font-semibold">84 Reviews</span> &middot; Excellent on Google
              </span>
            </div>
          </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <ScrollReveal key={review.name} delay={i * 100}>
              <div className="bg-gray-100/60 rounded-2xl p-7 hover:shadow-card transition-all border border-gray-100">
                <StarRating />
                <p className="mt-4 font-body text-sm text-gray-600 leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center font-ui text-sm font-bold text-primary">
                    {review.name[0]}
                  </div>
                  <div>
                    <p className="font-ui text-sm font-semibold text-black">{review.name}</p>
                    <p className="font-ui text-xs text-gray-300">Google Review</p>
                  </div>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 8. INSURANCE CLAIMS ===== */}
      <section className="py-20 sm:py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
          <div className="bg-gradient-to-r from-black to-gray-900 rounded-2xl p-10 sm:p-14 flex flex-col lg:flex-row items-center gap-10">
            <div className="flex-1">
              <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-primary mb-3">
                Insurance Claims
              </h2>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
                Storm Damage? We Handle the Paperwork.
              </p>
              <p className="font-body text-gray-300 leading-relaxed max-w-xl">
                We communicate directly with your insurance carrier, navigate the claims process for you, and coordinate full restoration. No hassle, no stress.
              </p>
            </div>
            <Link
              href="/insurance-claims"
              className="flex-shrink-0 bg-primary hover:bg-primary-hover text-white font-ui text-base font-semibold px-8 py-4 rounded-md transition-all hover:-translate-y-0.5"
            >
              Learn About Claims
            </Link>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== 9. FINAL CTA ===== */}
      <section id="contact" className="py-24 sm:py-32 bg-white relative">
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <ScrollReveal direction="left">
            <div>
              <span className="inline-block bg-primary/10 text-primary font-ui text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
                Get Started
              </span>
              <p className="font-display text-3xl sm:text-4xl font-bold text-black mb-6">
                Schedule Your Free Roof Inspection
              </p>
              <p className="font-body text-gray-500 leading-relaxed mb-8">
                No cost, no pressure, no obligation. We&apos;ll inspect your roof, give you an honest assessment, and walk you through your options. You decide what&apos;s right for your home and budget.
              </p>
              <div className="space-y-4 font-ui text-sm">
                <div className="flex items-center gap-3 text-black">
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:2037953947" className="hover:text-primary transition-colors font-semibold">
                    203-795-3947
                  </a>
                </div>
                <div className="flex items-center gap-3 text-black">
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:info@newenglandroofingct.com" className="hover:text-primary transition-colors">
                    info@newenglandroofingct.com
                  </a>
                </div>
                <div className="flex items-center gap-3 text-gray-500">
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>284 Racebrook Road, Orange, CT 06477</span>
                </div>
              </div>
            </div>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={200}>
            <div>
              <ContactForm />
            </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
