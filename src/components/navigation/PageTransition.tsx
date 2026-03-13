'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

interface TransitionContextType {
  triggerTransition: (rect: DOMRect, href: string) => void;
}

const TransitionContext = createContext<TransitionContextType>({
  triggerTransition: () => {},
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

interface TransitionState {
  active: boolean;
  rect: DOMRect | null;
  href: string;
  phase: 'expanding' | 'contracting' | 'idle';
}

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<TransitionState>({
    active: false,
    rect: null,
    href: '',
    phase: 'idle',
  });

  const triggerTransition = useCallback(
    (rect: DOMRect, href: string) => {
      setState({ active: true, rect, href, phase: 'expanding' });

      // Navigate after expansion
      setTimeout(() => {
        router.push(href);
        setState((prev) => ({ ...prev, phase: 'contracting' }));

        // Clean up after contraction
        setTimeout(() => {
          setState({ active: false, rect: null, href: '', phase: 'idle' });
        }, 600);
      }, 600);
    },
    [router]
  );

  return (
    <TransitionContext.Provider value={{ triggerTransition }}>
      {children}

      <AnimatePresence>
        {state.active && state.rect && (
          <motion.div
            className="fixed z-[90] bg-accent"
            initial={{
              top: state.rect.top,
              left: state.rect.left,
              width: state.rect.width,
              height: state.rect.height,
            }}
            animate={
              state.phase === 'expanding'
                ? { top: 0, left: 0, width: '100vw', height: '100vh' }
                : { top: 16, left: 16, width: 120, height: 44 }
            }
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{
              duration: 0.6,
              ease: [0.76, 0, 0.24, 1],
            }}
            style={{ position: 'fixed' }}
          />
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}
