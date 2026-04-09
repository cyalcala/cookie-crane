'use client';

import { useGLTF, Clone } from '@react-three/drei';
import { RigidBody } from '@react-three/rapier';
import { Suspense, useMemo } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

interface GltfToyProps {
  url: string;
  position: [number, number, number];
  scale?: number;
}

function GltfModel({ url, scale = 1 }: { url: string; scale?: number }) {
  const { scene } = useGLTF(url);
  
  // Clone to allow multiple instances of the same model with separate physics
  return <Clone object={scene} scale={scale} castShadow receiveShadow />;
}

export default function GltfToy({ url, position, scale = 1 }: GltfToyProps) {
  return (
    <ErrorBoundary fallback={<mesh position={position}><boxGeometry /><meshStandardMaterial color="red" /></mesh>}>
      <Suspense fallback={null}>
        <RigidBody position={position} colliders="hull" restitution={0.2} friction={1}>
          <GltfModel url={url} scale={scale} />
        </RigidBody>
      </Suspense>
    </ErrorBoundary>
  );
}

// Preload common assets
useGLTF.preload('/assets/placeholder_toy.glb');
