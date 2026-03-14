'use client';

import Image from 'next/image';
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

        {/* Bottom cinematic section — 25vh that expands on scroll */}
        <BottomSection />

        {/* Footer */}
        <footer className="flex items-center justify-between bg-[#0A0A0A] px-8 py-12">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <Image
              src="/dadc-logo-2.png"
              alt="Digital Arts & Design Club"
              width={400}
              height={100}
              className="w-[30vw] max-w-[350px] object-contain opacity-60 transition-opacity hover:opacity-100"
            />
          </a>
          <Image
            src="/iitd-logo.png"
            alt="IIT Delhi Abu Dhabi"
            width={400}
            height={100}
            className="w-[30vw] max-w-[350px] object-contain opacity-60"
          />
        </footer>
      </div>

      {/* Navigation buttons — fixed right */}
      {(hasLoaded || !shouldShow) && (
        <NavButtons onTransition={triggerTransition} />
      )}
    </main>
  );
}
