import React from 'react';
import { GameBoard } from './components/GameBoard';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorative Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Grid lines background */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(to right, #06b6d4 1px, transparent 1px), linear-gradient(to bottom, #06b6d4 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(60deg) translateY(-100px) translateZ(-200px)',
            transformOrigin: 'top center'
          }}
        />
        
        {/* Glow gradients */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-pink-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full">
        <h1 
          className="text-center text-4xl md:text-5xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-500 tracking-widest uppercase"
          style={{
            textShadow: '0 0 10px rgba(74, 222, 128, 0.3)',
          }}
        >
          Neon Snake
        </h1>
        
        <GameBoard />
        
        <div className="mt-12 text-center text-slate-500 text-xs tracking-widest">
          CREATED BY TRAE AI • RETRO ARCADE EDITION
        </div>
      </div>
    </div>
  );
}

export default App;
