'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense, useEffect } from 'react';
import { Physics } from '@react-three/rapier';
import { PerformanceMonitor, AdaptiveDpr, PerspectiveCamera } from '@react-three/drei';
import { useGameState } from '@/store/useGameState';
import Effects from './Effects';
import Environment from './Environment';
import Confetti from './Confetti';

export default function SceneRoot({ children }: { children: React.ReactNode }) {
  const setIsMobile = useGameState((state) => state.setIsMobile);
  const showConfetti = useGameState((state) => state.showConfetti);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [setIsMobile]);

  return (
    <div className="fixed inset-0 bg-black">
      <Canvas
        shadows
        gl={{ antialias: false, stencil: false, depth: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <PerspectiveCamera 
            makeDefault 
            position={[0, 8, 12]} 
            fov={window.innerWidth < 768 ? 60 : 45} 
          />
          
          <Physics gravity={[0, -9.81, 0]} debug={false}>
            <Environment />
            <Confetti active={showConfetti} />
            {children}
          </Physics>

          <Effects />
          <AdaptiveDpr pixelated />
          <PerformanceMonitor onDecline={() => {}} />
        </Suspense>
      </Canvas>
    </div>
  );
}
