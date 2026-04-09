'use client';

import { useGameState } from '@/store/useGameState';

export default function AimingLaser() {
  const { clawPosition, status } = useGameState();

  if (status !== 'idle') return null;

  return (
    <group position={[clawPosition[0], 0, clawPosition[2]]}>
      {/* Target Circle on Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.98, 0]}>
        <ringGeometry args={[0.4, 0.45, 32]} />
        <meshStandardMaterial color="#ff2d85" emissive="#ff2d85" emissiveIntensity={5} transparent opacity={0.6} />
      </mesh>
      
      {/* Laser Line */}
      <mesh position={[0, 3.5, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 9, 8]} />
        <meshStandardMaterial color="#ff2d85" emissive="#ff2d85" emissiveIntensity={2} transparent opacity={0.2} />
      </mesh>
    </group>
  );
}
