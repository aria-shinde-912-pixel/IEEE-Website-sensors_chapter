import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const SC_NAV_LINKS = [
  { to: '/sensors-council', label: 'Home' },
  { to: '/sensors-council/about', label: 'About' },
  { to: '/sensors-council/domains', label: 'Domains' },
  { to: '/sensors-council/activities', label: 'Activities' },
  { to: '/sensors-council/events', label: 'Events' },
  { to: '/sensors-council/projects', label: 'Projects' },
  { to: '/sensors-council/team', label: 'Team' },
  { to: '/sensors-council/gallery', label: 'Gallery' },
  { to: '/sensors-council/contact', label: 'Contact' },
];

/**
 * Sub-navigation and chapter logo bar for the Sensors Council section.
 * Rendered inside SensorsCouncilLayout, below the main SiteHeader.
 */
export function SensorsCouncilHeader() {
  const location = useLocation();

  const isActive = (to: string) =>
    to === '/sensors-council'
      ? location.pathname === '/sensors-council'
      : location.pathname.startsWith(to);

  return (
    <div className="border-b border-sc-border bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-8 lg:px-16">
        <Link
          to="/sensors-council"
          className="sc-logo-plate flex w-fit items-center px-3 py-2"
          aria-label="IEEE Sensors Council Student Chapter home"
        >
          <img
            src="/sensors-council-logo.jpg"
            alt="IEEE Sensors Council Student Chapter — Ajeenkya D Y Patil School of Engineering official logo"
            className="h-10 w-auto object-contain md:h-12"
            loading="eager"
          />
        </Link>

        <nav
          aria-label="Sensors Council section navigation"
          className="-mx-4 flex gap-1 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:justify-end md:px-0"
        >
          {SC_NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                'shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors',
                isActive(link.to)
                  ? 'bg-sc-green text-white'
                  : 'text-slate-600 hover:bg-sc-surface hover:text-sc-green',
              )}
              aria-current={isActive(link.to) ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
