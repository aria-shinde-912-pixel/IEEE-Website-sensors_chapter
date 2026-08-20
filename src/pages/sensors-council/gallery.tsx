import { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SC_GALLERY_ITEMS } from '@/lib/sensors-council/gallery';
import type { ScGalleryItem } from '@/lib/sensors-council/types';

function GalleryTile({ item, onOpen }: { item: ScGalleryItem; onOpen: () => void }) {
  const Icon = item.icon;
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative aspect-square w-full overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{ outlineColor: 'var(--sc-green)' }}
      aria-label={`View ${item.category} placeholder image`}
    >
      <div
        className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
        style={{ background: `linear-gradient(135deg, ${item.gradientFrom}, ${item.gradientTo})` }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white">
        <Icon className="h-8 w-8" aria-hidden="true" />
        <span className="text-sm font-semibold">{item.category}</span>
      </div>
    </motion.button>
  );
}

function Lightbox({ item, onClose }: { item: ScGalleryItem; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.category} placeholder image, enlarged`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl overflow-hidden rounded-2xl"
      >
        <div
          className="flex aspect-video w-full flex-col items-center justify-center gap-3 text-white"
          style={{ background: `linear-gradient(135deg, ${item.gradientFrom}, ${item.gradientTo})` }}
        >
          <Icon className="h-12 w-12" aria-hidden="true" />
          <span className="text-lg font-bold">{item.category}</span>
        </div>
        <div className="bg-white p-4">
          <p className="text-sm text-slate-500">{item.caption}</p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60"
          aria-label="Close enlarged image"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function SensorsCouncilGalleryPage() {
  const categories = ['All', ...Array.from(new Set(SC_GALLERY_ITEMS.map((i) => i.category)))];
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState<ScGalleryItem | null>(null);

  const items = filter === 'All' ? SC_GALLERY_ITEMS : SC_GALLERY_ITEMS.filter((i) => i.category === filter);

  return (
    <>
      <Helmet>
        <title>Gallery — IEEE Sensors Council Student Chapter</title>
        <meta
          name="description"
          content="Illustrative placeholder gallery for the IEEE Sensors Council Student Chapter."
        />
      </Helmet>

      <section className="sc-gradient-hero px-4 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h1 className="mb-4 text-4xl font-black tracking-tight md:text-5xl">Gallery</h1>
          <p className="mx-auto max-w-2xl text-lg text-white/75">
            Illustrative placeholders — real chapter photography will replace these tiles.
          </p>
        </div>
      </section>

      <section className="px-4 py-16 md:px-8 md:py-20 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors',
                  filter === category
                    ? 'border-sc-green bg-sc-green text-white'
                    : 'border-sc-border bg-white text-slate-600 hover:border-sc-green hover:text-sc-green',
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((item) => (
              <GalleryTile key={item.id} item={item} onOpen={() => setActive(item)} />
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {active && <Lightbox item={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </>
  );
}
