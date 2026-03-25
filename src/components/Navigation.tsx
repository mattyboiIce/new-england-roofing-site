"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const services = [
  {
    category: "Residential Roofing",
    items: [
      { name: "Roof Repairs", href: "/services/residential-roof-repairs" },
      { name: "Roof Replacements", href: "/services/residential-roof-replacements" },
    ],
  },
  {
    category: "Commercial Roofing",
    items: [
      { name: "Roof Repairs", href: "/services/commercial-roof-repairs" },
      { name: "Roof Replacements", href: "/services/commercial-roof-replacements" },
    ],
  },
  {
    category: "Specialty",
    items: [
      { name: "New Construction", href: "/services/new-construction-roofing" },
      { name: "Storm Damage", href: "/services/storm-damage-restoration" },
    ],
  },
  {
    category: "Exterior",
    items: [
      { name: "Siding", href: "/services/siding" },
      { name: "Gutters", href: "/services/gutters" },
      { name: "Windows", href: "/services/windows" },
      { name: "Exterior Paint", href: "/services/exterior-paint" },
      { name: "Chimneys", href: "/services/chimneys" },
    ],
  },
  {
    category: "Interior",
    items: [
      { name: "Interior Remodeling", href: "/services/interior-remodeling" },
    ],
  },
  {
    category: "Areas",
    items: [
      { name: "Service Areas", href: "/services/service-areas" },
    ],
  },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Insurance Claims", href: "/insurance-claims" },
  { name: "Gallery", href: "/gallery" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-card" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/NE-roofing-logo.avif"
              alt="New England Roofing & Home Repair"
              width={180}
              height={50}
              className="h-12 w-auto"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                  onFocus={() => setServicesOpen(true)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setServicesOpen(false);
                    }
                  }}
                >
                  <Link
                    href={link.href}
                    className="px-4 py-2 font-ui text-sm font-medium text-gray-700 hover:text-primary transition-colors"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                  >
                    Services
                    <svg
                      className={`inline-block ml-1 w-3 h-3 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </Link>

                  {servicesOpen && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2" role="menu">
                      <div className="bg-white border border-gray-200 rounded-lg shadow-lifted p-6 grid grid-cols-3 gap-6 min-w-[540px]">
                        {services.map((group) => (
                          <div key={group.category}>
                            <p className="font-heading text-xs font-bold uppercase tracking-wider text-primary mb-2">
                              {group.category}
                            </p>
                            <ul className="space-y-1">
                              {group.items.map((item) => (
                                <li key={item.href}>
                                  <Link
                                    href={item.href}
                                    className="block text-sm font-ui text-gray-500 hover:text-primary transition-colors py-1"
                                  >
                                    {item.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 font-ui text-sm font-medium text-gray-700 hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              )
            )}
          </div>

          {/* Phone + CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:2037953947"
              className="inline-flex items-center gap-2 font-ui text-sm font-semibold text-black hover:text-primary transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              203-795-3947
            </a>
            <Link
              href="/contact"
              className="bg-primary hover:bg-primary-hover text-white font-ui text-sm font-semibold px-5 py-2.5 rounded-md transition-all hover:-translate-y-0.5 animate-orange-pulse"
            >
              Free Inspection
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-black p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-24 bg-white z-40 overflow-y-auto">
          <div className="px-6 py-8 space-y-2">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div key={link.name}>
                  <button
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="w-full flex items-center justify-between py-3 font-ui text-lg font-medium text-black"
                    aria-expanded={mobileServicesOpen}
                    aria-haspopup="true"
                    aria-label="Toggle services menu"
                  >
                    Services
                    <svg
                      className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {mobileServicesOpen && (
                    <div className="pl-4 pb-4 space-y-4">
                      {services.map((group) => (
                        <div key={group.category}>
                          <p className="font-heading text-xs font-bold uppercase tracking-wider text-primary mb-1">
                            {group.category}
                          </p>
                          {group.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="block py-1.5 font-ui text-gray-500 hover:text-primary transition-colors"
                              onClick={() => setMobileOpen(false)}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block py-3 font-ui text-lg font-medium text-black hover:text-primary transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.name}
                </Link>
              )
            )}
            <div className="pt-6 space-y-4 border-t border-gray-200">
              <a
                href="tel:2037953947"
                className="block text-center font-ui text-lg font-semibold text-primary"
              >
                Call: 203-795-3947
              </a>
              <Link
                href="/contact"
                className="block text-center bg-primary hover:bg-primary-hover text-white font-ui font-semibold px-6 py-3 rounded-md transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Get Free Inspection
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
