import { useGameState } from '@/store/useGameState';
import { Volume2, VolumeX, Ghost } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import VirtualJoystick from './VirtualJoystick';

export default function MobileHUD() {
  const { score, status, setStatus, soundEnabled, toggleSound, isMobile } = useGameState();

  const handleDrop = () => {
    if (status === 'idle') {
      setStatus('dropping');
    }
  };

  return (
    <div className="pointer-events-none fixed inset-0 flex flex-col justify-between p-6 sm:p-10">
      {/* Upper HUD */}
      <div className="flex w-full items-start justify-between">
        <div className="glass-morphism pointer-events-auto flex flex-col gap-1 rounded-2xl px-6 py-4 shadow-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">Prize Pool</span>
          <span className="text-3xl font-black text-white glow-pink">{score}</span>
        </div>

        <button 
          onClick={toggleSound}
          className="glass-morphism pointer-events-auto flex h-14 w-14 items-center justify-center rounded-2xl transition-all active:scale-95"
        >
          {soundEnabled ? (
            <Volume2 className="text-white" size={24} />
          ) : (
            <VolumeX className="text-zinc-500" size={24} />
          )}
        </button>
      </div>

      {/* Center Status (Mobile Only) */}
      <AnimatePresence>
        {status !== 'idle' && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex w-full justify-center"
          >
            <div className="glass-morphism rounded-full px-6 py-2 text-sm font-bold uppercase tracking-tighter text-neon-pink">
              System: {status}...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lower Controls Area */}
      <div className="flex w-full items-end justify-between gap-4 pb-4">
        {/* Joystick on Left */}
        <VirtualJoystick />

        {/* Action Button on Right */}
        <button
          onClick={handleDrop}
          disabled={status !== 'idle'}
          className={`glass-morphism pointer-events-auto group relative flex h-32 w-full max-w-[180px] items-center justify-center overflow-hidden rounded-[2.5rem] transition-all active:scale-95 disabled:opacity-50`}
        >
          <div className="absolute inset-0 bg-neon-pink/10 transition-colors group-hover:bg-neon-pink/20" />
          <span className="relative z-10 text-xl font-black uppercase tracking-widest text-white glow-pink">
            {status === 'idle' ? 'Drop' : 'Wait'}
          </span>
        </button>
      </div>
    </div>
  );
}
