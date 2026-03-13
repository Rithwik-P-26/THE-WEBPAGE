'use client';

import { useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function HeroText() {
  const [isHovered, setIsHovered] = useState(false);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -300]);
  const opacity = useTransform(scrollY, [0, 400], [0.7, 0]);

  const onEnter = useCallback(() => setIsHovered(true), []);
  const onLeave = useCallback(() => setIsHovered(false), []);

  return (
    <>
      {/* SVG filter for pixelated/dithered effect */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="dither-filter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="8"
              xChannelSelector="R"
              yChannelSelector="G"
            />
            <feComponentTransfer>
              <feFuncR type="discrete" tableValues="0 0.25 0.5 0.75 1" />
              <feFuncG type="discrete" tableValues="0 0.25 0.5 0.75 1" />
              <feFuncB type="discrete" tableValues="0 0.25 0.5 0.75 1" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <motion.div
        className="pointer-events-auto absolute inset-0 z-10 flex items-center justify-center"
        style={{ y, opacity, willChange: 'transform, opacity' }}
      >
        <h1
          className="select-none text-[18vw] font-bold leading-[0.85] tracking-tighter text-text"
          style={{
            filter: isHovered ? 'url(#dither-filter) contrast(1.1)' : 'none',
            transition: 'filter 0.2s ease',
          }}
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
        >
          DADC
        </h1>
      </motion.div>
    </>
  );
}
