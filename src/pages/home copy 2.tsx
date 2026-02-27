// ─── Imports ──────────────────────────────────────────────────────────────────
import React, { useEffect, useRef, useMemo, memo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';

// shadcn/ui
import { Button } from '@/components/ui/button';

import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';

// MagicUI
import { NumberTicker } from '@/components/ui/number-ticker';
import { BlurFade } from '@/components/ui/blur-fade';

// Lucide
import {
  Calendar,
  ArrowRight,
  Globe,
  Users,
  Award,
  AlertCircle,
  BookOpen,
  MapPin,
  Clock,
  Zap,
  GraduationCap,
} from 'lucide-react';

// Types & hooks
import { usePayload } from '@/hooks/usePayload';
import type {
  PayloadEvent,
  PayloadBlogPost,
  PayloadListResponse,
} from '@/types/payload';

// ─── Module-level constants ───────────────────────────────────────────────────
const EVENTS_ENDPOINT =
  '/api/events?where[_status][equals]=published&sort=-eventDate&limit=3&depth=1';
const BLOG_ENDPOINT =
  '/api/blog-posts?where[_status][equals]=published&sort=-publishedDate&limit=3&depth=1';

const CONTAINER_CLASS = 'mx-auto max-w-[1440px] px-4 md:px-10';

const STATS_DATA = [
  { id: 'members', label: 'Members', value: 420, suffix: '+', icon: Users },
  { id: 'events', label: 'Events', value: 40, suffix: '+', icon: Calendar },
  { id: 'years', label: 'Years Active', value: 12, suffix: '', icon: Award },
  { id: 'countries', label: 'Countries', value: 15, suffix: '', icon: Globe },
];

// Frame settings
const FRAME_COUNT = 192;
const FRAME_PATH_TEMPLATE = (index: number) =>
  `/frames/frame_${index.toString().padStart(6, '0')}.webp`;

// Fallback hero image (used when canvas frames are unavailable)
const HERO_FALLBACK_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCeMWXR3uvQNgHB1bYxsD61GJcbIfbQ1BBRQBK2nobIzaljhVrbjtm1UbeVBJwsXjlTdu-ceUbVno3acIROLd_ceeS5Mkgz67EjnX3l0OxsMaa468m99QEIotii7EQ9NDoW6lMf0x0w-btqDY1cs04DU1eFloGBeBZc3D8dkjfNSiF557tG2VS8MmTbtvYyiLWWIjMUbtunQMYvAZDyDQMepf0cQWfv5mClvch1Re3aFDy71fdbuGq439KdIOERYNmk0mymITeWQ5s';

// ─── Sub-components ───────────────────────────────────────────────────────────

/**
 * Scroll-scrubbed canvas animation hero.
 * Falling back to a static image gives an accessible, SEO-safe experience.
 */
const StorytellingHero = memo(function StorytellingHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef<boolean[]>([]);
  const [framesAvailable, setFramesAvailable] = useState<boolean | null>(null); // null = checking

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    canvas.width = 1920;
    canvas.height = 1080;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Load first frame to check availability
    const firstFrame = new Image();
    firstFrame.src = FRAME_PATH_TEMPLATE(0);
    firstFrame.onload = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(firstFrame, 0, 0, canvas.width, canvas.height);
      imagesRef.current[0] = firstFrame;
      loadedRef.current[0] = true;
      setFramesAvailable(true);
    };
    firstFrame.onerror = () => {
      setFramesAvailable(false);
    };

    if (prefersReducedMotion) return;

    const preloadImages = () => {
      for (let i = 1; i < FRAME_COUNT; i++) {
        const img = new Image();
        img.src = FRAME_PATH_TEMPLATE(i);
        img.onload = () => {
          loadedRef.current[i] = true;
        };
        imagesRef.current[i] = img;
      }
    };

    if (document.readyState === 'complete') {
      preloadImages();
    } else {
      window.addEventListener('load', preloadImages);
    }

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height - window.innerHeight;
      let scrollProgress = -sectionTop / sectionHeight;
      scrollProgress = Math.max(0, Math.min(1, scrollProgress));
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(scrollProgress * FRAME_COUNT)
      );
      requestAnimationFrame(() => {
        const imgToDraw = imagesRef.current[frameIndex];
        if (
          imgToDraw &&
          imgToDraw.complete &&
          loadedRef.current[frameIndex] &&
          imgToDraw.naturalWidth > 0
        ) {
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(imgToDraw, 0, 0, canvas.width, canvas.height);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('load', preloadImages);
    };
  }, []);

  return (
    <section
      id="story-hero"
      ref={containerRef}
      aria-label="Hero section"
      className="relative h-[300vh] bg-ieee-navy"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">

        {/* SEO / screen-reader fallback */}
        <img
          src={FRAME_PATH_TEMPLATE(0)}
          alt="Abstract 3D network expanding into a global grid representing IEEE's mission."
          className="sr-only"
        />

        {/* ── Background layer ── */}
        {/* Canvas animation (shown when frames load successfully) */}
        <canvas
          ref={canvasRef}
          id="hero-canvas"
          role="img"
          aria-label="3D animation of a technological spark expanding into a global network."
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            framesAvailable ? 'opacity-60' : 'opacity-0'
          }`}
        />

        {/* Fallback photo hero (shown when frames are unavailable or still loading) */}
        <AnimatePresence>
          {framesAvailable === false && (
            <motion.div
              key="fallback-bg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0"
            >
              <img
                src={HERO_FALLBACK_IMAGE}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover object-center"
              />
              {/* Photo overlay — mimics HTML design gradient */}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to right, rgba(0,40,85,0.95) 0%, rgba(0,40,85,0.7) 40%, rgba(0,40,85,0.2) 100%)',
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dark scrim over canvas so text is always readable */}
        {framesAvailable !== false && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-ieee-navy/40"
          />
        )}

        {/* ── Foreground content ── */}
        <div className="relative z-10 flex h-full w-full max-w-[1440px] flex-col items-start justify-center px-4 md:px-10">
          <div className="max-w-3xl">
            {/* Animated badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-ieee-blue/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 animate-pulse rounded-full bg-ieee-blue"
                />
                Advancing Technology for Humanity
              </span>
            </motion.div>

            {/* H1 — BlurFade equivalent via motion */}
            <motion.h1
              initial={{ opacity: 0, filter: 'blur(12px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mb-8 font-display text-5xl font-black leading-[1.05] tracking-tight text-white drop-shadow-lg md:text-7xl lg:text-8xl"
            >
              Advancing <br />
              <span className="bg-gradient-to-r from-blue-300 to-white bg-clip-text text-transparent">
                Technology
              </span>{' '}
              <br />
              for Humanity
            </motion.h1>

            {/* Sub-heading */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-12 max-w-xl text-lg font-light leading-relaxed text-white/80 md:text-2xl"
            >
              Empowering the next generation of engineers through hands-on
              research, global networking, and technical excellence.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex flex-col gap-5 sm:flex-row"
            >
              <Button
                asChild
                size="lg"
                className="min-w-[180px] rounded-full bg-ieee-blue px-10 py-5 text-xs font-black uppercase tracking-widest text-white shadow-2xl transition-all duration-300 hover:bg-white hover:text-ieee-navy focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ieee-navy"
              >
                <Link to="/events">
                  Explore Events{' '}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="min-w-[180px] rounded-full border border-white/30 bg-white/10 px-10 py-5 text-xs font-black uppercase tracking-widest text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ieee-navy"
              >
                <Link to="/about">Learn About Us</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
});

// ── Stats Band ──────────────────────────────────────────────────────────────

const StatItem = memo(function StatItem({
  icon: Icon,
  value,
  label,
  suffix,
}: {
  icon: React.ElementType;
  value: number;
  label: string;
  suffix: string;
}) {
  return (
    <div className="flex flex-col items-center text-white md:items-start">
      <div className="mb-1 flex items-center gap-2 text-ieee-blue">
        <Icon className="h-5 w-5" aria-hidden="true" />
        <span className="text-xs font-bold uppercase tracking-widest">
          {label}
        </span>
      </div>
      <div
        aria-label={`${value}${suffix} ${label}`}
        className="flex items-end font-display text-4xl font-black tracking-tighter md:text-5xl"
      >
        <NumberTicker value={value} className="text-white" />
        <span aria-hidden="true">{suffix}</span>
      </div>
    </div>
  );
});

// ── Event Card ──────────────────────────────────────────────────────────────

// @ts-ignore – backup file, component defined for reference but not used in JSX
const _EventCard = memo(function EventCard({ event }: { event: PayloadEvent }) {
  const eventDateObj = new Date(event.eventDate);
  const day = eventDateObj.toLocaleDateString('en-US', { day: '2-digit' });
  const month = eventDateObj
    .toLocaleDateString('en-US', { month: 'short' })
    .toUpperCase();
  const year = eventDateObj.getFullYear();
  const timeStr = eventDateObj.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-xl transition-shadow duration-300 hover:shadow-2xl">
      <div className="relative">
        <img
          src={
            event.featuredImage?.sizes?.card?.url ||
            event.featuredImage?.url ||
            '/placeholder-event.jpg'
          }
          alt={
            event.featuredImage?.altText ||
            `Promotional image for ${event.title}`
          }
          className="aspect-video w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ieee-navy/90 via-ieee-navy/20 to-transparent" />
        <div className="absolute left-6 top-6">
          <Badge className="rounded-full bg-ieee-blue px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-white hover:bg-ieee-blue">
            {event.category}
          </Badge>
        </div>
        <div className="absolute bottom-6 left-6 right-6">
          <div className="mb-2 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-widest text-white/70">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {day} {month} {year}
            </span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/40" />
            <span className="flex items-center gap-1.5 truncate">
              <MapPin className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
              {event.location}
            </span>
          </div>
          <h3 className="font-display text-xl font-black leading-tight text-white transition-colors group-hover:text-blue-200 md:text-2xl">
            {event.title}
          </h3>
        </div>
      </div>
      <div className="flex flex-grow flex-col gap-4 p-6">
        {event.startTime && (
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {timeStr}
          </p>
        )}
        <p className="line-clamp-2 flex-grow text-sm leading-relaxed text-white/60">
          {event.excerpt}
        </p>
        <Button
          asChild
          className="mt-auto w-full rounded-full bg-white py-4 text-xs font-black uppercase tracking-widest text-ieee-navy transition-colors hover:bg-ieee-blue hover:text-white focus-visible:ring-2 focus-visible:ring-ieee-blue focus-visible:ring-offset-2"
        >
          <Link to={`/events/${event.slug}`}>Register Now</Link>
        </Button>
      </div>
    </article>
  );
});

// ── Blog Post Card ──────────────────────────────────────────────────────────

const BlogPostCard = memo(function BlogPostCard({
  post,
  featured = false,
}: {
  post: PayloadBlogPost;
  featured?: boolean;
}) {
  const dateStr = new Date(post.publishedDate)
    .toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
    .toUpperCase();

  if (featured) {
    return (
      <article className="group lg:col-span-2">
        <div className="relative mb-8 h-[500px] overflow-hidden rounded-[2.5rem] shadow-xl">
          <img
            src={
              post.featuredImage?.sizes?.card?.url ||
              post.featuredImage?.url ||
              '/placeholder-blog.jpg'
            }
            alt={
              post.featuredImage?.altText ||
              `Featured image for blog post: ${post.title}`
            }
            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-10 left-10 right-10">
            <Badge className="mb-4 rounded-full bg-ieee-blue px-5 py-2 text-[10px] font-black uppercase tracking-widest text-white hover:bg-ieee-blue">
              {post.category.replace('-', ' ')}
            </Badge>
            <h3 className="mb-6 font-display text-3xl font-black leading-tight text-white transition-colors group-hover:text-blue-200 md:text-5xl">
              {post.title}
            </h3>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8 border border-white/20">
                  <AvatarImage
                    src={
                      post.author?.photo?.sizes?.avatar?.url ||
                      post.author?.photo?.url
                    }
                    alt=""
                  />
                  <AvatarFallback className="bg-slate-200 text-xs text-slate-400">
                    {post.author?.name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
                <span className="text-xs font-bold uppercase tracking-widest text-white/80">
                  {post.author?.name}
                </span>
              </div>
              <span className="text-xs font-bold text-white/40">{dateStr}</span>
            </div>
          </div>
        </div>
        <p className="mb-8 max-w-3xl text-xl leading-relaxed text-slate-600">
          {post.excerpt}
        </p>
        <Link
          to={`/blog/${post.slug}`}
          aria-label={`Read full story about ${post.title}`}
          className="inline-flex items-center gap-2 border-b-2 border-ieee-blue pb-1 text-xs font-black uppercase tracking-widest text-ieee-navy transition-colors hover:text-ieee-blue"
        >
          Read Full Story{' '}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </article>
    );
  }

  return (
    <article className="group">
      <div className="mb-6 h-[350px] overflow-hidden rounded-[2rem] shadow-lg">
        <img
          src={
            post.featuredImage?.sizes?.card?.url ||
            post.featuredImage?.url ||
            '/placeholder-blog.jpg'
          }
          alt={
            post.featuredImage?.altText ||
            `Featured image for blog post: ${post.title}`
          }
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
      </div>
      <div className="px-2">
        <span className="mb-3 block text-[10px] font-black uppercase tracking-widest text-ieee-blue">
          {post.category.replace('-', ' ')}
        </span>
        <h3 className="mb-4 font-display text-2xl font-black leading-tight text-ieee-navy transition-colors group-hover:text-ieee-blue">
          {post.title}
        </h3>
        <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-slate-500">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            {dateStr}
          </span>
          <Link
            to={`/blog/${post.slug}`}
            aria-label={`Read more about ${post.title}`}
            className="text-ieee-blue transition-colors hover:text-ieee-navy"
          >
            <ArrowRight className="h-7 w-7" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
});

// ── Skeleton Cards ──────────────────────────────────────────────────────────

const EventCardSkeleton = () => (
  <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-xl">
    <Skeleton className="aspect-video w-full bg-slate-800" />
    <div className="space-y-3 p-6">
      <Skeleton className="h-4 w-1/3 bg-slate-800" />
      <Skeleton className="h-6 w-full bg-slate-800" />
      <Skeleton className="h-4 w-2/3 bg-slate-800" />
      <Skeleton className="mt-4 h-10 w-full rounded-full bg-slate-800" />
    </div>
  </div>
);

const BlogCardSkeleton = ({ featured = false }) => (
  <div className={featured ? 'lg:col-span-2' : ''}>
    <Skeleton
      className={`mb-6 w-full rounded-[2rem] bg-slate-200 ${
        featured ? 'h-[500px]' : 'h-[350px]'
      }`}
    />
    <div className="space-y-3 px-2">
      <Skeleton className="h-3 w-1/4 bg-slate-200" />
      <Skeleton className="h-6 w-full bg-slate-200" />
      <Skeleton className="h-4 w-3/4 bg-slate-200" />
    </div>
  </div>
);

// ─── Page Component ───────────────────────────────────────────────────────────

function HomePage() {
  const {
    data: eventsData,
    loading: eventsLoading,
    error: eventsError,
  } = usePayload<PayloadListResponse<PayloadEvent>>(EVENTS_ENDPOINT);

  const {
    data: blogData,
    loading: blogLoading,
    error: blogError,
  } = usePayload<PayloadListResponse<PayloadBlogPost>>(BLOG_ENDPOINT);

  const upcomingEvents = useMemo(() => eventsData?.docs ?? [], [eventsData]);
  const recentPosts = useMemo(() => blogData?.docs ?? [], [blogData]);

  // Split blog posts: first is featured, rest are secondary
  const featuredPost = recentPosts[0];
  const secondaryPosts = recentPosts.slice(1);

  return (
    <>
      <Helmet>
        <title>IEEE Student Chapter — Advancing Technology for Humanity</title>
        <meta
          name="description"
          content="IEEE Student Chapter: advancing technology through events, workshops, and community for students. Join our global network of innovators."
        />
        <link rel="canonical" href={`${import.meta.env.VITE_SITE_URL ?? ''}/`} />
        <meta name="robots" content="index,follow" />
        <meta
          property="og:title"
          content="IEEE Student Chapter — Advancing Technology for Humanity"
        />
        <meta
          property="og:description"
          content="IEEE Student Chapter: advancing technology through events, workshops, and community for students."
        />
        <meta property="og:type" content="website" />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;700;900&family=Open+Sans:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </Helmet>

      {/* Skip to main content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ieee-blue focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <main id="main-content">

        {/* ── Section 1: Storytelling Hero (Canvas + Fallback) ── */}
        <StorytellingHero />

        {/* ── Section 2: Stats Band ── */}
        <section
          aria-label="Chapter statistics"
          className="relative z-20 border-t border-white/10 bg-ieee-navy py-12"
        >
          <div className={CONTAINER_CLASS}>
            <div className="grid grid-cols-2 gap-12 md:grid-cols-4 md:gap-4">
              {STATS_DATA.map((stat, idx) => (
                <BlurFade key={stat.id} delay={idx * 0.1} inView>
                  <StatItem
                    icon={stat.icon}
                    value={stat.value}
                    label={stat.label}
                    suffix={stat.suffix}
                  />
                </BlurFade>
              ))}
            </div>
          </div>
        </section>

        {/* ── Section 3: Upcoming Events ── */}
        <section aria-labelledby="events-heading" className="py-24">
          <div className={CONTAINER_CLASS}>
            {/* Section header */}
            <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <BlurFade inView>
                  <h2
                    id="events-heading"
                    className="font-display text-5xl font-black tracking-tight text-ieee-navy md:text-6xl"
                  >
                    Upcoming events
                  </h2>
                </BlurFade>
                <BlurFade inView delay={0.1}>
                  <p className="mt-4 text-lg leading-relaxed text-slate-500">
                    Immersive workshops, technical seminars, and networking
                    sessions designed for future innovators.
                  </p>
                </BlurFade>
              </div>
              <Link
                to="/events"
                className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-ieee-blue transition-all hover:gap-4 hover:underline"
              >
                View All Events{' '}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Loading state */}
            {eventsLoading && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <EventCardSkeleton key={i} />
                ))}
              </div>
            )}

            {/* Error state */}
            {eventsError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  Failed to load upcoming events. Please try again later.
                </AlertDescription>
              </Alert>
            )}

            {/* Empty state */}
            {!eventsLoading && !eventsError && upcomingEvents.length === 0 && (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50 py-16 text-slate-400">
                <Calendar
                  className="mb-4 h-12 w-12 opacity-40"
                  aria-hidden="true"
                />
                <p className="text-lg font-semibold text-ieee-navy">
                  No upcoming events
                </p>
                <p className="mt-2 text-sm">
                  Check back soon for new workshops and seminars.
                </p>
              </div>
            )}

            {/* Masonry-style grid — mirrors HTML prototype */}
            {!eventsLoading && !eventsError && upcomingEvents.length > 0 && (
              <div className="grid grid-cols-12 gap-8">
                {/* Featured / first event — large card */}
                <div className="col-span-12 lg:col-span-7">
                  <BlurFade inView>
                    <article className="group relative h-[600px] overflow-hidden rounded-3xl bg-slate-900 shadow-2xl">
                      <img
                        src={
                          upcomingEvents[0].featuredImage?.sizes?.card?.url ||
                          upcomingEvents[0].featuredImage?.url ||
                          '/placeholder-event.jpg'
                        }
                        alt={
                          upcomingEvents[0].featuredImage?.altText ||
                          `Promotional image for ${upcomingEvents[0].title}`
                        }
                        className="h-full w-full object-cover opacity-80 transition-transform duration-1000 group-hover:scale-110"
                        loading="eager"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ieee-navy via-ieee-navy/20 to-transparent" />
                      <div className="absolute left-8 top-8">
                        <Badge className="rounded-full bg-ieee-blue px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white hover:bg-ieee-blue">
                          {upcomingEvents[0].category}
                        </Badge>
                      </div>
                      <div className="absolute bottom-12 left-12 right-12">
                        <div className="mb-4 flex flex-wrap items-center gap-4 text-sm font-bold uppercase tracking-widest text-white/70">
                          <span>
                            {new Date(upcomingEvents[0].eventDate).toLocaleDateString(
                              'en-US',
                              { day: '2-digit', month: 'short', year: 'numeric' }
                            ).toUpperCase()}
                          </span>
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/40" />
                          <span className="truncate">
                            {upcomingEvents[0].location}
                          </span>
                        </div>
                        <h3 className="mb-6 font-display text-4xl font-black leading-tight text-white md:text-5xl">
                          {upcomingEvents[0].title}
                        </h3>
                        <p className="mb-8 line-clamp-2 max-w-xl text-lg text-white/70">
                          {upcomingEvents[0].excerpt}
                        </p>
                        <Button
                          asChild
                          className="rounded-full bg-white px-10 py-4 text-xs font-black uppercase tracking-widest text-ieee-navy transition-colors hover:bg-ieee-blue hover:text-white focus-visible:ring-2 focus-visible:ring-white"
                        >
                          <Link to={`/events/${upcomingEvents[0].slug}`}>
                            Register Now
                          </Link>
                        </Button>
                      </div>
                    </article>
                  </BlurFade>
                </div>

                {/* Secondary events — stacked smaller cards */}
                <div className="col-span-12 flex flex-col gap-8 lg:col-span-5">
                  {(upcomingEvents.slice(1, 3).length > 0
                    ? upcomingEvents.slice(1, 3)
                    : []
                  ).map((event, idx) => (
                    <BlurFade key={event.id} delay={idx * 0.15} inView>
                      <article className="group relative h-[284px] overflow-hidden rounded-3xl bg-slate-900 shadow-xl">
                        <img
                          src={
                            event.featuredImage?.sizes?.card?.url ||
                            event.featuredImage?.url ||
                            '/placeholder-event.jpg'
                          }
                          alt={
                            event.featuredImage?.altText ||
                            `Promotional image for ${event.title}`
                          }
                          className="h-full w-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ieee-navy/90 to-transparent" />
                        <div className="absolute bottom-8 left-8 right-8">
                          <span className="mb-2 block text-[10px] font-black uppercase tracking-widest text-ieee-blue">
                            {event.category}
                          </span>
                          <h3 className="mb-4 font-display text-2xl font-black leading-tight text-white transition-colors group-hover:text-blue-200">
                            {event.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/60">
                            <span>
                              {new Date(event.eventDate).toLocaleDateString(
                                'en-US',
                                { day: '2-digit', month: 'short', year: 'numeric' }
                              ).toUpperCase()}
                            </span>
                            <span className="truncate">{event.location}</span>
                          </div>
                        </div>
                        <Link
                          to={`/events/${event.slug}`}
                          className="absolute inset-0"
                          aria-label={`View details for ${event.title}`}
                        />
                      </article>
                    </BlurFade>
                  ))}

                  {/* Fill empty slots with placeholders when < 2 secondary events */}
                  {upcomingEvents.length < 3 &&
                    Array.from({ length: 3 - Math.max(upcomingEvents.length, 1) }).map(
                      (_, i) => (
                        <div
                          key={`placeholder-${i}`}
                          className="flex h-[284px] items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50"
                        >
                          <span className="text-sm text-slate-400">
                            More events coming soon
                          </span>
                        </div>
                      )
                    )}
                </div>
              </div>
            )}
          </div>
        </section>

        <Separator className="mx-auto max-w-[1440px] px-4 md:px-10" />

        {/* ── Section 4: About Preview ── */}
        <section
          aria-labelledby="about-heading"
          className="bg-slate-50 py-24 md:py-32"
        >
          <div className={CONTAINER_CLASS}>
            <div className="flex flex-col items-center gap-16 lg:flex-row lg:gap-20">
              {/* Image column */}
              <div className="relative w-full lg:w-1/2">
                <div
                  aria-hidden="true"
                  className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-ieee-blue/10 blur-3xl"
                />
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAMGq5OwGPpAPL1l4cMoBfU3TRAkHaKNrROS5ky6PAidhVMSKphxAfDOiGRnib7f8u_EJIHL8AN-LcUYrUWNxgaNBZXZmUjKFU-Hqinc5PPp8FrdTgnks5pozluE49UnqHjgqcqJY5jbe9oaMaL5VIOTXJhRZhJaOqxBsvjzk2h7D4nlI3QuWl2ZrmDqecDRkYnwM1kiZOk-3JHugo__3jgAmLs8mJM0O-A5kTQF9Nhp2P9EbaeSN_RWl9eKcvYFWyFXVEYg1QeR0"
                  alt="Members of IEEE Student Chapter collaborating on a project."
                  className="relative z-10 w-full rounded-[2rem] shadow-2xl grayscale transition-all duration-700 hover:grayscale-0"
                  loading="lazy"
                />
                {/* Floating stats badge */}
                <div className="absolute -bottom-6 -right-6 z-20 hidden rounded-2xl border border-slate-100 bg-white p-8 shadow-xl md:block">
                  <span className="block font-display text-4xl font-black text-ieee-blue">
                    15+
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    Industry Partners
                  </span>
                </div>
              </div>

              {/* Text column */}
              <div className="w-full lg:w-1/2">
                <BlurFade inView>
                  <h2
                    id="about-heading"
                    className="mb-8 font-display text-4xl font-black leading-tight text-ieee-navy md:text-5xl"
                  >
                    About our chapter
                  </h2>
                </BlurFade>
                <BlurFade inView delay={0.1}>
                  <p className="mb-6 text-lg leading-relaxed text-slate-600">
                    IEEE is the world's largest technical professional
                    organization dedicated to advancing technology for the
                    benefit of humanity. Our student chapter serves as the vital
                    link between academic theory and industrial practice.
                  </p>
                  <p className="mb-10 text-lg leading-relaxed text-slate-600">
                    We provide our members with exclusive access to technical
                    resources, professional development workshops, and a global
                    network of innovators who are shaping the future of
                    engineering.
                  </p>
                </BlurFade>

                {/* Pill tags */}
                <BlurFade inView delay={0.2}>
                  <div className="mb-12 flex flex-wrap gap-4">
                    {(
                      [
                        { icon: Zap, label: 'Innovation' },
                        { icon: Users, label: 'Community' },
                        { icon: GraduationCap, label: 'Mentorship' },
                      ]
                    ).map(({ icon: Icon, label }) => (
                      <div
                        key={label}
                        className="flex items-center gap-3 rounded-full border border-slate-100 bg-white px-5 py-3 shadow-sm"
                      >
                        <Icon
                          className="h-4 w-4 text-ieee-blue"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-700">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </BlurFade>

                <BlurFade inView delay={0.3}>
                  <Button
                    asChild
                    size="lg"
                    className="rounded-full bg-ieee-navy px-12 py-5 text-xs font-black uppercase tracking-widest text-white shadow-lg transition-all hover:bg-ieee-blue focus-visible:ring-2 focus-visible:ring-ieee-blue focus-visible:ring-offset-2"
                  >
                    <Link to="/team">Meet Our Team</Link>
                  </Button>
                </BlurFade>
              </div>
            </div>
          </div>
        </section>

        <Separator />

        {/* ── Section 5: Latest from Our Blog ── */}
        <section
          aria-labelledby="blog-heading"
          className="pb-32 pt-24"
        >
          <div className={CONTAINER_CLASS}>
            {/* Section header */}
            <div className="mb-20 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <BlurFade inView>
                  <h2
                    id="blog-heading"
                    className="font-display text-4xl font-black tracking-tight text-ieee-navy md:text-6xl"
                  >
                    Latest from our blog
                  </h2>
                </BlurFade>
                <BlurFade inView delay={0.1}>
                  <p className="mt-4 text-lg text-slate-500">
                    Deep dives into technology, event recaps, and member success
                    stories.
                  </p>
                </BlurFade>
              </div>
              <Link
                to="/blog"
                className="hidden items-center gap-2 text-xs font-black uppercase tracking-widest text-ieee-blue transition-all hover:gap-4 hover:underline md:flex"
              >
                View All Posts{' '}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Loading */}
            {blogLoading && (
              <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
                <BlogCardSkeleton featured />
                <BlogCardSkeleton />
              </div>
            )}

            {/* Error */}
            {blogError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  Failed to load recent blog posts.
                </AlertDescription>
              </Alert>
            )}

            {/* Empty */}
            {!blogLoading && !blogError && recentPosts.length === 0 && (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50 py-16">
                <BookOpen
                  className="mb-4 h-12 w-12 text-slate-300"
                  aria-hidden="true"
                />
                <p className="text-lg font-semibold text-ieee-navy">
                  No posts published yet
                </p>
              </div>
            )}

            {/* Posts grid — featured + secondary */}
            {!blogLoading && !blogError && recentPosts.length > 0 && (
              <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 lg:grid-cols-3">
                {featuredPost && (
                  <BlurFade inView>
                    <BlogPostCard post={featuredPost} featured />
                  </BlurFade>
                )}
                {secondaryPosts.map((post, idx) => (
                  <BlurFade key={post.id} delay={idx * 0.1} inView>
                    <BlogPostCard post={post} />
                  </BlurFade>
                ))}
              </div>
            )}

            {/* Mobile "View All" link */}
            <div className="mt-10 text-center md:hidden">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-ieee-blue hover:underline"
              >
                View All Posts{' '}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Section 6: CTA Banner ── */}
        <section
          aria-labelledby="cta-heading"
          className="px-4 py-16 md:px-10 md:py-24"
        >
          <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[3rem] bg-ieee-blue p-12 text-center text-white shadow-2xl md:p-24">
            {/* Decorative blobs */}
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 h-96 w-96 -translate-y-1/2 translate-x-1/2 rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-64 w-64 -translate-x-1/2 translate-y-1/2 rounded-full bg-ieee-navy/20 blur-3xl"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <BlurFade inView>
                <h2
                  id="cta-heading"
                  className="mb-6 font-display text-4xl font-black tracking-tight md:text-6xl"
                >
                  Ready to make an impact?
                </h2>
              </BlurFade>
              <BlurFade inView delay={0.1}>
                <p className="mb-12 text-lg text-white/80 md:text-xl">
                  Join IEEE and connect with a global community of technologists
                  advancing humanity through innovation.
                </p>
              </BlurFade>
              <BlurFade inView delay={0.2}>
                <div className="flex flex-col justify-center gap-6 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    className="rounded-full bg-white px-12 py-5 text-xs font-black uppercase tracking-[0.2em] text-ieee-blue shadow-xl transition-all hover:bg-ieee-navy hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ieee-blue"
                  >
                    <Link to="/contact">Join Our Chapter</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="rounded-full border-2 border-white/40 bg-transparent px-12 py-5 text-xs font-black uppercase tracking-[0.2em] text-white transition-all hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ieee-blue"
                  >
                    <Link to="/contact">Get In Touch</Link>
                  </Button>
                </div>
              </BlurFade>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}

export default HomePage;