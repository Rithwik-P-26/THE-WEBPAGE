'use client';

import dynamic from 'next/dynamic';
import HeroText from './HeroText';

const HeroBackground = dynamic(() => import('./HeroBackground'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-bg" />,
});

export default function HeroSection() {
  return (
    <section className="relative h-[70vh] w-full overflow-hidden bg-bg">
      <HeroBackground />
      <HeroText />
    </section>
  );
}
