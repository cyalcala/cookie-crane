'use client';

import { RigidBody } from '@react-three/rapier';
import { useMemo } from 'react';
import { MeshStandardMaterial } from 'three';

const COLORS = ['#ff2d85', '#0a0a0a', '#ffffff'];

function SingleToy({ position, type }: { position: [number, number, number], type: number }) {
  const material = useMemo(() => new MeshStandardMaterial({
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    roughness: 0,
    metalness: 1,
  }), []);

  return (
    <RigidBody position={position} colliders={type === 1 ? "ball" : "cuboid"} restitution={0.2} friction={1}>
      <mesh castShadow receiveShadow>
        {type === 0 && <boxGeometry args={[0.8, 0.8, 0.8]} />}
        {type === 1 && <sphereGeometry args={[0.5, 32, 32]} />}
        {type === 2 && <cylinderGeometry args={[0.4, 0.4, 0.8, 32]} />}
        <primitive object={material} attach="material" />
      </mesh>
    </RigidBody>
  );
}

export default function ToyGrid() {
  const toys = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      position: [
        (Math.random() - 0.5) * 8,
        3 + Math.random() * 5,
        (Math.random() - 0.5) * 4,
      ] as [number, number, number],
      type: i % 3,
    }));
  }, []);

  return (
    <group>
      {toys.map((toy) => (
        <SingleToy key={toy.id} position={toy.position} type={toy.type} />
      ))}
    </group>
  );
}
