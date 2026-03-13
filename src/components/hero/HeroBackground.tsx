'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import BrutalistGeometry from '@/components/three/BrutalistGeometry';
import { THREE_CONFIG } from '@/lib/constants';

export default function HeroBackground() {
  return (
    <Canvas
      camera={{
        position: THREE_CONFIG.cameraPosition,
        fov: THREE_CONFIG.cameraFov,
      }}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
      }}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
      performance={{ min: 0.5 }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 8, 10]} intensity={1} />
        <BrutalistGeometry />
      </Suspense>
    </Canvas>
  );
}
