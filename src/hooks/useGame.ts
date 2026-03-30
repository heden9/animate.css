import { useState, useEffect, useCallback, useRef } from 'react';

export type GameState = 'IDLE' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

export interface Position {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SPEED = 150; // ms per tick
const SPEED_INCREMENT = 2; // decrease ms per food
const MIN_SPEED = 50;

const INITIAL_SNAKE: Position[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];

const INITIAL_DIRECTION: Position = { x: 0, y: -1 }; // Up

export function useGame() {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Position>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Position>({ x: 5, y: 5 });
  const [status, setStatus] = useState<GameState>('IDLE');
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem('snake_best_score');
    return saved ? parseInt(saved, 10) : 0;
  });
  
  const directionRef = useRef(direction);
  const nextDirectionRef = useRef(direction);
  
  // Store the current speed to adjust it during gameplay
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const generateFood = useCallback((currentSnake: Position[]): Position => {
    let newFood: Position;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Ensure food doesn't spawn on snake
      const onSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = useCallback(() => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    nextDirectionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setFood(generateFood(INITIAL_SNAKE));
    setStatus('PLAYING');
  }, [generateFood]);

  const pauseGame = useCallback(() => {
    if (status === 'PLAYING') setStatus('PAUSED');
    else if (status === 'PAUSED') setStatus('PLAYING');
  }, [status]);

  const startGame = useCallback(() => {
    if (status === 'IDLE' || status === 'GAME_OVER') {
      resetGame();
    } else if (status === 'PAUSED') {
      setStatus('PLAYING');
    }
  }, [status, resetGame]);

  useEffect(() => {
    if (score > bestScore) {
      setBestScore(score);
      localStorage.setItem('snake_best_score', score.toString());
    }
  }, [score, bestScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && (status === 'PLAYING' || status === 'PAUSED')) {
        pauseGame();
        return;
      }

      if (status !== 'PLAYING') return;

      const currentDir = directionRef.current;
      let newDir = currentDir;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) newDir = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) newDir = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) newDir = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) newDir = { x: 1, y: 0 };
          break;
      }

      nextDirectionRef.current = newDir;
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [status, pauseGame]);

  useEffect(() => {
    if (status !== 'PLAYING') return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        directionRef.current = nextDirectionRef.current;
        const currentDir = directionRef.current;
        const head = prevSnake[0];
        const newHead = {
          x: head.x + currentDir.x,
          y: head.y + currentDir.y,
        };

        // Check collision with walls
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setStatus('GAME_OVER');
          return prevSnake;
        }

        // Check collision with self
        const isSelfCollision = prevSnake.some(
          (segment, index) =>
            // Ignore the last segment since it will move forward
            index !== prevSnake.length - 1 &&
            segment.x === newHead.x &&
            segment.y === newHead.y
        );

        if (isSelfCollision) {
          setStatus('GAME_OVER');
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check if ate food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setSpeed((s) => Math.max(MIN_SPEED, s - SPEED_INCREMENT));
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); // Remove tail if no food eaten
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, speed);
    return () => clearInterval(intervalId);
  }, [status, speed, food, generateFood]);

  return {
    snake,
    food,
    status,
    score,
    bestScore,
    startGame,
    pauseGame,
    resetGame,
    gridSize: GRID_SIZE,
  };
}
