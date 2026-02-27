import { BrowserRouter, Route, Routes, Outlet } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MetaNavigation } from './components/layout/MetaNavigation';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { CookieConsentBanner } from './components/layout/CookieConsentBanner';
import { BreadcrumbNav } from './components/layout/BreadcrumbNav';

// Pages — lazy-loaded except Home (entry point)
import HomePage from './pages/home';
import { lazy, Suspense } from 'react';

const AboutPage = lazy(() => import('./pages/about'));
const EventsPage = lazy(() => import('./pages/events'));
const EventDetailPage = lazy(() => import('./pages/event-detail'));
const TeamPage = lazy(() => import('./pages/team'));
const BlogPage = lazy(() => import('./pages/blog'));
const BlogPostPage = lazy(() => import('./pages/blog-post'));
const ContactPage = lazy(() => import('./pages/contact'));
const JoinPage = lazy(() => import('./pages/join'));
const NotFoundPage = lazy(() => import('./pages/not-found'));
const ComingSoonPage = lazy(() => import('./pages/coming-soon'));

// Loading fallback
function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-ieee-blue border-t-transparent" />
    </div>
  );
}

// Layout — persistent shell wrapping all routes
function Layout() {
  return (
    <>
      {/* Skip-to-content link (WCAG 2.0 Level A) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-ieee-blue focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Enterprise-wide IEEE meta-navigation */}
      <MetaNavigation />

      {/* Chapter site header */}
      <SiteHeader />

      {/* Breadcrumb (hidden on home, shown on sub-pages) */}
      <BreadcrumbNav />

      {/* Page content */}
      <main id="main-content">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>

      {/* IEEE-compliant footer */}
      <SiteFooter />

      {/* GDPR cookie consent banner */}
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
            <Route path="/" element={<HomePage />} />
            <Route
              path="/about"
              element={
                <Suspense fallback={<PageLoader />}>
                  <AboutPage />
                </Suspense>
              }
            />
            <Route
              path="/events"
              element={
                <Suspense fallback={<PageLoader />}>
                  <EventsPage />
                </Suspense>
              }
            />
            <Route
              path="/events/:slug"
              element={
                <Suspense fallback={<PageLoader />}>
                  <EventDetailPage />
                </Suspense>
              }
            />
            <Route
              path="/team"
              element={
                <Suspense fallback={<PageLoader />}>
                  <TeamPage />
                </Suspense>
              }
            />
            <Route
              path="/blog"
              element={
                <Suspense fallback={<PageLoader />}>
                  <BlogPage />
                </Suspense>
              }
            />
            <Route
              path="/blog/:slug"
              element={
                <Suspense fallback={<PageLoader />}>
                  <BlogPostPage />
                </Suspense>
              }
            />
            <Route
              path="/contact"
              element={
                <Suspense fallback={<PageLoader />}>
                  <ContactPage />
                </Suspense>
              }
            />
            <Route
              path="/join"
              element={
                <Suspense fallback={<PageLoader />}>
                  <JoinPage />
                </Suspense>
              }
            />
            <Route
              path="/coming-soon"
              element={
                <Suspense fallback={<PageLoader />}>
                  <ComingSoonPage />
                </Suspense>
              }
            />
            <Route
              path="*"
              element={
                <Suspense fallback={<PageLoader />}>
                  <NotFoundPage />
                </Suspense>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;