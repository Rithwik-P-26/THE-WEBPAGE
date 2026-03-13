'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingAnimationProps {
  onComplete: () => void;
}

export default function LoadingAnimation({ onComplete }: LoadingAnimationProps) {
  const [phase, setPhase] = useState<'rotate' | 'reveal' | 'done'>('rotate');

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="relative flex items-center gap-[0.02em]">
            {/* D (first) */}
            <motion.span
              className="text-[20vw] font-bold leading-none text-text select-none"
              initial={{ opacity: 0, y: 20 }}
              animate={
                phase === 'reveal'
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            >
              D
            </motion.span>

            {/* The "A" letter that rotates */}
            <motion.span
              className="inline-block text-[20vw] font-bold leading-none text-text select-none"
              initial={{ rotate: 0 }}
              animate={
                phase === 'rotate'
                  ? { rotate: [0, 90, 0] }
                  : {}
              }
              transition={{
                duration: 1.2,
                ease: [0.25, 0.1, 0.25, 1],
                times: [0, 0.5, 1],
              }}
              onAnimationComplete={() => {
                if (phase === 'rotate') setPhase('reveal');
              }}
            >
              A
            </motion.span>

            {/* D (second) */}
            <motion.span
              className="text-[20vw] font-bold leading-none text-text select-none"
              initial={{ opacity: 0, y: 20 }}
              animate={
                phase === 'reveal'
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              transition={{ duration: 0.4, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              D
            </motion.span>

            {/* C */}
            <motion.span
              className="text-[20vw] font-bold leading-none text-text select-none"
              initial={{ opacity: 0, y: 20 }}
              animate={
                phase === 'reveal'
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              transition={{ duration: 0.4, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              onAnimationComplete={() => {
                if (phase === 'reveal') {
                  setTimeout(() => setPhase('done'), 500);
                }
              }}
            >
              C
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
