'use client';

import { useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { usePageTransition } from '@/components/navigation/PageTransition';

export default function BackButton() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const { triggerTransition, getOriginRect } = usePageTransition();

  const handleClick = useCallback(() => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();

    // Use the exact rect from when the user clicked the nav button to get here
    const storedRect = getOriginRect(pathname);
    triggerTransition(rect, '/', storedRect);
  }, [pathname, triggerTransition, getOriginRect]);

  return (
    <motion.button
      ref={buttonRef}
      onClick={handleClick}
      className="group fixed left-4 top-4 z-50 overflow-hidden border border-accent bg-accent px-5 py-2.5 text-sm font-bold uppercase tracking-widest text-bg"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="absolute inset-0 origin-right scale-x-0 bg-bg transition-transform duration-300 ease-out group-hover:scale-x-100" />
      <span className="relative z-10 transition-colors duration-300 group-hover:text-accent">
        [ BACK ]
      </span>
    </motion.button>
  );
}
