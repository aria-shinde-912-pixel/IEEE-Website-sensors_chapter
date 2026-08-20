// IEEE Site Footer
// Per IEEE Global Page Elements — Footer section:
// Required: Home, Contact, Accessibility, Nondiscrimination Policy,
//           IEEE Ethics Reporting, Terms & Disclosures, IEEE Privacy Policy,
//           Copyright line, Descriptor

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      aria-label="Site footer"
      className="w-full bg-ieee-navy text-white"
    >
      <div className="mx-auto max-w-[1440px] space-y-8 px-4 py-12 md:px-8 lg:px-16">

        {/* Zone 1 — Navigation Links Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Column 1: Chapter navigation */}
          <div>
            <h3 className="mb-4 text-[11px] font-bold uppercase tracking-widest text-white/50">
              Chapter
            </h3>
            <ul className="space-y-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About' },
                { href: '/events', label: 'Events' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-white/80 transition-colors hover:text-white hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: More chapter pages */}
          <div>
            <h3 className="mb-4 text-[11px] font-bold uppercase tracking-widest text-white/50">
              Discover
            </h3>
            <ul className="space-y-2">
              {[
                { href: '/team', label: 'Leadership Team' },
                { href: '/blog', label: 'News & Blog' },
                { href: '/contact', label: 'Contact' },
                { href: '/sensors-council', label: 'Sensors Council' },
                { href: 'https://www.ieee.org/join', label: 'Join IEEE' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-white/80 transition-colors hover:text-white hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: IEEE Policies (required) */}
          <div>
            <h3 className="mb-4 text-[11px] font-bold uppercase tracking-widest text-white/50">
              IEEE Policies
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.ieee.org/accessibility_statement.html"
                  rel="noopener noreferrer"
                  className="text-sm text-white/80 transition-colors hover:text-white hover:underline"
                >
                  Accessibility
                </a>
              </li>
              <li>
                <a
                  href="https://www.ieee.org/about/corporate/governance/p9-26.html"
                  rel="noopener noreferrer"
                  className="text-sm text-white/80 transition-colors hover:text-white hover:underline"
                >
                  Nondiscrimination Policy
                </a>
              </li>
              <li>
                <a
                  href="http://www.ieee-ethics-reporting.org"
                  rel="noopener noreferrer"
                  className="text-sm text-white/80 transition-colors hover:text-white hover:underline"
                >
                  IEEE Ethics Reporting
                </a>
              </li>
              <li>
                <a
                  href="https://www.ieee.org/about/help/site_terms_conditions.html"
                  rel="noopener noreferrer"
                  className="text-sm text-white/80 transition-colors hover:text-white hover:underline"
                >
                  Terms &amp; Disclosures
                </a>
              </li>
              <li>
                <a
                  href="https://privacy.ieee.org/policies"
                  rel="noopener noreferrer"
                  className="text-sm text-white/80 transition-colors hover:text-white hover:underline"
                >
                  IEEE Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* Zone 2 — IEEE Descriptor */}
        <p className="text-sm text-white/60">
          A public charity, IEEE is the world's largest technical professional
          organization dedicated to advancing technology for the benefit of humanity.
        </p>

        {/* Zone 3 — Copyright */}
        <p className="text-center text-xs text-white/40">
          © Copyright {year} IEEE – All rights reserved.
        </p>
      </div>
    </footer>
  );
}
