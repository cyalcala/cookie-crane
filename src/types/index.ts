export type GameStatus = 'lobby' | 'idle' | 'moving' | 'dropping' | 'grabbing' | 'returning' | 'success' | 'resetting';

export interface GameState {
  status: GameStatus;
  score: number;
  activeFortune: string | null;
  soundEnabled: boolean;
  isMobile: boolean;
  isDragging: boolean;
  clawPosition: [number, number, number];
  showConfetti: boolean;
}

export interface Fortune {
  id: number;
  message: string;
  category: string;
}

export interface ToyType {
  id: string;
  type: 'cube' | 'sphere' | 'torus' | 'gltf';
  color: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  modelUrl?: string;
}
