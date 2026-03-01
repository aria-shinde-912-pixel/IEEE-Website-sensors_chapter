import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Mail, Linkedin } from 'lucide-react';
import { TEAM_SECTIONS, getMembersByTeam, getInitials } from '@/lib/members';
import type { TeamMember, TeamSection } from '@/lib/members';
import { useMemo, useState, useEffect, useRef } from 'react';

// ─── Photo loader ─────────────────────────────────────────────────────────────
// pfps.bin is NOT fetched on module load — it is deferred until the browser is
// idle (requestIdleCallback) so it never sits on the critical path.

const CACHE_BUST = '2026-03-01';

let photoCache: Record<string, string> | null = null;
let photoPromise: Promise<Record<string, string>> | null = null;
const photoListeners = new Set<() => void>();

function loadPhotos(): Promise<Record<string, string>> {
  if (photoCache) return Promise.resolve(photoCache);
  if (photoPromise) return photoPromise;

  photoPromise = fetch(`/pfps.bin?v=${CACHE_BUST}`, {
    // Tell the browser this is low-priority — do not block rendering
    priority: 'low' as RequestInit['priority'],
  })
    .then((r) => {
      if (!r.ok) throw new Error(`pfps.bin ${r.status}`);
      return r.arrayBuffer();
    })
    .then(async (buf) => {
      let json: string;
      try {
        const ds = new DecompressionStream('gzip');
        const w = ds.writable.getWriter();
        w.write(new Uint8Array(buf));
        w.close();
        json = await new Response(ds.readable).text();
      } catch {
        json = new TextDecoder().decode(buf);
      }
      const parsed = JSON.parse(json) as Record<string, string | { format: string; data: string }>;
      const flat: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed)) {
        flat[k] = typeof v === 'string' ? v : v.data;
      }
      photoCache = flat;
      photoListeners.forEach((cb) => cb());
      photoListeners.clear();
      return photoCache;
    })
    .catch((err) => {
      console.warn('[team] pfps.bin load failed:', err);
      photoCache = {};
      photoListeners.forEach((cb) => cb());
      photoListeners.clear();
      return photoCache!;
    });

  return photoPromise;
}

// Defer the fetch until the browser is idle (after FCP/LCP)
function schedulePhotoLoad() {
  if (typeof window === 'undefined') return;
  if ('requestIdleCallback' in window) {
    (window as Window & { requestIdleCallback: (cb: () => void) => void })
      .requestIdleCallback(loadPhotos);
  } else {
    // Safari fallback — wait 300 ms after first paint
    setTimeout(loadPhotos, 300);
  }
}

// ─── usePhoto hook ────────────────────────────────────────────────────────────
function usePhoto(photoKey: string | undefined): string | null {
  const [, forceUpdate] = useState(0);
  const scheduledRef = useRef(false);

  useEffect(() => {
    if (!photoKey) return;

    // Trigger the deferred load the first time any Avatar mounts
    if (!scheduledRef.current) {
      scheduledRef.current = true;
      schedulePhotoLoad();
    }

    if (photoCache !== null) return; // already resolved

    const notify = () => forceUpdate((n) => n + 1);
    photoListeners.add(notify);
    return () => { photoListeners.delete(notify); };
  }, [photoKey]);

  if (!photoKey || photoCache === null) return null;
  return photoCache[photoKey] ?? null;
}

// ─── Avatar ───────────────────────────────────────────────────────────────────
const AVATAR_COLOURS = [
  'bg-ieee-blue',
  'bg-ieee-teal',
  'bg-ieee-navy',
  'bg-ieee-orange',
  'bg-ieee-green-dark',
];

function nameHash(name: string): number {
  return name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
}

function Avatar({ member }: { member: TeamMember }) {
  const src = usePhoto(member.photoKey);
  const initials = getInitials(member.name);
  const colour = AVATAR_COLOURS[nameHash(member.name) % AVATAR_COLOURS.length];

  return src ? (
    <img
      src={src}
      alt={`Portrait of ${member.name}`}
      // explicit dimensions eliminate the CLS shift on the photo strip
      width={512}
      height={512}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover object-top"
    />
  ) : (
    <div
      className={`flex h-full w-full items-center justify-center ${colour} select-none`}
      aria-hidden="true"
    >
      <span className="text-2xl font-bold text-white">{initials}</span>
    </div>
  );
}

// ─── Role badge ───────────────────────────────────────────────────────────────
const ROLE_BADGE: Record<string, string> = {
  'Team Lead':         'bg-ieee-orange text-white',
  'Chair':             'bg-ieee-navy text-white',
  'Vice Chair':        'bg-ieee-blue text-white',
  'Secretary':         'bg-ieee-teal text-white',
  'Treasurer':         'bg-ieee-green-dark text-white',
  'Counselor':         'bg-ieee-purple text-white',
};

function roleBadgeClass(role: string): string {
  return ROLE_BADGE[role] ?? 'bg-slate-200 text-slate-700';
}

// ─── Member Card ──────────────────────────────────────────────────────────────
function MemberCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-48px' }}
      transition={{ duration: 0.35, delay: (index % 4) * 0.06, ease: 'easeOut' }}
      // Fixed min-height prevents CLS when photos load in after initials
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-lg focus-within:ring-2 focus-within:ring-ieee-blue"
      aria-label={`${member.name}, ${member.role}`}
    >
      {/* Photo strip — explicit aspect-ratio prevents height shift */}
      <div
        className="relative w-full overflow-hidden bg-slate-100"
        style={{ aspectRatio: '1 / 1' }}
      >
        <Avatar member={member} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/60 to-transparent" />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <div className="mb-3">
          <h3 className="text-base font-bold leading-tight text-ieee-navy group-hover:text-ieee-blue transition-colors duration-150">
            {member.name}
          </h3>
          {member.role && (member.role !== 'Team Lead' && member.role !== 'Team Member') && (
            <span className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${roleBadgeClass(member.role)}`}>
              {member.role}
            </span>
          )}
        </div>

        <div className="flex-1" />

        <TooltipProvider>
          <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
            {member.email && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href={`mailto:${member.email}`}
                    aria-label={`Email ${member.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-ieee-blue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ieee-blue"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </TooltipTrigger>
                <TooltipContent side="bottom">Email {member.name}</TooltipContent>
              </Tooltip>
            )}
            {member.linkedin && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-ieee-blue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ieee-blue"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </TooltipTrigger>
                <TooltipContent side="bottom">{member.name} on LinkedIn</TooltipContent>
              </Tooltip>
            )}
            {!member.email && !member.linkedin && (
              <span className="text-xs text-slate-300 italic">No contact listed</span>
            )}
          </div>
        </TooltipProvider>
      </div>
    </motion.article>
  );
}

// ─── Section block ────────────────────────────────────────────────────────────
function TeamSectionBlock({ section }: { section: TeamSection }) {
  const members = useMemo(() => getMembersByTeam(section.key), [section.key]);
  if (members.length === 0) return null;

  return (
    <section
      className={`py-16 md:py-20 ${section.alternate ? 'bg-slate-50' : 'bg-white'}`}
      aria-labelledby={`section-${section.key}`}
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-64px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mb-10 flex flex-col gap-1 border-l-4 border-ieee-blue pl-4"
        >
          <h2
            id={`section-${section.key}`}
            className="text-2xl font-black tracking-tight text-ieee-navy md:text-3xl"
          >
            {section.label}
          </h2>
          {section.description && (
            <p className="max-w-2xl text-sm text-slate-500 md:text-base">{section.description}</p>
          )}
          <p className="text-xs font-medium text-ieee-blue/70 mt-0.5">
            {members.length} {members.length === 1 ? 'member' : 'members'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map((m, i) => (
            <MemberCard key={m.id} member={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function TeamPage() {
  return (
    <>
      <Helmet>
        <title>Our Team — IEEE Student Chapter</title>
        <meta
          name="description"
          content="Meet the students behind the IEEE Student Chapter — Counselor, core committee, and every team that makes the chapter run."
        />
      </Helmet>

      {/* Hero — inline bg so no external image fetch on critical path */}
      <section className="relative overflow-hidden bg-ieee-blue py-20 text-white md:py-28">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rotate-45 bg-white/5" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-16 right-48 h-64 w-64 rotate-12 bg-ieee-navy/30" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-white/60">
              IEEE Student Chapter
            </p>
            {/* H1 is the LCP element — no animation delay on it */}
            <h1 className="mb-4 text-4xl font-black tracking-tight md:text-5xl lg:text-6xl">
              Meet Our Team
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-white/80">
              The IEEE Student Chapter is driven by a passionate group of students spanning
              engineering, technology, and innovation. Together we advance technology for the
              benefit of humanity.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: 'easeOut' }}
            className="mt-8 flex flex-wrap gap-2"
          >
            {TEAM_SECTIONS.map((s) => {
              const count = getMembersByTeam(s.key).length;
              if (count === 0) return null;
              return (
                <a
                  key={s.key}
                  href={`#section-${s.key}`}
                  className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {s.label}
                </a>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Counselor placeholder */}
      {getMembersByTeam('counselor').length === 0 && (
        <div className="bg-ieee-navy/5 border-b border-slate-200">
          <div className="mx-auto max-w-[1440px] px-4 py-4 md:px-8 lg:px-16">
            <p className="text-sm text-slate-500 italic">
              <span className="font-semibold text-ieee-navy">Faculty Counselor</span> — details will be added shortly.
            </p>
          </div>
        </div>
      )}

      {TEAM_SECTIONS.map((section) => (
        <TeamSectionBlock key={section.key} section={section} />
      ))}

      {/* Join CTA */}
      <section className="bg-ieee-blue py-16 text-white md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 text-center md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <h2 className="mb-3 text-3xl font-black md:text-4xl">Want to join us?</h2>
            <p className="mx-auto mb-8 max-w-xl text-lg text-white/80">
              We are always looking for motivated students to join our teams. Reach out and
              become part of the IEEE Student Chapter family.
            </p>
            <a
              href="/contact"
              className="inline-block rounded-full bg-white px-8 py-3 text-sm font-bold text-ieee-blue transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Get in touch
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
