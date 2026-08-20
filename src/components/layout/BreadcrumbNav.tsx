import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

// Derive breadcrumb segments from the current pathname.
// e.g. /events/some-slug → [Home, Events, Some Slug]
function getSegments(pathname: string) {
  const parts = pathname.split('/').filter(Boolean);
  const segments: { label: string; href: string }[] = [
    { label: 'Home', href: '/' },
  ];

  const labelMap: Record<string, string> = {
    about: 'About',
    events: 'Events',
    team: 'Team',
    blog: 'Blog',
    contact: 'Contact',
    join: 'Join IEEE',
    'sensors-council': 'Sensors Council',
    domains: 'Domains',
    activities: 'Activities',
    projects: 'Projects',
    gallery: 'Gallery',
  };

  let accumulated = '';
  for (const part of parts) {
    accumulated += `/${part}`;
    const label =
      labelMap[part] ??
      part
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
    segments.push({ label, href: accumulated });
  }

  return segments;
}

// Per Components.md: breadcrumb hidden on Home page, visible on all sub-pages.
export function BreadcrumbNav() {
  const { pathname } = useLocation();

  // Hide on home
  if (pathname === '/') return null;

  const segments = getSegments(pathname);

  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b border-slate-100 bg-slate-50 px-4 py-2 md:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-[1440px]">
        <Breadcrumb>
          <BreadcrumbList>
            {segments.map((seg, i) => {
              const isLast = i === segments.length - 1;
              return (
                <React.Fragment key={seg.href}>
                  <BreadcrumbItem>
                    {isLast ? (
                      <BreadcrumbPage className="text-xs font-semibold text-ieee-navy">
                        {seg.label}
                      </BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink asChild>
                        <Link
                          to={seg.href}
                          className="text-xs text-ieee-gray hover:text-ieee-blue"
                        >
                          {seg.label}
                        </Link>
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                  {!isLast && (
                    <BreadcrumbSeparator>
                      <ChevronRight className="h-3 w-3 text-ieee-gray" aria-hidden="true" />
                    </BreadcrumbSeparator>
                  )}
                </React.Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </nav>
  );
}
