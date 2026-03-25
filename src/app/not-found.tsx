import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you're looking for doesn't exist. Browse our roofing services or contact New England Roofing & Home Repair at 203-795-3947.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="py-32 sm:py-40 bg-dark">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-display text-8xl font-bold text-primary mb-4">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
          Page Not Found
        </h1>
        <p className="font-body text-lg text-gray-300 mb-10 max-w-lg mx-auto">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved or
          no longer exists.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white font-ui text-base font-semibold px-8 py-4 rounded-md transition-all hover:-translate-y-0.5"
          >
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center border border-gray-700 hover:border-primary text-white font-ui text-base font-semibold px-8 py-4 rounded-md transition-all hover:-translate-y-0.5"
          >
            View Services
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center border border-gray-700 hover:border-primary text-white font-ui text-base font-semibold px-8 py-4 rounded-md transition-all hover:-translate-y-0.5"
          >
            Contact Us
          </Link>
        </div>
        <p className="mt-10 font-ui text-sm text-gray-500">
          Or call us directly:{" "}
          <a href="tel:2037953947" className="text-primary hover:text-primary-hover transition-colors font-semibold">
            203-795-3947
          </a>
        </p>
      </div>
    </section>
  );
}
