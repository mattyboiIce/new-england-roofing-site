import Link from "next/link";

const serviceLinks = [
  { name: "Residential Roofing", href: "/services/residential-roof-repairs" },
  { name: "Commercial Roofing", href: "/services/commercial-roof-repairs" },
  { name: "Storm Damage", href: "/services/storm-damage-restoration" },
  { name: "Siding", href: "/services/siding" },
  { name: "Gutters", href: "/services/gutters" },
  { name: "Windows", href: "/services/windows" },
  { name: "Exterior Paint", href: "/services/exterior-paint" },
  { name: "Chimneys", href: "/services/chimneys" },
  { name: "Interior Remodeling", href: "/services/interior-remodeling" },
];

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Insurance Claims", href: "/insurance-claims" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-700/50" role="contentinfo" itemScope itemType="https://schema.org/WPFooter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="font-display text-xl font-bold text-white mb-4">
              <span className="text-primary">NE</span> Roofing & Repair
            </h3>
            <p className="font-body text-sm text-gray-300 leading-relaxed mb-4">
              Expert roofing solutions for New England homeowners and businesses.
              20+ years of professional experience, A+ BBB rated.
            </p>
            <div className="flex gap-3">
              <span className="inline-block bg-success/20 text-success font-ui text-xs font-semibold px-3 py-1 rounded-full">
                A+ BBB
              </span>
              <span className="inline-block bg-primary/20 text-primary font-ui text-xs font-semibold px-3 py-1 rounded-full">
                GAF Certified
              </span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-primary mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-ui text-sm text-gray-300 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-primary mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-ui text-sm text-gray-300 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-primary mb-4">
              Contact Us
            </h4>
            <div className="space-y-3 font-ui text-sm text-gray-300">
              <p>
                <a href="tel:2037953947" className="hover:text-primary transition-colors font-semibold text-white text-lg">
                  203-795-3947
                </a>
              </p>
              <p>
                <a href="mailto:info@newenglandroofingct.com" className="hover:text-primary transition-colors">
                  info@newenglandroofingct.com
                </a>
              </p>
              <p>284 Racebrook Road<br />Orange, CT 06477</p>
              <div className="flex gap-4 pt-2">
                <a
                  href="https://facebook.com/NewEnglandRoofingCT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-primary transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://instagram.com/newenglandroofingct"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-primary transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Service Areas */}
        <div className="mt-12 pt-8 border-t border-gray-700/50">
          <p className="font-ui text-xs text-gray-500 text-center">
            Proudly serving: Orange, New Haven, Milford, Bridgeport, Cheshire, West Haven, Shelton, Derby, Woodbridge, Bethany, Hamden &amp; all of Connecticut
          </p>
        </div>

        {/* Copyright + Legal Links */}
        <div className="mt-6 text-center flex flex-col sm:flex-row items-center justify-center gap-2">
          <p className="font-ui text-xs text-gray-700">
            &copy; {new Date().getFullYear()} New England Roofing & Home Repair LLC. All rights reserved.
          </p>
          <span className="hidden sm:inline font-ui text-xs text-gray-700">&middot;</span>
          <div className="flex items-center gap-3">
            <Link href="/privacy-policy" className="font-ui text-xs text-gray-500 hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <span className="font-ui text-xs text-gray-700">&middot;</span>
            <Link href="/terms-of-service" className="font-ui text-xs text-gray-500 hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
