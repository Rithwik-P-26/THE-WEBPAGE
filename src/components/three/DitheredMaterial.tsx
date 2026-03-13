'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import vertexShader from '@/shaders/dithered.vert.glsl';
import fragmentShader from '@/shaders/dithered.frag.glsl';

export default function DitheredMaterial() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <shaderMaterial
      ref={materialRef}
      vertexShader={vertexShader}
      fragmentShader={fragmentShader}
      uniforms={{
        uTime: { value: 0 },
        uColor: { value: new THREE.Color('#E2FF00') },
        uOpacity: { value: 0.85 },
      }}
      transparent
      side={THREE.DoubleSide}
    />
  );
}
