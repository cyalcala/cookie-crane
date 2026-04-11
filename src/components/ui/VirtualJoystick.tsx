'use client';

import { useGameState } from '@/store/useGameState';
import { useRef, useState } from 'react';

export default function VirtualJoystick() {
  const moveClaw = useGameState((state) => state.moveClaw);
  const status = useGameState((state) => state.status);
  const baseRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [thumbPos, setThumbPos] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!active || !baseRef.current || status !== 'idle') return;
    
    const rect = baseRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate raw distance
    const rawX = (e.clientX - centerX);
    const rawY = (e.clientY - centerY);
    
    // Constrain to radius
    const distance = Math.sqrt(rawX * rawX + rawY * rawY);
    const maxRadius = rect.width / 2;
    const limitedDistance = Math.min(distance, maxRadius);
    const angle = Math.atan2(rawY, rawX);
    
    const x = Math.cos(angle) * limitedDistance;
    const y = Math.sin(angle) * limitedDistance;
    
    setThumbPos({ x, y });
    
    // Normalize for movement (-1 to 1)
    const normX = x / maxRadius;
    const normY = y / maxRadius;
    
    moveClaw({ x: normX, z: normY });
  };

  const resetJoystick = () => {
    setActive(false);
    setThumbPos({ x: 0, y: 0 });
  };

  return (
    <div 
      ref={baseRef}
      onPointerDown={() => setActive(true)}
      onPointerUp={resetJoystick}
      onPointerLeave={resetJoystick}
      onPointerMove={handlePointerMove}
      className="glass-morphism pointer-events-auto relative flex h-32 w-32 items-center justify-center rounded-full shadow-[0_0_20px_rgba(0,0,0,0.3)] sm:h-40 sm:w-40"
    >
      <div 
        className={`h-12 w-12 rounded-full bg-neon-pink shadow-[0_0_15px_#ff2d85] transition-transform duration-75 ${active ? 'scale-110 opacity-100' : 'scale-100 opacity-50'}`} 
        style={{
          transform: `translate(${thumbPos.x}px, ${thumbPos.y}px)`,
          touchAction: 'none'
        }}
      />
      <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-10">
        <div className="h-[2px] w-full bg-white" />
        <div className="h-full w-[2px] bg-white" />
      </div>
    </div>
  );
}
