import { BrowserRouter, Route, Routes, Outlet } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MetaNavigation } from './components/layout/MetaNavigation';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { CookieConsentBanner } from './components/layout/CookieConsentBanner';
import { BreadcrumbNav } from './components/layout/BreadcrumbNav';
import { lazy, Suspense } from 'react';

// ── All pages lazy — including Home.
// This stops home.tsx (98 KB) being parsed on every other route.
const HomePage       = lazy(() => import('./pages/home'));
const AboutPage      = lazy(() => import('./pages/about'));
const EventsPage     = lazy(() => import('./pages/events'));
const TeamPage       = lazy(() => import('./pages/team'));
// const BlogPage       = lazy(() => import('./pages/blog'));
// const BlogPostPage   = lazy(() => import('./pages/blog-post'));
// const ContactPage    = lazy(() => import('./pages/contact'));
// const JoinPage       = lazy(() => import('./pages/join'));
const NotFoundPage   = lazy(() => import('./pages/not-found'));
const ComingSoonPage = lazy(() => import('./pages/coming-soon'));

function PageLoader() {
  return (
    <div
      // Fixed height prevents CLS — matches typical page min-height
      className="flex min-h-[60vh] items-center justify-center"
      aria-label="Loading page"
      role="status"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-ieee-blue border-t-transparent" />
    </div>
  );
}

function Layout() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-ieee-blue focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <MetaNavigation />
      <SiteHeader />
      <BreadcrumbNav />

      {/* min-h prevents footer CLS shift while lazy page loads */}
      <main id="main-content" className="min-h-[60vh]">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>

      <SiteFooter />
      <CookieConsentBanner />
    </>
  );
}

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/"            element={<HomePage />} />
            <Route path="/about"       element={<AboutPage />} />
            <Route path="/events"      element={<EventsPage />} />
            <Route path="/events/:slug" element={<ComingSoonPage />} />
            <Route path="/team"        element={<TeamPage />} />
            <Route path="/blog"        element={<ComingSoonPage />} />
            <Route path="/blog/:slug"  element={<ComingSoonPage />} />
            <Route path="/contact"     element={<ComingSoonPage />} />
            <Route path="/join"        element={<ComingSoonPage />} />
            <Route path="/coming-soon" element={<ComingSoonPage />} />
            <Route path="*"            element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;