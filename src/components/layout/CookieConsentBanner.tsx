'use client';

import { useState, useEffect } from 'react';

// GDPR Cookie Consent Banner
// Per IEEE Global Page Elements — GDPR Policy Adherence:
// - Displayed on first visit
// - Links to IEEE Privacy Policy
// - Accept/Decline controls
// - Persists preference via localStorage
// - Fixed to bottom of viewport

const STORAGE_KEY = 'ieee-chapter-cookie-consent';

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      // Small delay so the banner doesn't flash instantly on load
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem(STORAGE_KEY, 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      aria-modal="false"
      className="fixed bottom-0 left-0 right-0 z-[100] border-t border-ieee-blue/20 bg-ieee-navy/95 px-4 py-4 shadow-2xl backdrop-blur-sm md:px-8"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-white/80">
          This site uses cookies to improve your experience. By continuing,
          you agree to IEEE's{' '}
          <a
            href="https://privacy.ieee.org/policies"
            rel="noopener noreferrer"
            className="font-semibold text-ieee-blue underline hover:text-white"
          >
            Privacy Policy
          </a>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            onClick={handleDecline}
            className="rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-white/70 transition-colors hover:border-white/40 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-ieee-blue"
          >
            Decline
          </button>
          <button
            onClick={handleAccept}
            className="rounded-full bg-ieee-blue px-6 py-2 text-xs font-bold text-white transition-colors hover:bg-ieee-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
