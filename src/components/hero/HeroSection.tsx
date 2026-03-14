'use client';

import dynamic from 'next/dynamic';
import HeroText from './HeroText';

const NeonTubesCursor = dynamic(() => import('./NeonTubesCursor'), {
  ssr: false,
});

export default function HeroSection() {
  return (
    <section className="relative h-[75vh] w-full overflow-hidden bg-bg">
      <NeonTubesCursor />
      <HeroText />
    </section>
  );
}
