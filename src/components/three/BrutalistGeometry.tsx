'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { easing } from 'maath';
import { THREE_CONFIG } from '@/lib/constants';
import DitheredMaterial from './DitheredMaterial';

export default function BrutalistGeometry() {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetRotation = useRef<[number, number, number]>([0, 0, 0]);

  const { pointer } = useThree();

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    // Map pointer to target rotation (clamped to maxRotation)
    const maxRot = THREE_CONFIG.maxRotation;
    targetRotation.current = [
      pointer.y * maxRot,
      pointer.x * maxRot,
      0,
    ];

    // Smooth damping with heavy lag
    easing.dampE(
      meshRef.current.rotation,
      targetRotation.current,
      THREE_CONFIG.dampingFactor,
      delta
    );

    // Slow auto-rotation on Y
    meshRef.current.rotation.y += THREE_CONFIG.autoRotateSpeed;
  });

  return (
    <mesh ref={meshRef} scale={2.2}>
      <icosahedronGeometry args={[1, 2]} />
      <DitheredMaterial />

      {/* Wireframe overlay */}
      <mesh scale={1.001}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial
          color="#E2FF00"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>
    </mesh>
  );
}
