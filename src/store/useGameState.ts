import { create } from 'zustand';
import { GameState, GameStatus } from '../types';

interface GameActions {
  setStatus: (status: GameStatus) => void;
  incrementScore: () => void;
  setFortune: (fortune: string | null) => void;
  toggleSound: () => void;
  setClawPosition: (pos: [number, number, number]) => void;
  setIsMobile: (isMobile: boolean) => void;
  triggerConfetti: () => void;
  moveClaw: (delta: { x?: number, z?: number }) => void;
}

export const useGameState = create<GameState & GameActions>((set) => ({
  status: 'lobby',
  score: 0,
  activeFortune: null,
  soundEnabled: true,
  isMobile: false,
  isDragging: false,
  clawPosition: [0, 8, 0],
  showConfetti: false,

  setStatus: (status) => set({ status }),
  incrementScore: () => set((state) => ({ score: state.score + 1 })),
  setFortune: (activeFortune) => set({ activeFortune }),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  setClawPosition: (clawPosition) => set({ clawPosition }),
  setIsMobile: (isMobile) => set({ isMobile }),
  triggerConfetti: () => {
    set({ showConfetti: true });
    setTimeout(() => set({ showConfetti: false }), 3000);
  },
  moveClaw: (delta) => set((state) => {
    if (state.status !== 'idle') return state;
    const speed = state.isMobile ? 0.2 : 0.15; // Smooth scaling
    const newX = Math.max(-4, Math.min(4, state.clawPosition[0] + (delta.x || 0) * speed));
    const newZ = Math.max(-4, Math.min(4, state.clawPosition[2] + (delta.z || 0) * speed));
    return { clawPosition: [newX, state.clawPosition[1], newZ] };
  }),
}));
