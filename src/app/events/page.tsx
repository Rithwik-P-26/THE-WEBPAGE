'use client';

import { motion } from 'framer-motion';
import BackButton from '@/components/ui/BackButton';
import { staggerContainer, fadeUp } from '@/lib/transitions';

const PLACEHOLDER_EVENTS = [
  { title: 'Design Jam 2025', date: 'Mar 15, 2025', type: 'Workshop' },
  { title: 'Film Screening Night', date: 'Apr 02, 2025', type: 'Screening' },
  { title: 'Typography Masterclass', date: 'Apr 20, 2025', type: 'Workshop' },
  { title: 'Digital Art Exhibition', date: 'May 05, 2025', type: 'Exhibition' },
  { title: 'Motion Graphics Sprint', date: 'May 18, 2025', type: 'Competition' },
  { title: 'Photography Walk', date: 'Jun 01, 2025', type: 'Outdoor' },
  { title: 'UI/UX Hackathon', date: 'Jun 15, 2025', type: 'Hackathon' },
  { title: 'Annual Showcase', date: 'Jul 10, 2025', type: 'Exhibition' },
];

export default function EventsPage() {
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
          className="mb-12 text-[8vw] font-bold leading-none tracking-tighter text-text"
          variants={fadeUp}
        >
          [ EVENTS ]
        </motion.h1>

        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          variants={staggerContainer}
        >
          {PLACEHOLDER_EVENTS.map((event, i) => (
            <motion.div
              key={i}
              className="group relative aspect-[3/4] overflow-hidden border border-text/10 bg-[#222] transition-colors duration-300 hover:border-accent/50"
              variants={fadeUp}
            >
              {/* Dithered placeholder pattern */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `radial-gradient(circle, #E2FF00 1px, transparent 1px)`,
                  backgroundSize: '8px 8px',
                }}
              />

              {/* Event info */}
              <div className="absolute bottom-0 left-0 right-0 border-t border-text/10 bg-bg/90 p-4">
                <span className="mb-1 inline-block text-[10px] font-bold uppercase tracking-widest text-accent">
                  {event.type}
                </span>
                <h3 className="text-sm font-bold uppercase tracking-wide text-text">
                  {event.title}
                </h3>
                <p className="mt-1 text-xs text-text/50">{event.date}</p>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-accent/0 transition-colors duration-300 group-hover:bg-accent/5" />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </main>
  );
}
