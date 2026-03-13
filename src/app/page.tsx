'use client';

import { useLoadingComplete } from '@/hooks/useLoadingComplete';
import LoadingAnimation from '@/components/loading/LoadingAnimation';
import HeroSection from '@/components/hero/HeroSection';
import BottomSection from '@/components/sections/BottomSection';
import NavButtons from '@/components/navigation/NavButtons';
import { usePageTransition } from '@/components/navigation/PageTransition';

export default function Home() {
  const { hasLoaded, shouldShow, onComplete } = useLoadingComplete();
  const { triggerTransition } = usePageTransition();

  return (
    <main className="relative min-h-[200vh] bg-bg">
      {/* Loading animation — first visit only */}
      {shouldShow && !hasLoaded && <LoadingAnimation onComplete={onComplete} />}

      {/* Main content */}
      <div
        style={{
          opacity: hasLoaded || !shouldShow ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
      >
        {/* Hero — top 70% */}
        <HeroSection />

        {/* Bottom cinematic section — 30% that expands on scroll */}
        <BottomSection />
      </div>

      {/* Navigation buttons — fixed right */}
      {(hasLoaded || !shouldShow) && (
        <NavButtons onTransition={triggerTransition} />
      )}
    </main>
  );
}
