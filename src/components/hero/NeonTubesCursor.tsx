'use client';

import { useEffect, useRef, useState } from 'react';

const CDN_URL =
  'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js';

// SVG lemniscate (infinity) path matching sleepRadiusX:450 / sleepRadiusY:250 proportions
const INFINITY_PATH =
  'M0,0 C0,-100 150,-100 150,0 C150,100 0,100 0,0 C0,-100 -150,-100 -150,0 C-150,100 0,100 0,0';

function NeonFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#1A1A1A]">
      <svg
        viewBox="-200 -130 400 260"
        className="h-[50%] w-[60%] max-w-[600px]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="neon-glow-1" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="neon-glow-2" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="neon-glow-3" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Three layered infinity paths with different colors and animation delays */}
        <path
          d={INFINITY_PATH}
          fill="none"
          stroke="#f967fb"
          strokeWidth="3"
          strokeLinecap="round"
          filter="url(#neon-glow-1)"
          className="animate-infinity-draw"
          style={{ animationDelay: '0s' }}
        />
        <path
          d={INFINITY_PATH}
          fill="none"
          stroke="#53bc28"
          strokeWidth="2.5"
          strokeLinecap="round"
          filter="url(#neon-glow-2)"
          className="animate-infinity-draw"
          style={{ animationDelay: '-1.3s' }}
        />
        <path
          d={INFINITY_PATH}
          fill="none"
          stroke="#6958d5"
          strokeWidth="2"
          strokeLinecap="round"
          filter="url(#neon-glow-3)"
          className="animate-infinity-draw"
          style={{ animationDelay: '-2.6s' }}
        />
      </svg>

      <style jsx>{`
        .animate-infinity-draw {
          stroke-dasharray: 800;
          stroke-dashoffset: 800;
          animation: infinity-draw 4s linear infinite;
        }
        @keyframes infinity-draw {
          0% { stroke-dashoffset: 800; }
          100% { stroke-dashoffset: -800; }
        }
      `}</style>
    </div>
  );
}

export default function NeonTubesCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let app: { dispose?: () => void } | null = null;
    let cancelled = false;
    let idleTimer: ReturnType<typeof setTimeout>;

    const onPointerMove = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        document.body.dispatchEvent(
          new PointerEvent('pointerleave', { bubbles: false })
        );
      }, 300);
    };

    document.body.addEventListener('pointermove', onPointerMove, { capture: true });

    (async () => {
      try {
        const mod = await (Function(
          `return import("${CDN_URL}")`
        )() as Promise<{ default: (canvas: HTMLCanvasElement, opts: Record<string, unknown>) => { dispose?: () => void } }>);
        if (cancelled || !canvas.isConnected) return;

        app = mod.default(canvas, {
          background: '#1A1A1A',
          sleepRadiusX: 450,
          sleepRadiusY: 250,
          tubes: {
            colors: ['#f967fb', '#53bc28', '#6958d5'],
            lights: {
              colors: ['#83f36e', '#fe8a2e', '#ff008a', '#60aed5'],
              intensity: 200,
            },
          },
        });
      } catch (err) {
        console.error('Failed to load neon tubes:', err);
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      clearTimeout(idleTimer);
      document.body.removeEventListener('pointermove', onPointerMove, { capture: true });
      app?.dispose?.();
    };
  }, []);

  if (failed) return <NeonFallback />;

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      style={{ pointerEvents: 'auto' }}
    />
  );
}
