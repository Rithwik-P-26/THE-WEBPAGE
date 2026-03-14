'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function BottomSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  const height = useTransform(scrollYProgress, [0, 0.5], ['25vh', '100vh']);
  // Fade out overlays as video becomes fully visible
  const overlayOpacity = useTransform(scrollYProgress, [0.3, 0.5], [1, 0]);
  const videoFilter = useTransform(scrollYProgress, [0, 0.5], ['brightness(0.4)', 'brightness(1)']);
  const textOpacity = useTransform(scrollYProgress, [0.45, 0.55], [0, 1]);

  return (
    <motion.section
      ref={containerRef}
      className="sticky bottom-0 w-full overflow-hidden bg-[#0A0A0A]"
      style={{ height, willChange: 'height' }}
    >
      {/* Background video */}
      <motion.video
        className="absolute inset-0 h-full w-full object-cover"
        src="/hero-video.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{ filter: videoFilter }}
      />

      {/* CSS-based animated grain */}
      <motion.div className="absolute inset-0" style={{ opacity: overlayOpacity }}>
        <div className="noise-grain absolute inset-0 opacity-40" />
      </motion.div>

      {/* Cinematic overlay gradient */}
      <motion.div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#222222]"
        style={{ opacity: overlayOpacity }}
      />

      {/* Vignette */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, #0A0A0A 100%)',
          opacity: overlayOpacity,
        }}
      />
      {/* Placeholder text — appears when video is fully visible */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{ opacity: textOpacity }}
      >
        <span className="text-4xl font-bold uppercase tracking-widest text-red-500">
          [ PLACEHOLDER ]
        </span>
      </motion.div>
    </motion.section>
  );
}
