'use client';

import dynamic from 'next/dynamic';
import MobileHUD from '@/components/ui/MobileHUD';
import FortuneOverlay from '@/components/ui/FortuneOverlay';
import { useAudio } from '@/hooks/useAudio';
import { KeyboardControls } from '@react-three/drei';

// Dynamics to prevent SSR issues with R3F
const SceneRoot = dynamic(() => import('@/components/game/SceneRoot'), { ssr: false });
const Cabinet = dynamic(() => import('@/components/game/Cabinet'), { ssr: false });
const ClawRig = dynamic(() => import('@/components/game/ClawRig'), { ssr: false });
const ToyGrid = dynamic(() => import('@/components/game/Toy'), { ssr: false });

const map = [
  { name: 'forward', keys: ['ArrowUp', 'w', 'W'] },
  { name: 'backward', keys: ['ArrowDown', 's', 'S'] },
  { name: 'left', keys: ['ArrowLeft', 'a', 'A'] },
  { name: 'right', keys: ['ArrowRight', 'd', 'D'] },
  { name: 'drop', keys: ['Space'] },
];

export default function Home() {
  useAudio();
  return (
    <main className="relative h-screen w-full overflow-hidden bg-black">
      <KeyboardControls map={map}>
        {/* 3D Game Layer */}
        <SceneRoot>
          <Cabinet />
          <ClawRig />
          <ToyGrid />
        </SceneRoot>

        {/* UI Layer */}
        <MobileHUD />
        <FortuneOverlay />

        {/* High-Luxe Noise Overlay */}
        <div className="pointer-events-none fixed inset-0 opacity-[0.03] animate-pulse bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </KeyboardControls>
    </main>
  );
}
