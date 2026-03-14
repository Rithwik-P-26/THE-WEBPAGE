'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function HeroText() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -300]);
  const opacity = useTransform(scrollY, [0, 400], [0.7, 0]);

  return (
    <motion.div
      className="pointer-events-auto absolute inset-0 z-10 flex items-center justify-center"
      style={{ y, opacity, willChange: 'transform, opacity' }}
    >
      <Image
        src="/dadc-logo.png"
        alt="DADC"
        width={800}
        height={200}
        className="w-[90vw] select-none object-contain"
        priority
      />
    </motion.div>
  );
}
