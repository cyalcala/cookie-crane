'use client';

import { useEffect, useRef } from 'react';
import { Howl } from 'howler';
import { useGameState } from '@/store/useGameState';

export function useAudio() {
  const soundEnabled = useGameState((state) => state.soundEnabled);
  const status = useGameState((state) => state.status);
  
  const sounds = useRef<{ [key: string]: Howl }>({});

  useEffect(() => {
    sounds.current = {
      move: new Howl({ src: ['/audio/move.mp3'], loop: true, volume: 0.2 }),
      clack: new Howl({ src: ['/audio/clack.mp3'], volume: 1.0 }),
      success: new Howl({ src: ['/audio/success.mp3'], volume: 0.8 }),
      confetti: new Howl({ src: ['/audio/confetti.mp3'], volume: 0.6 }),
    };

    return () => {
      Object.values(sounds.current).forEach((s) => s.unload());
    };
  }, []);

  useEffect(() => {
    if (!soundEnabled) {
      Object.values(sounds.current).forEach((s) => s.mute(true));
    } else {
      Object.values(sounds.current).forEach((s) => s.mute(false));
    }
  }, [soundEnabled]);

  useEffect(() => {
    if (status === 'moving' && sounds.current.move) {
      sounds.current.move.play();
    } else {
      sounds.current.move?.stop();
    }

    if (status === 'grabbing' && sounds.current.clack) {
      sounds.current.clack.play();
    }
    if (status === 'success' && sounds.current.success) {
      sounds.current.success.play();
    }
    if (status === 'dropping' && sounds.current.clack) {
      sounds.current.clack.play();
    }
  }, [status]);

  return sounds.current;
}
