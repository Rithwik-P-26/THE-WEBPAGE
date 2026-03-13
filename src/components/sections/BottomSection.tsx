'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function BottomSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  const height = useTransform(scrollYProgress, [0, 0.5], ['30vh', '100vh']);

  return (
    <motion.section
      ref={containerRef}
      className="sticky bottom-0 w-full overflow-hidden bg-[#0A0A0A]"
      style={{ height, willChange: 'height' }}
    >
      {/* CSS-based animated grain — much lighter than a second WebGL canvas */}
      <div className="absolute inset-0 opacity-40">
        <div className="noise-grain absolute inset-0" />
      </div>

      {/* Cinematic overlay gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#1A1A1A] opacity-60" />

      {/* Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, #0A0A0A 100%)',
        }}
      />

      {/* Subtle text overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="text-sm uppercase tracking-[0.5em] text-text/20">
          Digital Arts &amp; Design Club
        </p>
      </div>
    </motion.section>
  );
}
