import { Outlet, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SensorsCouncilHeader } from './SensorsCouncilHeader';

/**
 * Shared layout for every /sensors-council/* route. Wraps content in the
 * `.sc-scope` class so scoped Sensors Council design tokens and utilities
 * (defined in src/index.css) apply only within this section, leaving the
 * rest of the site untouched.
 */
export function SensorsCouncilLayout() {
  return (
    <div className="sc-scope">
      <div className="bg-sc-surface px-4 py-2 text-center text-xs text-slate-500 md:px-8 lg:px-16">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-semibold text-slate-500 hover:text-sc-green"
        >
          <ArrowLeft className="h-3 w-3" aria-hidden="true" />
          Part of the IEEE ADYPSOE Student Branch
        </Link>
      </div>
      <SensorsCouncilHeader />
      <Outlet />
    </div>
  );
}
