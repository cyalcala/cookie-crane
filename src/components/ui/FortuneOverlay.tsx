'use client';

import { useGameState } from '@/store/useGameState';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Trophy } from 'lucide-react';

export default function FortuneOverlay() {
  const { activeFortune, setFortune } = useGameState();

  return (
    <AnimatePresence>
      {activeFortune && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-6"
          onClick={() => setFortune(null)}
        >
          <motion.div
            initial={{ scale: 0.8, y: 50, rotate: -2 }}
            animate={{ scale: 1, y: 0, rotate: 0 }}
            exit={{ scale: 1.1, opacity: 0 }}
            className="glass-morphism relative w-full max-w-sm rounded-[2.5rem] bg-zinc-900 px-8 py-12 text-center shadow-[0_0_50px_rgba(255,45,133,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute -top-12 left-1/2 -translate-x-1/2">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-neon-pink shadow-[0_0_20px_#ff2d85]">
                <Trophy size={40} className="text-white" />
              </div>
            </div>

            <div className="mb-8 mt-6">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-neon-pink">Digital Fortune</span>
              <h2 className="mt-4 text-2xl font-black text-white leading-tight">
                {activeFortune}
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              <button
                onClick={() => setFortune(null)}
                className="w-full rounded-2xl bg-white py-4 text-sm font-bold uppercase tracking-widest text-black transition-all active:scale-95"
              >
                Continue Playing
              </button>
              
              <div className="flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                <Sparkles size={12} />
                Unlocked by Cookie Crane v1.0
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
