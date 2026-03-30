import React from 'react';
import { GameState } from '../hooks/useGame';

interface OverlayProps {
  status: GameState;
  onStart: () => void;
  onReset: () => void;
}

export const Overlay: React.FC<OverlayProps> = ({ status, onStart, onReset }) => {
  if (status === 'PLAYING') return null;

  let title = '';
  let buttonText = '';
  let buttonAction = onStart;

  switch (status) {
    case 'IDLE':
      title = 'SNAKE NEON';
      buttonText = 'INSERT COIN (START)';
      break;
    case 'PAUSED':
      title = 'PAUSED';
      buttonText = 'RESUME';
      break;
    case 'GAME_OVER':
      title = 'GAME OVER';
      buttonText = 'TRY AGAIN';
      buttonAction = onReset;
      break;
  }

  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm">
      <h2 
        className="text-4xl md:text-5xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 tracking-widest text-center"
        style={{
          textShadow: '0 0 20px rgba(34, 211, 238, 0.5), 0 0 40px rgba(34, 211, 238, 0.3)',
        }}
      >
        {title}
      </h2>
      
      <button
        onClick={buttonAction}
        className="group relative px-6 py-3 font-bold text-cyan-400 border-2 border-cyan-500 uppercase tracking-wider overflow-hidden transition-all hover:scale-105 active:scale-95 focus:outline-none"
        style={{
          boxShadow: '0 0 10px rgba(6, 182, 212, 0.3), inset 0 0 10px rgba(6, 182, 212, 0.3)',
        }}
      >
        {/* Button hover effect background */}
        <div className="absolute inset-0 bg-cyan-500 translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-300 ease-in-out z-0" />
        
        <span className="relative z-10 group-hover:text-slate-950 transition-colors duration-300">
          {buttonText}
        </span>
      </button>

      {status === 'IDLE' && (
        <p className="mt-8 text-cyan-500/60 text-sm animate-pulse">
          Use Arrow Keys or WASD to move
        </p>
      )}
    </div>
  );
};
