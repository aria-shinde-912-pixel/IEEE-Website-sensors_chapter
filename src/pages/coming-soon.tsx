import { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Wifi } from 'lucide-react';

// ─── Particle network canvas ───────────────────────────────────────────────────
function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    type P = { x: number; y: number; r: number; vx: number; vy: number; alpha: number; pulse: number };
    const COUNT = 65;
    const pts: P[] = Array.from({ length: COUNT }, () => ({
      x:     Math.random() * 1200,
      y:     Math.random() * 700,
      r:     Math.random() * 2 + 0.6,
      vx:    (Math.random() - 0.5) * 0.35,
      vy:    (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.45 + 0.1,
      pulse: Math.random() * Math.PI * 2,
    }));

    let t = 0;
    const draw = () => {
      t += 0.01;
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < COUNT; i++) {
        for (let j = i + 1; j < COUNT; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d = Math.hypot(dx, dy);
          if (d < 140) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,98,155,${0.2 * (1 - d / 140)})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        const pulse = 0.65 + 0.35 * Math.sin(t * 1.8 + p.pulse);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,150,210,${p.alpha * pulse})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => { ro.disconnect(); cancelAnimationFrame(animId); };
  }, []);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
}

// ─── Animated circuit SVG ──────────────────────────────────────────────────────
function CircuitLine({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 320 60"
      fill="none"
      className={`w-72 md:w-96 opacity-60 ${flip ? 'rotate-180' : ''}`}
      aria-hidden
    >
      <motion.path
        d="M0 30 H55 L75 10 H145 L165 30 H235 L255 50 H320"
        stroke="url(#cg)"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.4, ease: 'easeInOut', delay: 0.4 }}
      />
      {[{ cx: 75, cy: 10 }, { cx: 165, cy: 30 }, { cx: 255, cy: 50 }].map(({ cx, cy }) => (
        <motion.circle
          key={cx}
          cx={cx} cy={cy} r="4"
          fill="#00629b"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: [0, 1, 0.7] }}
          transition={{ delay: cx / 180, duration: 0.5 }}
        />
      ))}
      <defs>
        <linearGradient id="cg" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#00629b" stopOpacity="0" />
          <stop offset="45%"  stopColor="#00629b" />
          <stop offset="100%" stopColor="#00b4d8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// ─── Cycling word ticker ───────────────────────────────────────────────────────
const WORDS = ['Innovation', 'Engineering', 'Technology', 'Research', 'Leadership', 'Networking', 'Excellence'];

function WordTicker() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % WORDS.length), 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-block overflow-hidden align-bottom" style={{ minWidth: 220 }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={idx}
          initial={{ y: 44, opacity: 0 }}
          animate={{ y: 0,  opacity: 1 }}
          exit={{    y: -44, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="block bg-clip-text text-transparent"
          style={{ backgroundImage: 'linear-gradient(135deg, #00b4d8 0%, #00629b 50%, #90e0ef 100%)' }}
        >
          {WORDS[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// ─── Feature pills ─────────────────────────────────────────────────────────────
const FEATURES = [
  { icon: Zap,  label: 'Events Hub'      },
  { icon: Wifi, label: 'Blog & Insights' },
  { icon: Zap,  label: 'Leadership Team' },
  { icon: Wifi, label: 'Join IEEE'       },
  { icon: Zap,  label: 'Live Search'     },
  { icon: Wifi, label: 'Dark Mode'       },
];

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function ComingSoonPage() {

  return (
    <>
      <Helmet>
        <title>Coming Soon — IEEE Student Chapter</title>
        <meta name="description" content="The new IEEE Student Chapter website is coming soon. Sign up to be notified at launch." />
        <meta name="robots" content="noindex" />
      </Helmet>

      {/* Full-height hero section sitting inside the shared layout's <main> */}
      <section
        className="relative flex min-h-[calc(100vh-theme(spacing.40))] flex-col items-center justify-center overflow-hidden px-4 py-20 text-center"
        style={{
          background:
            'radial-gradient(ellipse 90% 55% at 50% 0%, rgba(0,98,155,0.28) 0%, transparent 65%),' +
            'linear-gradient(160deg, #000e1a 0%, #002855 55%, #001422 100%)',
        }}
        aria-labelledby="cs-heading"
      >
        {/* Glow blobs */}
        <div aria-hidden className="pointer-events-none absolute -left-48 top-1/4  h-[450px] w-[450px] rounded-full bg-ieee-blue/18 blur-[140px]" />
        <div aria-hidden className="pointer-events-none absolute -right-48 bottom-1/4 h-[380px] w-[380px] rounded-full bg-cyan-400/8  blur-[130px]" />

        {/* Particle canvas */}
        <ParticleCanvas />

        {/* ── Content ── */}
        <div className="relative z-10 flex flex-col items-center">

          {/* Upper circuit line */}
          <div className="mb-6">
            <CircuitLine />
          </div>

          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-ieee-blue/30 bg-ieee-blue/10 px-5 py-2 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-300">
              Under Construction
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            id="cs-heading"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0  }}
            transition={{ delay: 0.22, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 text-5xl font-black leading-[1.06] tracking-tight text-white md:text-6xl lg:text-7xl"
          >
            Advancing <WordTicker />
            <br />
            <span className="mt-1 block text-3xl font-extrabold text-white/55 md:text-4xl lg:text-5xl">
              for Humanity
            </span>
          </motion.h1>

          {/* Sub-text */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0  }}
            transition={{ delay: 0.36, duration: 0.6 }}
            className="mb-8 max-w-lg text-base leading-relaxed text-white/50 md:text-lg"
          >
            We&rsquo;re designing a brand-new IEEE Student Chapter website — packed with events,
            insights, and opportunities. Something exciting is on the way.
          </motion.p>

          {/* Lower circuit (flipped) */}
          <div className="mb-10">
            <CircuitLine flip />
          </div>

          {/* Email form
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0  }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="w-full max-w-md"
          >
            <AnimatePresence mode="wait">
              {status !== 'success' ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-3 sm:flex-row"
                  aria-label="Notify me when we launch"
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="relative flex-1">
                    <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" aria-hidden />
                    <input
                      id="notify-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      aria-label="Email address"
                      className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-10 pr-4 text-sm text-white placeholder:text-white/25 backdrop-blur-sm transition focus:border-ieee-blue/60 focus:outline-none focus:ring-2 focus:ring-ieee-blue/40"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-ieee-blue px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-ieee-blue/30 transition-all hover:bg-ieee-blue/90 hover:shadow-xl hover:shadow-ieee-blue/40 active:scale-95 disabled:opacity-60"
                  >
                    {status === 'loading' ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Saving…
                      </>
                    ) : (
                      <>Notify me <ArrowRight className="h-4 w-4" aria-hidden /></>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  role="status"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  className="flex items-center justify-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 px-6 py-4 text-sm text-green-300 backdrop-blur-sm"
                >
                  <CheckCircle className="h-5 w-5 shrink-0" aria-hidden />
                  <span>
                    <strong className="font-bold">You&rsquo;re on the list!</strong>{' '}
                    We&rsquo;ll email you the moment we launch.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
            <p className="mt-3 text-[11px] text-white/20">No spam — ever. Unsubscribe at any time.</p>
          </motion.div> */}

          {/* Feature pills */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0  }}
            transition={{ delay: 0.66, duration: 0.6 }}
            className="mt-12 flex flex-wrap justify-center gap-3"
            aria-label="Features coming soon"
          >
            {FEATURES.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.68 + i * 0.07 }}
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/40 backdrop-blur-sm"
              >
                <Icon className="h-3 w-3 text-cyan-400/70" aria-hidden />
                {label}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
