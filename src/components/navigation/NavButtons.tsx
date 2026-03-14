'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import NavButton from './NavButton';
import { NAV_ITEMS } from '@/lib/constants';

interface NavButtonsProps {
  onTransition?: (rect: DOMRect, href: string) => void;
}

export default function NavButtons({ onTransition }: NavButtonsProps) {
  const loginItem = NAV_ITEMS.find((item) => item.label === 'LOG IN')!;
  const eventsItem = NAV_ITEMS.find((item) => item.label === 'EVENTS')!;
  const galleryItem = NAV_ITEMS.find((item) => item.label === 'GALLERY')!;

  const { scrollY, scrollYProgress } = useScroll();
  // Bottom section goes 20vh → 100vh over [0, 0.5], so buttons ride up with it
  const bottomButtonBottom = useTransform(scrollYProgress, [0, 0.5], ['25vh', '100vh']);
  // Login scrolls up with the hero content
  const loginY = useTransform(scrollY, [0, 500], [0, -500]);

  return (
    <>
      {/* LOG IN — top-right, scrolls up with hero */}
      <motion.div className="fixed right-0 top-0 z-50" style={{ y: loginY }}>
        <NavButton
          label={loginItem.label}
          href={loginItem.href}
          external={loginItem.external}
          onTransition={onTransition}
        />
      </motion.div>

      {/* EVENTS — bottom-left, moves up with scroll */}
      <motion.div
        className="fixed left-0 z-50"
        style={{ bottom: bottomButtonBottom }}
      >
        <NavButton
          label={eventsItem.label}
          href={eventsItem.href}
          external={eventsItem.external}
          onTransition={onTransition}
        />
      </motion.div>

      {/* Scroll hint — centered between EVENTS and GALLERY */}
      <motion.div
        className="fixed left-1/2 z-50 flex -translate-x-1/2 items-center"
        style={{ bottom: bottomButtonBottom }}
      >
        <span className="whitespace-nowrap border border-transparent px-6 py-3 font-bold uppercase tracking-widest text-[#CCCCCC]" style={{ fontSize: 'clamp(0.5rem, 1.2vw, 0.875rem)' }}>
          ↓ [ SCROLL TO VIEW MORE ] ↓
        </span>
      </motion.div>

      {/* GALLERY — bottom-right, moves up with scroll */}
      <motion.div
        className="fixed right-0 z-50"
        style={{ bottom: bottomButtonBottom }}
      >
        <NavButton
          label={galleryItem.label}
          href={galleryItem.href}
          external={galleryItem.external}
          onTransition={onTransition}
        />
      </motion.div>
    </>
  );
}
