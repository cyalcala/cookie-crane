'use client';

import { RigidBody } from '@react-three/rapier';
import { MeshStandardMaterial } from 'three';
import { useGameState } from '@/store/useGameState';
import fortunesData from '@/data/fortunes.json';

export default function Cabinet() {
  const { incrementScore, setFortune, triggerConfetti } = useGameState();
  const obsidianMaterial = new MeshStandardMaterial({
    color: '#0a0a0a',
    roughness: 0,
    metalness: 1,
  });

  const neonPinkMaterial = new MeshStandardMaterial({
    color: '#ff2d85',
    emissive: '#ff2d85',
    emissiveIntensity: 5,
  });

  return (
    <group>
      {/* Floor */}
      <RigidBody type="fixed" colliders="cuboid">
        <mesh receiveShadow position={[0, -0.5, 0]}>
          <boxGeometry args={[10, 1, 10]} />
          <primitive object={obsidianMaterial} attach="material" />
        </mesh>
      </RigidBody>

      {/* Back Wall */}
      <RigidBody type="fixed" colliders="cuboid">
        <mesh position={[0, 4.5, -5]} receiveShadow>
          <boxGeometry args={[10, 10, 0.5]} />
          <primitive object={obsidianMaterial} attach="material" />
        </mesh>
      </RigidBody>

      {/* Side Walls */}
      <RigidBody type="fixed" colliders="cuboid">
        <mesh position={[-5, 4.5, 0]} receiveShadow>
          <boxGeometry args={[0.5, 10, 10]} />
          <primitive object={obsidianMaterial} attach="material" />
        </mesh>
      </RigidBody>
      <RigidBody type="fixed" colliders="cuboid">
        <mesh position={[5, 4.5, 0]} receiveShadow>
          <boxGeometry args={[0.5, 10, 10]} />
          <primitive object={obsidianMaterial} attach="material" />
        </mesh>
      </RigidBody>

      {/* Neon Strips - Pillars */}
      <mesh position={[-4.7, 4.5, -4.7]}>
        <boxGeometry args={[0.1, 10, 0.1]} />
        <primitive object={neonPinkMaterial} attach="material" />
      </mesh>
      <mesh position={[4.7, 4.5, -4.7]}>
        <boxGeometry args={[0.1, 10, 0.1]} />
        <primitive object={neonPinkMaterial} attach="material" />
      </mesh>
      <mesh position={[-4.7, 4.5, 4.7]}>
        <boxGeometry args={[0.1, 10, 0.1]} />
        <primitive object={neonPinkMaterial} attach="material" />
      </mesh>
      <mesh position={[4.7, 4.5, 4.7]}>
        <boxGeometry args={[0.1, 10, 0.1]} />
        <primitive object={neonPinkMaterial} attach="material" />
      </mesh>

      {/* Prize Chute Area (Hole in floor) */}
      <RigidBody 
        type="fixed" 
        colliders="cuboid" 
        sensor 
        onIntersectionEnter={() => {
          incrementScore();
          triggerConfetti();
          
          if (fortunesData?.fortunes?.length > 0) {
            const randomIndex = Math.floor(Math.random() * fortunesData.fortunes.length);
            const randomFortune = fortunesData.fortunes[randomIndex]?.message;
            if (randomFortune) setFortune(randomFortune);
          } else {
            setFortune("You have found a mysterious empty fortune. The future is unwritten.");
          }
        }}
      >
         <mesh position={[0, -0.4, 4]} rotation={[-Math.PI/2, 0, 0]}>
            <planeGeometry args={[3, 3]} />
            <meshStandardMaterial color="#000" emissive="#ff2d85" emissiveIntensity={0.2} transparent opacity={0.5} />
         </mesh>
      </RigidBody>
    </group>
  );
}
