import React from 'react';
import { Position } from '../hooks/useGame';

interface GridProps {
  size: number;
  snake: Position[];
  food: Position;
}

export const Grid: React.FC<GridProps> = ({ size, snake, food }) => {
  // Create an array of size * size
  const cells = Array.from({ length: size * size }, (_, i) => {
    const x = i % size;
    const y = Math.floor(i / size);
    return { x, y };
  });

  return (
    <div
      className="relative grid bg-slate-900 border-2 border-cyan-500/50 rounded-sm overflow-hidden"
      style={{
        gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${size}, minmax(0, 1fr))`,
        width: '100%',
        aspectRatio: '1/1',
        boxShadow: '0 0 20px rgba(6, 182, 212, 0.2), inset 0 0 20px rgba(6, 182, 212, 0.1)',
      }}
    >
      {/* Grid lines background (optional, can be done with CSS background) */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
          backgroundSize: `${100 / size}% ${100 / size}%`
        }}
      />

      {cells.map((cell) => {
        const isSnakeHead = snake[0].x === cell.x && snake[0].y === cell.y;
        const isSnakeBody = snake.some(
          (segment, idx) => idx !== 0 && segment.x === cell.x && segment.y === cell.y
        );
        const isFood = food.x === cell.x && food.y === cell.y;

        let cellClass = 'w-full h-full relative z-10 ';
        let cellStyle: React.CSSProperties = {};

        if (isSnakeHead) {
          cellClass += 'bg-green-400 rounded-sm z-20';
          cellStyle = {
            boxShadow: '0 0 10px #4ade80, 0 0 20px #4ade80',
          };
        } else if (isSnakeBody) {
          cellClass += 'bg-green-500/80 rounded-sm';
          cellStyle = {
            boxShadow: '0 0 8px rgba(34, 197, 94, 0.6)',
          };
        } else if (isFood) {
          cellClass += 'bg-pink-500 rounded-full animate-pulse z-20';
          cellStyle = {
            boxShadow: '0 0 15px #ec4899, 0 0 30px #ec4899',
            transform: 'scale(0.8)',
          };
        }

        return (
          <div
            key={`${cell.x}-${cell.y}`}
            className="flex items-center justify-center p-[1px]"
          >
            <div className={cellClass} style={cellStyle} />
          </div>
        );
      })}
    </div>
  );
};
