'use client';

import { useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

interface NavButtonProps {
  label: string;
  href: string;
  external?: boolean;
  onTransition?: (rect: DOMRect, href: string) => void;
}

export default function NavButton({ label, href, external, onTransition }: NavButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const transitioning = useRef(false);
  const router = useRouter();

  const handleClick = useCallback(() => {
    if (transitioning.current) return;

    if (external) {
      window.open(href, '_blank');
      return;
    }

    transitioning.current = true;
    if (buttonRef.current && onTransition) {
      const rect = buttonRef.current.getBoundingClientRect();
      onTransition(rect, href);
    } else {
      router.push(href);
    }
    // Reset after transition completes
    setTimeout(() => { transitioning.current = false; }, 1500);
  }, [external, href, onTransition, router]);

  return (
    <motion.button
      ref={buttonRef}
      onClick={handleClick}
      className="group relative overflow-hidden border border-text/30 bg-[#CCCCCC] px-6 py-3 text-sm font-bold uppercase tracking-widest text-black transition-colors duration-300 hover:border-accent"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Neon fill on hover — slides in from left */}
      <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100" />

      {/* Button text */}
      <span className="relative z-10 transition-colors duration-300 group-hover:text-bg">
        [ {label} ]
      </span>
    </motion.button>
  );
}
