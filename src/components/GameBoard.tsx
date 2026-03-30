import React from 'react';
import { useGame } from '../hooks/useGame';
import { Grid } from './Grid';
import { Overlay } from './Overlay';

export const GameBoard: React.FC = () => {
  const {
    snake,
    food,
    status,
    score,
    bestScore,
    startGame,
    pauseGame,
    resetGame,
    gridSize,
  } = useGame();

  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-6">
      {/* Score Board */}
      <div className="flex justify-between items-center bg-slate-900/80 p-4 border border-cyan-500/30 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.15)]">
        <div className="flex flex-col">
          <span className="text-cyan-500/70 text-xs font-bold tracking-widest mb-1">SCORE</span>
          <span 
            className="text-2xl font-bold text-cyan-400"
            style={{ textShadow: '0 0 10px rgba(34, 211, 238, 0.5)' }}
          >
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        
        <div className="flex flex-col items-end">
          <span className="text-pink-500/70 text-xs font-bold tracking-widest mb-1">BEST</span>
          <span 
            className="text-2xl font-bold text-pink-400"
            style={{ textShadow: '0 0 10px rgba(236, 72, 153, 0.5)' }}
          >
            {bestScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      {/* Game Area */}
      <div className="relative w-full aspect-square bg-slate-950 rounded-lg p-2 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
        <div className="absolute inset-0 border border-slate-800 rounded-lg pointer-events-none" />
        
        {/* The Grid */}
        <Grid size={gridSize} snake={snake} food={food} />

        {/* Overlay for Game States */}
        <Overlay status={status} onStart={startGame} onReset={resetGame} />
      </div>

      {/* Controls / Info */}
      <div className="flex justify-between items-center px-2">
        <div className="text-slate-500 text-xs flex gap-4">
          <span>[W/A/S/D] MOVE</span>
          <span>[SPACE] PAUSE</span>
        </div>
        <button
          onClick={status === 'PLAYING' ? pauseGame : startGame}
          className="text-cyan-500 hover:text-cyan-300 text-sm font-bold uppercase tracking-wider transition-colors"
        >
          {status === 'PLAYING' ? 'Pause' : status === 'PAUSED' ? 'Resume' : ''}
        </button>
      </div>
    </div>
  );
};
