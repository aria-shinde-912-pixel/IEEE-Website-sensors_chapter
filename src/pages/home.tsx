import { useEffect, useRef, useState, memo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { NumberTicker } from '@/components/ui/number-ticker';
import { Separator } from '@/components/ui/separator';
import {
  Users,
  Calendar,
  Award,
  Globe,
  ArrowRight,
  Zap,
  GraduationCap,
  ArrowUpRight,
} from 'lucide-react';

// ─── Constants ────────────────────────────────────────────────────────────────

const FRAME_COUNT = 101; // total frames packed into frames.bin
const FRAMES_BIN_URL = '/frames.bin';

const HERO_FALLBACK_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCeMWXR3uvQNgHB1bYxsD61GJcbIfbQ1BBRQBK2nobIzaljhVrbjtm1UbeVBJwsXjlTdu-ceUbVno3acIROLd_ceeS5Mkgz67EjnX3l0OxsMaa468m99QEIotii7EQ9NDoW6lMf0x0w-btqDY1cs04DU1eFloGBeBZc3D8dkjfNSiF557tG2VS8MmTbtvYyiLWWIjMUbtunQMYvAZDyDQMepf0cQWfv5mClvch1Re3aFDy71fdbuGq439KdIOERYNmk0mymITeWQ5s';

const STATS = [
  { id: 'members', label: 'Members', value: 420, suffix: '+', icon: Users },
  { id: 'events', label: 'Events', value: 40, suffix: '+', icon: Calendar },
  { id: 'years', label: 'Years Active', value: 12, suffix: '', icon: Award },
  { id: 'countries', label: 'Countries', value: 15, suffix: '', icon: Globe },
];

const EVENTS = [
  {
    id: 1,
    category: 'Workshop',
    date: '15 OCT 2024',
    location: 'Engineering Hall',
    title: 'Mastering Python for Modern Robotics',
    excerpt:
      'Learn to build advanced control systems using Python. From sensor integration to motion planning, this hands-on workshop covers the essentials.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBLKi0I8IitFZK7cbiI9wmQY3jz1XBPkL3vviIz1O4YgSaZTyy__X_77LeL7veWyqzcGUwdCpxjOlXh0Js3cc3WTsbrINXRoEbqPXSGRZX9K74ZDd0GUEP0sTA1VruLUYigrG9dWCJQDNBHeDj6ZsRmTzLZQFpjm9dRPLZqc_XRM7voDCywKiTqiAmEFMvP3fS9iT9d2IQG5fU-IVcRSRwp5Zu0BReZgkB8QpUB3E4HZfKm-PvcXK6um4d0cn_vFsCgfMEcrpdQjW0',
    imageAlt: 'Python Workshop',
    featured: true,
    slug: 'mastering-python-robotics',
  },
  {
    id: 2,
    category: 'Guest Lecture',
    date: '22 OCT 2024',
    location: 'Virtual Session',
    title: 'Future of AI in Power Systems',
    excerpt: 'Exploring AI-driven advancements in modern power grid management.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJLF0u5alh159khthkg69BQPVSiaTGCpFM58xUj4fS36KSFHf6_pP7TI3ZukkAicPTxtzMxOS5qR3cf9uZ-z9ZuXG-h-5Le12f1ktdqFmSHquRJE0M1kA82aG8zrmgr-2rsFakCtYp2eBsaIJ6SjIHjwnq4xKFHTFX8e1C3hiA52BAOJgz4kKzcAwJDv0nrKwMUFXDxH3f4IJ3lgxtuJpyjCitYPLWnQZtV7CFwnfZPemcsJ7EYSlGO7suACC8wFykuXY5UYM1g0k',
    imageAlt: 'AI Guest Lecture',
    featured: false,
    slug: 'future-ai-power-systems',
  },
  {
    id: 3,
    category: 'Networking',
    date: '05 NOV 2024',
    location: 'Ballroom',
    title: 'Industry Night with Recruiters',
    excerpt: 'Connect with top engineering firms and explore career opportunities.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB6aC4hqJzMwmtik2_IQtjqNQvdoWrdnP0Q0iRkfDtMfLteScHPF9WnjzhH3JVlnpjo7fRmPlNvkkyHY6oo9Uo1PmyceC_xl8SFuSJ2IopW7b5BjL9WEsYPMp4e1BTYtmHwVzzB6nI0J5ErcyoP7P2pTZLfqoU78UHAptQCxIHhUjT1yFIWGR8Wo6erK0sC3OWNBHbLQ_UQJcu3NnkxDT-YvUVpLky0x754aA10fmE7jfOxzyuWi_LQ4A1zGI_dYZdwElrBsh-UJWg',
    imageAlt: 'Industry Networking',
    featured: false,
    slug: 'industry-night-recruiters',
  },
];

const BLOG_POSTS = [
  {
    id: 1,
    category: 'Event Recap',
    slug: 'hackathon-winners',
    title: 'Annual Hackathon Winners Announced: Shaping Sustainable Cities',
    excerpt:
      'This year\'s "Hack for Good" brought together over 150 students to solve local community challenges. Team "SolarSave" took the grand prize with their innovative energy monitoring solution that reduces household waste by 30%.',
    date: '28 SEP 2024',
    author: 'Sarah Chen',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAMLq_cy-wHldyne_JMoIEUh7joClhAS_jK6MQPlZOT_vK_dFPk1Ea7289SS2V3k0f_c3pEGJS5E1UhzWBbtIY-YwMwogmH0-bo-N-8FcPlJI7aUni2R0qQZ2DkeVurw8X1vrHS7grIrVDg9b7O_IJ6zS9fXBEwLszG8IiWEB3VyPIu0U8q22JVWAYYSyF8rp3BueA0YyJqlP8SqHNpkbkfMAxEabRtXbEu2G6aiBfd9bVMvesvPakaAkZYoE8JkKoSKx1ahzjqphk',
    imageAlt: 'Hardware circuit board',
    featured: true,
  },
  {
    id: 2,
    category: 'Interview',
    slug: 'interview-davis',
    title: 'Sustainable Tech: A Chat with Prof. Davis',
    excerpt:
      'We sat down with Dr. Davis from the Electrical Engineering department to discuss the future of renewable energy grids and what role students can play in the upcoming green revolution.',
    date: '15 SEP 2024',
    author: 'James Wu',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBG0yclMDTsOjM_19fITp3JDMngAHYuB5Z_W4fKwQpBprx5lE45fheqDTE0lE2uNBFeac89BFKdhMyB4PLen6tKhJGQ14wiJcSBXZav_2KYgCXHSeQCttxvP8OO41HzfUTWiQySmULUr958F9i4JY-obdx7XkoCbiBPaFwtO4B20eOK2DGHp2tJSyP_IKZ2gnkoZ6ncJmQVP0xb2WJuARFZZuKohYKbJ1uKUU75IMDFF2QoJ2vxgT-P5zmsshE9fIYPvnzUUFS6CE0',
    imageAlt: 'Sustainable technology project',
    featured: false,
  },
];

// ─── Hero with scroll-scrubbed canvas animation ───────────────────────────────

const StorytellingHero = memo(function StorytellingHero() {
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  // Store ImageBitmap frames — created from the single binary bundle
  const bitmapsRef   = useRef<(ImageBitmap | null)[]>([]);
  const [framesAvailable, setFramesAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    const canvas    = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width  = 1920;
    canvas.height = 1080;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let aborted = false;

    /**
     * Single fetch('/frames.bin') loads ALL frames in ONE HTTP request.
     *
     * Binary layout (written by scripts/pack-frames.mjs):
     *   Bytes 0..3          : uint32 LE — frame count (N)
     *   Bytes 4..(4+N*4-1)  : uint32 LE offsets, one per frame,
     *                          relative to the end of the index block
     *   Bytes (4+N*4)..end  : raw WebP data, frames back-to-back
     */
    const loadAllFrames = async () => {
      try {
        const response = await fetch(FRAMES_BIN_URL);
        if (!response.ok) throw new Error(`frames.bin: HTTP ${response.status}`);

        const buffer = await response.arrayBuffer();
        if (aborted) return;

        const view       = new DataView(buffer);
        const frameCount = view.getUint32(0, /* LE */ true);
        const dataStart  = 4 + frameCount * 4; // byte where WebP data begins

        // Draw frame 0 immediately so the canvas isn't blank
        const getFrameBytes = (idx: number): ArrayBuffer => {
          const offset = view.getUint32(4 + idx * 4, true);
          const nextOffset =
            idx + 1 < frameCount
              ? view.getUint32(4 + (idx + 1) * 4, true)
              : buffer.byteLength - dataStart;
          // .slice() returns a plain ArrayBuffer (not SharedArrayBuffer),
          // which satisfies the Blob constructor's BlobPart type.
          return buffer.slice(dataStart + offset, dataStart + nextOffset);
        };

        // Show frame 0 as soon as possible
        const firstBitmap = await createImageBitmap(
          new Blob([getFrameBytes(0)], { type: 'image/webp' })
        );
        if (aborted) { firstBitmap.close(); return; }
        bitmapsRef.current[0] = firstBitmap;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(firstBitmap, 0, 0, canvas.width, canvas.height);
        setFramesAvailable(true);

        if (prefersReducedMotion) return;

        // Decode the remaining frames sequentially to avoid blocking the main
        // thread — createImageBitmap runs off-thread.
        for (let i = 1; i < frameCount; i++) {
          if (aborted) return;
          const bitmap = await createImageBitmap(
            new Blob([getFrameBytes(i)], { type: 'image/webp' })
          );
          if (aborted) { bitmap.close(); return; }
          bitmapsRef.current[i] = bitmap;
        }
      } catch (err) {
        console.warn('[Hero] frames.bin load failed, showing fallback.', err);
        setFramesAvailable(false);
      }
    };

    loadAllFrames();

    // ── Scroll handler — unchanged logic, just reads bitmapsRef ──
    const handleScroll = () => {
      const rect           = container.getBoundingClientRect();
      const sectionHeight  = rect.height - window.innerHeight;
      let scrollProgress   = -rect.top / sectionHeight;
      scrollProgress       = Math.max(0, Math.min(1, scrollProgress));
      const frameIndex     = Math.min(
        FRAME_COUNT - 1,
        Math.floor(scrollProgress * FRAME_COUNT)
      );
      requestAnimationFrame(() => {
        const bmp = bitmapsRef.current[frameIndex];
        if (bmp) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      aborted = true;
      window.removeEventListener('scroll', handleScroll);
      // Release GPU memory held by ImageBitmaps
      bitmapsRef.current.forEach((bmp) => bmp?.close());
      bitmapsRef.current = [];
    };
  }, []);

  return (
    <section
      id="story-hero"
      ref={containerRef}
      aria-label="Hero section"
      className="relative h-[300vh]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">

        {/* SEO-only first frame reference */}
        <img
          src="/frames/frame_000000.webp"
          alt="Abstract 3D network expanding into a global grid representing IEEE's mission."
          className="sr-only"
        />

        {/* Canvas animation */}
        <canvas
          ref={canvasRef}
          id="hero-canvas"
          role="img"
          aria-label="3D animation of a technological spark expanding into a global network."
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            framesAvailable ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Fallback static hero */}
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
            </motion.div>
          )}
        </AnimatePresence>

        {/* Directional gradient — dark on left where text sits, fades right */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(0,40,85,0.97) 0%, rgba(0,40,85,0.85) 30%, rgba(0,40,85,0.45) 60%, rgba(0,40,85,0.05) 100%)',
          }}
        />

        {/* Bottom fade so stats band blends in */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{
            background: 'linear-gradient(to bottom, transparent, rgba(0,40,85,0.6))',
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 md:px-10">
          <div className="max-w-3xl">

            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 animate-pulse rounded-full bg-ieee-blue"
              />
              Advancing Technology for Humanity
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mb-8 font-display text-5xl leading-[1.05] tracking-tight text-white drop-shadow-2xl md:text-8xl"
            >
              <span className="bg-gradient-to-r from-blue-300 to-white bg-clip-text text-transparent">
              Advancing <br />
                Technology
              
              <br />
              for Humanity
              </span>{' '}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-12 max-w-xl text-lg font-light leading-relaxed text-white/90 drop-shadow-md md:text-2xl"
            >
              Empowering the next generation of engineers through hands-on
              research, global networking, and technical excellence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col gap-5 sm:flex-row"
            >
              <Link
                to="/events"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ieee-blue px-10 py-5 text-xs font-bold uppercase tracking-widest text-white shadow-2xl transition-all duration-300 hover:bg-white hover:text-ieee-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ieee-navy"
              >
                Explore Events <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-10 py-5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ieee-navy"
              >
                Learn About Us
              </Link>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
});

// ─── Page ─────────────────────────────────────────────────────────────────────

function HomePage() {
  return (
    <>
      <Helmet>
        <title>IEEE Student Chapter — Advancing Technology for Humanity</title>
        <meta
          name="description"
          content="IEEE Student Chapter: advancing technology through events, workshops, and community for students at our university. Join our global network of innovators."
        />
        <link rel="canonical" href={`${import.meta.env.VITE_SITE_URL ?? ''}/`} />
        <meta name="robots" content="index,follow" />
        <meta property="og:title" content="IEEE Student Chapter — Advancing Technology for Humanity" />
        <meta
          property="og:description"
          content="IEEE Student Chapter: advancing technology through events, workshops, and community for students."
        />
        <meta property="og:type" content="website" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;700;900&family=Open+Sans:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </Helmet>

      {/* ── Main Content ── */}
      <div>

        {/* Section 1 — Scroll-scrubbed canvas hero */}
        <StorytellingHero />

        {/* Section 2 — Stats Band */}
        <div className="bg-ieee-navy py-12 text-white">
          <div className="mx-auto max-w-[1440px] px-4 md:px-10">
            <div className="grid grid-cols-2 items-center gap-12 md:grid-cols-4 md:gap-4">
              {STATS.map(({ id, label, value, suffix, icon: Icon }) => (
                <div key={id} className="flex flex-col items-center md:items-start">
                  <div className="mb-1 flex items-center gap-2 text-ieee-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-widest">{label}</span>
                  </div>
                  <div
                    aria-label={`${value}${suffix} ${label}`}
                    className="flex items-end font-display text-4xl font-black tracking-tighter md:text-5xl"
                  >
                    <NumberTicker value={value} className="text-white" />
                    <span aria-hidden="true">{suffix}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 3 — Upcoming Events */}
        <section aria-labelledby="events-heading" className="mx-auto max-w-[1440px] px-4 py-24 md:px-10">
          {/* Header */}
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2
                id="events-heading"
                className="mb-4 font-display text-5xl font-black tracking-tight text-ieee-navy md:text-6xl"
              >
                Upcoming events
              </h2>
              <p className="text-lg leading-relaxed text-slate-500">
                Immersive workshops, technical seminars, and networking sessions designed for future innovators.
              </p>
            </div>
            <Link
              to="/events"
              className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-ieee-blue transition-all hover:gap-4"
            >
              View All Events <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Masonry grid */}
          <div className="grid grid-cols-12 gap-8">
            {/* Featured event */}
            <div className="col-span-12 lg:col-span-7">
              <article className="group relative h-[600px] overflow-hidden rounded-3xl bg-slate-900 shadow-2xl">
                <img
                  src={EVENTS[0].image}
                  alt={EVENTS[0].imageAlt}
                  className="h-full w-full object-cover opacity-80 transition-transform duration-1000 group-hover:scale-110"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ieee-navy via-ieee-navy/20 to-transparent" />
                <div className="absolute left-8 top-8">
                  <span className="rounded-full bg-ieee-blue px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white">
                    {EVENTS[0].category}
                  </span>
                </div>
                <div className="absolute bottom-12 left-12 right-12">
                  <div className="mb-4 flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-white/70">
                    <span>{EVENTS[0].date}</span>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/40" />
                    <span>{EVENTS[0].location}</span>
                  </div>
                  <h3 className="mb-6 font-display text-4xl font-black leading-tight text-white md:text-5xl">
                    {EVENTS[0].title}
                  </h3>
                  <p className="mb-8 line-clamp-2 max-w-xl text-lg text-white/70">
                    {EVENTS[0].excerpt}
                  </p>
                  <Link
                    to={`/events/${EVENTS[0].slug}`}
                    className="inline-block rounded-full bg-white px-10 py-4 text-xs font-black uppercase tracking-widest text-ieee-navy transition-colors hover:bg-ieee-blue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Register Now
                  </Link>
                </div>
              </article>
            </div>

            {/* Secondary events */}
            <div className="col-span-12 flex flex-col gap-8 lg:col-span-5">
              {EVENTS.slice(1).map((event) => (
                <article key={event.id} className="group relative h-[284px] overflow-hidden rounded-3xl bg-slate-900 shadow-xl">
                  <img
                    src={event.image}
                    alt={event.imageAlt}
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
                    <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/60">
                      <span>{event.date}</span>
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <Link
                    to={`/events/${event.slug}`}
                    className="absolute inset-0"
                    aria-label={`View details for ${event.title}`}
                  />
                </article>
              ))}
            </div>
          </div>
        </section>

        <Separator />

        {/* Section 4 — About Preview */}
        <section aria-labelledby="about-heading" className="bg-slate-50 py-32">
          <div className="mx-auto max-w-[1440px] px-4 md:px-10">
            <div className="flex flex-col items-center gap-20 lg:flex-row">
              {/* Image */}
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
                <div className="absolute -bottom-6 -right-6 z-20 hidden rounded-2xl border border-slate-100 bg-white p-8 shadow-xl md:block">
                  <span className="block font-display text-4xl font-black text-ieee-blue">15+</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    Industry Partners
                  </span>
                </div>
              </div>

              {/* Text */}
              <div className="w-full lg:w-1/2">
                <h2
                  id="about-heading"
                  className="mb-8 font-display text-4xl font-black leading-tight text-ieee-navy md:text-5xl"
                >
                  About our chapter
                </h2>
                <p className="mb-6 text-lg leading-relaxed text-slate-600">
                  IEEE is the world's largest technical professional organization dedicated to advancing
                  technology for the benefit of humanity. Our student chapter serves as the vital link
                  between academic theory and industrial practice.
                </p>
                <p className="mb-10 text-lg leading-relaxed text-slate-600">
                  We provide our members with exclusive access to technical resources, professional
                  development workshops, and a global network of innovators who are shaping the future
                  of engineering.
                </p>

                {/* Pill tags */}
                <div className="mb-12 flex flex-wrap gap-4">
                  {[
                    { icon: Zap, label: 'Innovation' },
                    { icon: Users, label: 'Community' },
                    { icon: GraduationCap, label: 'Mentorship' },
                  ].map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 rounded-full border border-slate-100 bg-white px-5 py-3 shadow-sm"
                    >
                      <Icon className="h-4 w-4 text-ieee-blue" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-700">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/team"
                  className="inline-block rounded-full bg-ieee-navy px-12 py-5 text-xs font-black uppercase tracking-widest text-white shadow-lg transition-all hover:bg-ieee-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ieee-blue focus-visible:ring-offset-2"
                >
                  Meet Our Team
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Separator />

        {/* Section 5 — Blog */}
        <section aria-labelledby="blog-heading" className="mx-auto max-w-[1440px] px-4 pb-32 pt-24 md:px-10">
          {/* Header */}
          <div className="mb-20 flex items-start justify-between">
            <div>
              <h2
                id="blog-heading"
                className="mb-4 font-display text-4xl font-black tracking-tight text-ieee-navy md:text-6xl"
              >
                Latest from our blog
              </h2>
              <p className="text-lg text-slate-500">
                Deep dives into technology, event recaps, and member success stories.
              </p>
            </div>
            <Link
              to="/blog"
              className="hidden items-center gap-2 text-xs font-black uppercase tracking-widest text-ieee-blue transition-all hover:gap-4 md:flex"
            >
              View All Posts <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Posts grid */}
          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 lg:grid-cols-3">
            {/* Featured post */}
            <article className="group lg:col-span-2">
              <div className="relative mb-8 h-[500px] overflow-hidden rounded-[2.5rem] shadow-xl">
                <img
                  src={BLOG_POSTS[0].image}
                  alt={BLOG_POSTS[0].imageAlt}
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-10 left-10 right-10">
                  <span className="mb-4 inline-block rounded-full bg-ieee-blue px-5 py-2 text-[10px] font-black uppercase tracking-widest text-white">
                    {BLOG_POSTS[0].category}
                  </span>
                  <h3 className="mb-6 font-display text-3xl font-black leading-tight text-white transition-colors group-hover:text-blue-200 md:text-5xl">
                    {BLOG_POSTS[0].title}
                  </h3>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 overflow-hidden rounded-full border border-white/20 bg-slate-200 flex items-center justify-center">
                        <Users className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-white/80">
                        {BLOG_POSTS[0].author}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-white/40">
                      {BLOG_POSTS[0].date}
                    </span>
                  </div>
                </div>
              </div>
              <p className="mb-8 max-w-3xl text-xl leading-relaxed text-slate-600">
                {BLOG_POSTS[0].excerpt}
              </p>
              <Link
                to={`/blog/${BLOG_POSTS[0].slug}`}
                aria-label={`Read full story about ${BLOG_POSTS[0].title}`}
                className="inline-flex items-center gap-2 border-b-2 border-ieee-blue pb-1 text-xs font-black uppercase tracking-widest text-ieee-navy transition-colors hover:text-ieee-blue"
              >
                Read Full Story <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>

            {/* Secondary post */}
            <article className="group">
              <div className="mb-6 h-[350px] overflow-hidden rounded-[2rem] shadow-lg">
                <img
                  src={BLOG_POSTS[1].image}
                  alt={BLOG_POSTS[1].imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="px-2">
                <span className="mb-3 block text-[10px] font-black uppercase tracking-widest text-ieee-blue">
                  {BLOG_POSTS[1].category}
                </span>
                <h3 className="mb-4 font-display text-2xl font-black leading-tight text-ieee-navy transition-colors group-hover:text-ieee-blue">
                  {BLOG_POSTS[1].title}
                </h3>
                <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-slate-500">
                  {BLOG_POSTS[1].excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    {BLOG_POSTS[1].date}
                  </span>
                  <Link
                    to={`/blog/${BLOG_POSTS[1].slug}`}
                    aria-label={`Read more about ${BLOG_POSTS[1].title}`}
                    className="text-ieee-blue transition-colors hover:text-ieee-navy"
                  >
                    <ArrowUpRight className="h-7 w-7" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* Mobile view all */}
          <div className="mt-10 text-center md:hidden">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-ieee-blue hover:underline"
            >
              View All Posts <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Section 6 — CTA Banner */}
        <section aria-labelledby="cta-heading" className="mx-auto max-w-[1440px] px-4 pb-24 md:px-10">
          <div className="relative overflow-hidden rounded-[3rem] bg-ieee-blue p-12 text-center text-white shadow-2xl md:p-24">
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
              <h2
                id="cta-heading"
                className="mb-6 font-display text-4xl font-black tracking-tight md:text-6xl"
              >
                Ready to make an impact?
              </h2>
              <p className="mb-12 text-lg text-white/80 md:text-xl">
                Join IEEE and connect with a global community of technologists advancing humanity
                through innovation.
              </p>
              <div className="flex flex-col justify-center gap-6 sm:flex-row">
                <Link
                  to="/contact"
                  className="rounded-full bg-white px-12 py-5 text-xs font-black uppercase tracking-[0.2em] text-ieee-blue shadow-xl transition-all hover:bg-ieee-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ieee-blue"
                >
                  Join Our Chapter
                </Link>
                <Link
                  to="/contact"
                  className="rounded-full border-2 border-white/40 bg-transparent px-12 py-5 text-xs font-black uppercase tracking-[0.2em] text-white transition-all hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ieee-blue"
                >
                  Get In Touch
                </Link>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}

export default HomePage;