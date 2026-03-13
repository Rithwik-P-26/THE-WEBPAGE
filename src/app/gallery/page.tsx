'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import BackButton from '@/components/ui/BackButton';
import { staggerContainer, fadeUp } from '@/lib/transitions';

type FilterType = 'all' | 'films' | 'photos';

const PLACEHOLDER_ITEMS = [
  { title: 'Campus After Dark', type: 'films' as const, aspect: '16/9' },
  { title: 'Abstract I', type: 'photos' as const, aspect: '1/1' },
  { title: 'The Process', type: 'films' as const, aspect: '16/9' },
  { title: 'Concrete Dreams', type: 'photos' as const, aspect: '1/1' },
  { title: 'Noise & Signal', type: 'films' as const, aspect: '16/9' },
  { title: 'Light Study #3', type: 'photos' as const, aspect: '1/1' },
  { title: 'Fragments', type: 'films' as const, aspect: '16/9' },
  { title: 'Grid Series', type: 'photos' as const, aspect: '1/1' },
  { title: 'Untitled Film', type: 'films' as const, aspect: '16/9' },
  { title: 'Brutalist Angles', type: 'photos' as const, aspect: '1/1' },
  { title: 'Digital Decay', type: 'photos' as const, aspect: '1/1' },
  { title: 'One Frame', type: 'films' as const, aspect: '16/9' },
];

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'ALL', value: 'all' },
  { label: 'FILMS', value: 'films' },
  { label: 'PHOTOS', value: 'photos' },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<FilterType>('all');

  const filtered =
    filter === 'all'
      ? PLACEHOLDER_ITEMS
      : PLACEHOLDER_ITEMS.filter((item) => item.type === filter);

  return (
    <main className="min-h-screen bg-bg px-6 pb-20 pt-24">
      <BackButton />

      <motion.div
        className="mx-auto max-w-6xl"
        variants={staggerContainer}
        initial="initial"
        animate="enter"
      >
        <motion.h1
          className="mb-8 text-[8vw] font-bold leading-none tracking-tighter text-text"
          variants={fadeUp}
        >
          [ GALLERY ]
        </motion.h1>

        {/* Filter tabs */}
        <motion.div className="mb-8 flex gap-0 border border-text/20" variants={fadeUp}>
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors duration-200 ${
                filter === f.value
                  ? 'bg-accent text-bg'
                  : 'bg-transparent text-text/60 hover:bg-text/5 hover:text-text'
              }`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Gallery grid */}
        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="initial"
          animate="enter"
          key={filter}
        >
          {filtered.map((item, i) => (
            <motion.div
              key={`${item.title}-${i}`}
              className="group relative overflow-hidden border border-text/10 bg-[#222] transition-colors duration-300 hover:border-accent/50"
              style={{ aspectRatio: item.aspect }}
              variants={fadeUp}
            >
              {/* Noise placeholder */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    item.type === 'films'
                      ? `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(226,255,0,0.03) 2px, rgba(226,255,0,0.03) 4px)`
                      : `radial-gradient(circle, #E2FF00 0.5px, transparent 0.5px)`,
                  backgroundSize: item.type === 'films' ? '100% 4px' : '6px 6px',
                }}
              />

              {/* Type badge */}
              <div className="absolute left-3 top-3 border border-text/20 bg-bg/80 px-2 py-1 text-[9px] font-bold uppercase tracking-widest text-accent">
                {item.type === 'films' ? 'FILM' : 'PHOTO'}
              </div>

              {/* Title on hover */}
              <div className="absolute bottom-0 left-0 right-0 translate-y-full border-t border-text/10 bg-bg/90 p-3 transition-transform duration-300 group-hover:translate-y-0">
                <h3 className="text-xs font-bold uppercase tracking-wide text-text">
                  {item.title}
                </h3>
              </div>

              {/* Hover tint */}
              <div className="absolute inset-0 bg-accent/0 transition-colors duration-300 group-hover:bg-accent/5" />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </main>
  );
}
