'use client';

import { useGameState } from '@/store/useGameState';
import { useRef, useState } from 'react';

export default function VirtualJoystick() {
  const moveClaw = useGameState((state) => state.moveClaw);
  const status = useGameState((state) => state.status);
  const baseRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!active || !baseRef.current || status !== 'idle') return;
    
    const rect = baseRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = (e.clientX - centerX) / (rect.width / 2);
    const deltaY = (e.clientY - centerY) / (rect.height / 2);
    
    // Scale the movement
    moveClaw({ x: deltaX * 0.2, z: deltaY * 0.2 });
  };

  return (
    <div 
      ref={baseRef}
      onPointerDown={() => setActive(true)}
      onPointerUp={() => setActive(false)}
      onPointerLeave={() => setActive(false)}
      onPointerMove={handlePointerMove}
      className="glass-morphism pointer-events-auto relative flex h-32 w-32 items-center justify-center rounded-full sm:h-40 sm:w-40"
    >
      <div className={`h-12 w-12 rounded-full bg-neon-pink shadow-[0_0_15px_#ff2d85] transition-transform ${active ? 'scale-110 opacity-100' : 'scale-100 opacity-50'}`} />
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <div className="h-[2px] w-full bg-white/20" />
        <div className="h-full w-[2px] bg-white/20" />
      </div>
    </div>
  );
}
