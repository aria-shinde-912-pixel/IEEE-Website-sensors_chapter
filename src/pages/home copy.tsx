// ─── Imports ──────────────────────────────────────────────────────────────────
import React, { useEffect, useRef, useMemo, memo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

// shadcn/ui
import { Button } from '@/components/ui/button';
import { Card, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';

// MagicUI (located in ui/)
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
} from 'lucide-react';

// Types & hooks
import { usePayload } from '@/hooks/usePayload';
import type { 
  PayloadEvent, 
  PayloadBlogPost, 
  PayloadListResponse 
} from '@/types/payload';

// ─── Module-level constants ───────────────────────────────────────────────────
const EVENTS_ENDPOINT = '/api/events?where[_status][equals]=published&sort=-eventDate&limit=3&depth=1';
const BLOG_ENDPOINT = '/api/blog-posts?where[_status][equals]=published&sort=-publishedDate&limit=2&depth=1';

const SECTION_PADDING = 'py-16 md:py-24';
const CONTAINER_CLASS = 'mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-16';
const CARD_IMAGE_CLASS = 'aspect-video w-full rounded-t-lg object-cover';

const STATS_DATA = [
  { id: 'members', label: 'MEMBERS', value: 420, suffix: '+', icon: Users },
  { id: 'events', label: 'EVENTS', value: 40, suffix: '+', icon: Calendar },
  { id: 'years', label: 'YEARS', value: 12, suffix: '', icon: Award },
  { id: 'countries', label: 'COUNTRIES', value: 15, suffix: '', icon: Globe },
];

// Frame settings - frames should be in /public/frames/
const FRAME_COUNT = 192;
const FRAME_PATH_TEMPLATE = (index: number) => 
  `/frames/frame_${index.toString().padStart(6, '0')}.webp`;

// ─── Sub-components ───────────────────────────────────────────────────────────

const StorytellingHero = memo(function StorytellingHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef<boolean[]>([]);
  const setIsReady = useState(false)[1];

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    canvas.width = 1920;
    canvas.height = 1080;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Load first frame immediately for LCP
    const firstFrame = new Image();
    firstFrame.src = FRAME_PATH_TEMPLATE(0);
    firstFrame.onload = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(firstFrame, 0, 0, canvas.width, canvas.height);
      imagesRef.current[0] = firstFrame;
      loadedRef.current[0] = true;
      setIsReady(true);
    };
    firstFrame.onerror = () => {
      console.warn('Failed to load first frame. Ensure frames are in /public/frames/');
    };

    if (prefersReducedMotion) return;

    // Preload remaining frames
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

    // Defer preloading until after initial paint
    if (document.readyState === 'complete') {
      preloadImages();
    } else {
      window.addEventListener('load', preloadImages);
    }

    // Scroll scrubbing logic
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
        // Only draw if image exists, is complete, and successfully loaded
        if (imgToDraw && imgToDraw.complete && loadedRef.current[frameIndex] && imgToDraw.naturalWidth > 0) {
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
    <section id="story-hero" ref={containerRef} className="relative h-[300vh] bg-ieee-navy">
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        
        {/* Fallback for SEO / Screen Readers */}
        <img 
          src={FRAME_PATH_TEMPLATE(0)} 
          alt="Abstract 3D network expanding into a global grid representing IEEE's mission."
          className="sr-only" 
        />

        {/* Canvas for Animation */}
        <canvas 
          ref={canvasRef}
          id="hero-canvas" 
          role="img" 
          aria-label="3D animation of a technological spark expanding into a global network."
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />

        {/* Foreground UI Overlay */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col items-start justify-center px-4 sm:px-6 md:px-8 lg:px-16">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-6 border-ieee-teal bg-ieee-navy/50 text-ieee-teal uppercase tracking-wider backdrop-blur-sm">
              Advancing Technology For Humanity
            </Badge>
            
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-left text-4xl font-bold leading-tight text-white drop-shadow-lg md:text-6xl lg:text-7xl"
            >
              Advancing Technology for Humanity
            </motion.h1>
            
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90 drop-shadow-md md:text-xl">
              Empowering the next generation of engineers through hands-on research, global networking, and technical excellence.
            </p>
            
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="min-w-[160px] bg-ieee-blue text-white hover:bg-ieee-blue/90">
                <Link to="/events">
                  Explore Events <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="min-w-[160px] border-white bg-transparent text-white backdrop-blur-sm hover:bg-white hover:text-ieee-navy">
                <Link to="/about">
                  Learn About Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

const StatItem = memo(function StatItem({ 
  icon: Icon, 
  value, 
  label, 
  suffix 
}: { 
  icon: React.ElementType; 
  value: number; 
  label: string; 
  suffix: string; 
}) {
  return (
    <div className="flex flex-col items-center text-center text-white">
      <div className="mb-2 flex items-center gap-2 text-ieee-teal">
        <Icon className="h-5 w-5" aria-hidden="true" />
        <span className="text-sm font-semibold uppercase tracking-wider">{label}</span>
      </div>
      <div className="flex items-center text-4xl font-bold md:text-5xl">
        <NumberTicker value={value} className="text-white" />
        <span>{suffix}</span>
      </div>
    </div>
  );
});

const EventCard = memo(function EventCard({ event }: { event: PayloadEvent }) {
  const eventDateObj = new Date(event.eventDate);
  const day = eventDateObj.toLocaleDateString('en-US', { day: '2-digit' });
  const month = eventDateObj.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const year = eventDateObj.getFullYear();

  return (
    <Card className="group flex h-full flex-col overflow-hidden border-ieee-light shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="relative">
        <img 
          src={event.featuredImage?.sizes?.card?.url || event.featuredImage?.url || '/placeholder-event.jpg'} 
          alt={event.featuredImage?.altText || `Promotional image for ${event.title}`}
          className={CARD_IMAGE_CLASS}
          loading="lazy"
        />
        <div className="absolute left-4 top-4">
          <Badge className="bg-ieee-teal text-xs uppercase tracking-wider text-white hover:bg-ieee-teal">
            {event.category}
          </Badge>
        </div>
      </div>
      <CardHeader className="flex-grow">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-ieee-gray">
          <span>{day} {month} {year}</span>
          <span className="h-1 w-1 rounded-full bg-ieee-gray" />
          <span className="truncate">{event.location}</span>
        </div>
        <h3 className="text-xl font-bold leading-snug text-ieee-navy transition-colors group-hover:text-ieee-blue">
          {event.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ieee-gray">
          {event.excerpt}
        </p>
      </CardHeader>
      <CardFooter className="pt-0">
        <Button asChild variant="outline" className="w-full border-ieee-light text-ieee-navy hover:bg-ieee-light hover:text-ieee-blue">
          <Link to={`/events/${event.slug}`}>
            Register Now
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
});

const BlogPostCard = memo(function BlogPostCard({ post }: { post: PayloadBlogPost }) {
  const dateStr = new Date(post.publishedDate).toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).toUpperCase();

  return (
    <Card className="group flex h-full flex-col overflow-hidden border-ieee-light shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="relative">
        <img 
          src={post.featuredImage?.sizes?.card?.url || post.featuredImage?.url || '/placeholder-blog.jpg'} 
          alt={post.featuredImage?.altText || `Featured image for ${post.title}`}
          className={CARD_IMAGE_CLASS}
          loading="lazy"
        />
        <div className="absolute left-4 top-4">
          <Badge className="bg-ieee-blue text-xs uppercase tracking-wider text-white hover:bg-ieee-blue">
            {post.category.replace('-', ' ')}
          </Badge>
        </div>
      </div>
      <CardHeader className="flex-grow">
        <h3 className="mb-3 text-xl font-bold leading-snug text-ieee-navy transition-colors group-hover:text-ieee-blue">
          {post.title}
        </h3>
        <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-ieee-gray">
          {post.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-ieee-light pt-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8 border border-ieee-light">
              <AvatarImage src={post.author?.photo?.sizes?.avatar?.url || post.author?.photo?.url} alt="" />
              <AvatarFallback className="bg-ieee-light text-xs text-ieee-navy">
                {post.author?.name?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-wider text-ieee-navy">{post.author?.name}</span>
              <span className="text-xs text-ieee-gray">{dateStr}</span>
            </div>
          </div>
          <Button asChild variant="ghost" size="icon" className="h-8 w-8 rounded-full text-ieee-blue hover:bg-ieee-light" aria-label={`Read full story about ${post.title}`}>
            <Link to={`/blog/${post.slug}`}>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardHeader>
    </Card>
  );
});

// ─── Page Component ───────────────────────────────────────────────────────────

function HomePage() {
  // Hooks
  const { 
    data: eventsData, 
    loading: eventsLoading, 
    error: eventsError 
  } = usePayload<PayloadListResponse<PayloadEvent>>(EVENTS_ENDPOINT);

  const { 
    data: blogData, 
    loading: blogLoading, 
    error: blogError 
  } = usePayload<PayloadListResponse<PayloadBlogPost>>(BLOG_ENDPOINT);

  // Derived data
  const upcomingEvents = useMemo(() => eventsData?.docs ?? [], [eventsData]);
  const recentPosts = useMemo(() => blogData?.docs ?? [], [blogData]);

  return (
    <>
      <Helmet>
        <title>IEEE Student Chapter — Advancing Technology for Humanity</title>
        <meta name="description" content="IEEE Student Chapter: advancing technology through events, workshops, and community for students." />
        <link rel="canonical" href={`${import.meta.env.VITE_SITE_URL}/`} />
        <meta name="robots" content="index,follow" />
        <meta property="og:title" content="IEEE Student Chapter — Advancing Technology for Humanity" />
        <meta property="og:description" content="IEEE Student Chapter: advancing technology through events, workshops, and community for students." />
        <meta property="og:type" content="website" />
      </Helmet>

      <main id="main-content">
        
        {/* Section 1: 3D Storytelling Hero */}
        <StorytellingHero />

        {/* Section 2: Stats Band */}
        <section className="relative z-20 border-t border-white/10 bg-ieee-navy py-12">
          <div className={CONTAINER_CLASS}>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
              {STATS_DATA.map((stat) => (
                <StatItem 
                  key={stat.id}
                  icon={stat.icon}
                  value={stat.value}
                  label={stat.label}
                  suffix={stat.suffix}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Upcoming Events */}
        <section className={`bg-white ${SECTION_PADDING}`}>
          <div className={CONTAINER_CLASS}>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-3xl font-bold text-ieee-navy md:text-4xl">Upcoming events</h2>
                <p className="mt-2 max-w-2xl text-ieee-gray">
                  Immersive workshops, technical seminars, and networking sessions designed for future innovators.
                </p>
              </div>
              <Link to="/events" className="flex items-center whitespace-nowrap text-sm font-semibold uppercase tracking-wider text-ieee-blue hover:underline">
                View All Events <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            {eventsLoading && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-[400px] w-full rounded-lg bg-ieee-light" />
                ))}
              </div>
            )}

            {eventsError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>Failed to load upcoming events. Please try again later.</AlertDescription>
              </Alert>
            )}

            {!eventsLoading && !eventsError && upcomingEvents.length === 0 && (
              <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-ieee-light bg-ieee-light/30 py-16 text-ieee-gray">
                <Calendar className="mb-4 h-12 w-12 opacity-40" />
                <p className="text-lg font-semibold text-ieee-navy">No upcoming events</p>
                <p className="mt-2 text-sm">Check back soon for new workshops and seminars.</p>
              </div>
            )}

            {!eventsLoading && !eventsError && upcomingEvents.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {upcomingEvents.map((event, idx) => (
                  <BlurFade key={event.id} delay={idx * 0.1} inView>
                    <EventCard event={event} />
                  </BlurFade>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 4: About Preview */}
        <section className={`bg-ieee-light ${SECTION_PADDING}`}>
          <div className={CONTAINER_CLASS}>
            <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
              <div className="relative w-full lg:w-1/2">
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <img 
                    src="/assets/about-group-photo.jpg" 
                    alt="Members of the IEEE Student Chapter collaborating on a laptop in a library setting." 
                    className="aspect-[4/3] h-auto w-full object-cover"
                    loading="lazy"
                  />
                </div>
                {/* Floating Stats Badge */}
                <div className="absolute -bottom-6 -right-6 hidden rounded-xl border border-ieee-light bg-white p-6 shadow-lg sm:block">
                  <div className="mb-1 text-4xl font-bold text-ieee-blue">15+</div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-ieee-gray">Industry Partners</div>
                </div>
              </div>
              
              <div className="w-full lg:w-1/2">
                <h2 className="mb-6 text-3xl font-bold text-ieee-navy md:text-4xl">About our chapter</h2>
                <div className="space-y-4 leading-relaxed text-ieee-gray">
                  <p>
                    IEEE is the world's largest technical professional organization dedicated to advancing technology for the benefit of humanity. Our student chapter serves as the vital link between academic theory and industrial practice.
                  </p>
                  <p>
                    We provide our members with exclusive access to technical resources, professional development workshops, and a global network of innovators who are shaping the future of engineering.
                  </p>
                </div>
                
                <div className="my-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-ieee-navy">
                    <div className="h-2 w-2 rounded-full bg-ieee-teal" /> Innovation
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-ieee-navy">
                    <div className="h-2 w-2 rounded-full bg-ieee-blue" /> Community
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-ieee-navy">
                    <div className="h-2 w-2 rounded-full bg-ieee-orange" /> Mentorship
                  </div>
                </div>

                <Button asChild size="lg" className="bg-ieee-navy text-white hover:bg-ieee-blue">
                  <Link to="/team">
                    Meet Our Team
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Latest from Our Blog */}
        <section className={`bg-white ${SECTION_PADDING}`}>
          <div className={CONTAINER_CLASS}>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-3xl font-bold text-ieee-navy md:text-4xl">Latest from our blog</h2>
                <p className="mt-2 max-w-2xl text-ieee-gray">
                  Deep dives into technology, event recaps, and member success stories.
                </p>
              </div>
              <Link to="/blog" className="flex items-center whitespace-nowrap text-sm font-semibold uppercase tracking-wider text-ieee-blue hover:underline">
                View All Posts <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            {blogLoading && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {Array.from({ length: 2 }).map((_, i) => (
                  <Skeleton key={i} className="h-[400px] w-full rounded-lg bg-ieee-light" />
                ))}
              </div>
            )}

            {blogError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>Failed to load recent blog posts.</AlertDescription>
              </Alert>
            )}

            {!blogLoading && !blogError && recentPosts.length === 0 && (
              <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-ieee-light bg-ieee-light/30 py-16 text-ieee-gray">
                <BookOpen className="mb-4 h-12 w-12 opacity-40" />
                <p className="text-lg font-semibold text-ieee-navy">No posts published yet</p>
              </div>
            )}

            {!blogLoading && !blogError && recentPosts.length > 0 && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {recentPosts.map((post, idx) => (
                  <BlurFade key={post.id} delay={idx * 0.1} inView>
                    <BlogPostCard post={post} />
                  </BlurFade>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 6: CTA Banner */}
        <section className="px-4 py-16 md:py-24">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-ieee-blue shadow-2xl">
            {/* Decorative background elements */}
            <div className="absolute right-0 top-0 h-64 w-64 -translate-y-1/2 translate-x-1/3 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-64 w-64 -translate-x-1/3 translate-y-1/2 rounded-full bg-ieee-teal/20 blur-3xl" />
            
            <div className="relative z-10 flex flex-col items-center px-6 py-16 text-center md:py-20">
              <h2 className="mb-6 text-3xl font-bold text-white md:text-5xl">
                Ready to make an impact?
              </h2>
              <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl">
                Join IEEE and connect with a global community of technologists advancing humanity through innovation.
              </p>
              <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
                <Button asChild size="lg" className="w-full min-w-[180px] bg-white text-ieee-blue hover:bg-ieee-light sm:w-auto">
                  <Link to="/contact">
                    Join Our Chapter
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full min-w-[180px] border-white bg-transparent text-white hover:bg-white hover:text-ieee-navy sm:w-auto">
                  <Link to="/contact">
                    Get In Touch
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}

export default HomePage;