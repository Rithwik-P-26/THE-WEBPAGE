'use client';

import { createContext, useContext, useState, useCallback, useRef, ReactNode } from 'react';
import { motion, AnimatePresence, useMotionValue, useAnimate } from 'framer-motion';
import { useRouter } from 'next/navigation';

interface ContractTarget {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface TransitionContextType {
  triggerTransition: (rect: DOMRect, href: string, contractTarget?: ContractTarget) => void;
  /** Get the stored origin rect for a given href (from a previous forward navigation) */
  getOriginRect: (href: string) => ContractTarget | undefined;
}

const TransitionContext = createContext<TransitionContextType>({
  triggerTransition: () => {},
  getOriginRect: () => undefined,
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

const DURATION = 0.8;
const EASE = [0.76, 0, 0.24, 1] as const;

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [active, setActive] = useState(false);
  const contractTargetRef = useRef<ContractTarget | null>(null);
  // Store the origin rect of each forward nav, keyed by href
  const originRectsRef = useRef<Record<string, ContractTarget>>({});

  const top = useMotionValue(0);
  const left = useMotionValue(0);
  const width = useMotionValue(0);
  const height = useMotionValue(0);
  const opacity = useMotionValue(1);

  const [scope, animate] = useAnimate();

  const getOriginRect = useCallback((href: string) => {
    return originRectsRef.current[href];
  }, []);

  const triggerTransition = useCallback(
    async (rect: DOMRect, href: string, contractTarget?: ContractTarget) => {
      // If no explicit contract target, store this rect as origin for the target page
      if (!contractTarget) {
        originRectsRef.current[href] = {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        };
      }

      contractTargetRef.current = contractTarget ?? { top: 16, left: 16, width: 120, height: 44 };

      // Set initial position
      top.set(rect.top);
      left.set(rect.left);
      width.set(rect.width);
      height.set(rect.height);
      opacity.set(1);
      setActive(true);

      // Wait a frame for mount
      await new Promise((r) => requestAnimationFrame(r));

      // Expand to full screen
      await animate(scope.current, {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      }, { duration: DURATION, ease: EASE });

      // Navigate while overlay covers the screen, then wait for the new page to render
      router.push(href);
      await new Promise((r) => setTimeout(r, 300));

      // Contract to target
      const ct = contractTargetRef.current;
      await animate(scope.current, {
        top: ct.top,
        left: ct.left,
        width: ct.width,
        height: ct.height,
      }, { duration: DURATION, ease: EASE });

      // Fade out
      await animate(scope.current, { opacity: 0 }, { duration: 0.25 });

      setActive(false);
    },
    [router, animate, scope, top, left, width, height, opacity]
  );

  return (
    <TransitionContext.Provider value={{ triggerTransition, getOriginRect }}>
      {children}

      <AnimatePresence>
        {active && (
          <motion.div
            ref={scope}
            className="fixed z-[90] bg-accent"
            style={{ top, left, width, height, opacity, position: 'fixed' }}
          />
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}
