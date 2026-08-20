import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/events', label: 'Events' },
  { to: '/team', label: 'Team' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
  { to: '/sensors-council', label: 'Sensors Council' },
];

// IEEE Site Header
// Per IEEE Global Page Elements:
// - ChapterWordmark: upper-left, links to /
// - MainNavigation: horizontal link row, active page underline
// - IEEEMasterBrand: upper-right, min 100x33px, links to ieee.org
// - MobileMenu: hamburger for <md viewports

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'border-b border-slate-200'
      }`}
      role="banner"
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
        <div className="flex h-16 items-center justify-between md:h-20">

          {/* Left: ChapterWordmark — site identifier */}
            <Link
              to="/"
              aria-label="MIT-ADT University IEEE Student Branch — go to home page"
              className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-ieee-blue"
            >
              {/* IEEE Circle Badge */}
              <img
                src="/Logo.webp"
                alt="IEEE ADYPSOE Student Branch Logo"
                className="h-12 w-12 rounded-full object-contain md:h-14 md:w-14"
                width={56}
                height={56}
              />

              {/* College & Chapter Text */}
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold text-slate-900 md:text-base">
                  ADYPSOE
                </span>
                <span className="text-xs font-semibold uppercase tracking-wide text-ieee-blue">
                  IEEE Student Branch
                </span>
              </div>
            </Link>

          {/* Center/Right: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_LINKS.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`text-sm font-semibold transition-colors hover:text-ieee-blue ${
                  isActive(to)
                    ? 'border-b-2 border-ieee-blue pb-0.5 text-ieee-blue'
                    : 'text-slate-600'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right: IEEE Master Brand + CTA + Mobile toggle */}
          <div className="flex items-center gap-4">
            {/* IEEE Master Brand — required per brand guidelines */}
            <a
              href="https://www.ieee.org"
              aria-label="IEEE"
              title="IEEE"
              className="hidden md:flex items-center focus-visible:outline-2 focus-visible:outline-ieee-blue"
              style={{ minWidth: '100px', minHeight: '33px' }}
            >
              {/* <img
                alt="IEEE"
                src="/templates/ieee-logo.png"
                className="h-8 w-auto object-contain"
                width={120}
                height={40}
              /> */}
            </a>

            {/* Search icon (accessible) */}
            <button
              aria-label="Search IEEE Student Chapter"
              className="hidden rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-ieee-blue md:flex"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Join CTA */}
            <Link
              to="https://www.ieee.org/join"
              className="hidden rounded-full bg-ieee-blue px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white shadow-sm transition-all hover:bg-ieee-navy md:inline-flex"
            >
              Join IEEE
            </Link>

            {/* Mobile hamburger */}
            <button
              aria-label={mobileOpen ? 'Close mobile menu' : 'Open mobile menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-md p-2 text-ieee-navy transition-colors hover:bg-slate-100 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation panel */}
        {mobileOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="border-t border-slate-100 pb-6 pt-4 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className={`block rounded-md px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-slate-50 hover:text-ieee-blue ${
                      isActive(to) ? 'text-ieee-blue' : 'text-slate-700'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li className="mt-4 px-4">
                <Link
                  to="https://www.ieee.org/join"
                  className="block rounded-full bg-ieee-blue py-3 text-center text-xs font-bold uppercase tracking-widest text-white"
                >
                  Join IEEE
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
