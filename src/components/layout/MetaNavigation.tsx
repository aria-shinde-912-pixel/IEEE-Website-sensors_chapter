// IEEE Enterprise-Wide Meta-Navigation Bar
// Per IEEE Global Page Elements guidelines: min 36px height, navy bg,
// left-aligned site links, right-aligned SSO links (Join IEEE | Donate)

export function MetaNavigation() {
  return (
    <div
      role="navigation"
      aria-label="IEEE enterprise-wide meta-navigation"
      className="z-[70] w-full border-b border-white/10 bg-ieee-navy"
      style={{ minHeight: '36px' }}
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between px-4 py-2 md:px-8 lg:px-16">
        {/* Left: site links */}
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-normal text-white/90 md:text-xs">
          <a
            href="https://www.ieee.org"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white hover:underline"
          >
            IEEE.org
          </a>
          <span aria-hidden="true" className="text-white/30">|</span>
          <a
            href="https://ieeexplore.ieee.org"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white hover:underline"
          >
            IEEE <em>Xplore</em>®
          </a>
          <span aria-hidden="true" className="text-white/30">|</span>
          <a
            href="https://standards.ieee.org"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white hover:underline"
          >
            IEEE Standards
          </a>
          <span aria-hidden="true" className="text-white/30">|</span>
          <a
            href="https://spectrum.ieee.org"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white hover:underline"
          >
            IEEE Spectrum
          </a>
          <span aria-hidden="true" className="text-white/30">|</span>
          <a
            href="https://www.ieee.org/sitemap.html"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white hover:underline"
          >
            More Sites
          </a>
        </p>

        {/* Right: SSO / action links */}
        <p className="flex items-center gap-x-3 text-[11px] font-normal text-white/90 md:text-xs">
          <a
            href="https://www.ieee.org/join"
            rel="noopener noreferrer"
            className="font-semibold transition-colors hover:text-white hover:underline"
          >
            Join IEEE
          </a>
          <span aria-hidden="true" className="text-white/30">|</span>
          <a
            href="https://www.ieee.org/give"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white hover:underline"
          >
            Donate
          </a>
        </p>
      </div>
    </div>
  );
}
