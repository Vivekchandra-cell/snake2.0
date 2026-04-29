import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Direction, Point, GameState } from './types';
import { GRID_SIZE, INITIAL_SPEED, MIN_SPEED, SPEED_INCREMENT } from './constants';
import { Trophy, RefreshCw, Play, Pause } from 'lucide-react';

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(Direction.RIGHT);
  const [gameState, setGameState] = useState<GameState>('START');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  
  const gameLoopRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, []);

  const moveSnake = useCallback(() => {
    if (gameState !== 'PLAYING') return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case Direction.UP: newHead.y -= 1; break;
        case Direction.DOWN: newHead.y += 1; break;
        case Direction.LEFT: newHead.x -= 1; break;
        case Direction.RIGHT: newHead.x += 1; break;
      }

      // Wall collision
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setGameState('GAME_OVER');
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const newScore = s + 10;
          if (newScore > highScore) setHighScore(newScore);
          return newScore;
        });
        setSpeed(prev => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameState, generateFood, highScore]);

  useEffect(() => {
    if (gameState === 'PLAYING') {
      gameLoopRef.current = window.setInterval(moveSnake, speed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [gameState, moveSnake, speed]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== Direction.DOWN) setDirection(Direction.UP); break;
        case 'ArrowDown': if (direction !== Direction.UP) setDirection(Direction.DOWN); break;
        case 'ArrowLeft': if (direction !== Direction.RIGHT) setDirection(Direction.LEFT); break;
        case 'ArrowRight': if (direction !== Direction.LEFT) setDirection(Direction.RIGHT); break;
        case ' ': // Space to start/pause
          if (gameState === 'START' || gameState === 'GAME_OVER') resetGame();
          else setGameState(prev => prev === 'PLAYING' ? 'PAUSED' : 'PLAYING');
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, gameState]);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection(Direction.RIGHT);
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setGameState('PLAYING');
    generateFood([{ x: 10, y: 10 }]);
  };

  return (
    <div className="relative flex flex-col items-center justify-center h-full p-4">
      {/* Game Board */}
      <div 
        ref={containerRef}
        className="relative w-[400px] h-[400px] bg-[#050505] border border-neon-green/40 rounded-sm overflow-hidden group"
      >
        <div className="absolute inset-0 scanlines opacity-20" />
        
        {/* Render Snake */}
        {snake.map((segment, index) => (
          <motion.div
            key={`${index}-${segment.x}-${segment.y}`}
            initial={index === 0 ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(segment.x * 100) / GRID_SIZE}%`,
              top: `${(segment.y * 100) / GRID_SIZE}%`,
              backgroundColor: index === 0 ? 'var(--color-neon-green)' : 'rgba(0, 255, 65, 0.5)',
              boxShadow: index === 0 ? '0 0 15px var(--color-neon-green)' : '0 0 5px rgba(0, 255, 65, 0.3)',
              border: index === 0 ? '1px solid white' : 'none',
              zIndex: 5
            }}
          />
        ))}

        {/* Render Food */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            boxShadow: ['0 0 10px var(--color-neon-magenta)', '0 0 25px var(--color-neon-magenta)', '0 0 10px var(--color-neon-magenta)']
          }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="absolute rounded-sm"
          style={{
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            left: `${(food.x * 100) / GRID_SIZE}%`,
            top: `${(food.y * 100) / GRID_SIZE}%`,
            backgroundColor: 'var(--color-neon-magenta)',
            zIndex: 4
          }}
        />

        {/* Cursor Info Overlay */}
        <div className="absolute top-4 left-4 text-[10px] bg-black/80 px-2 py-1 border border-neon-green/30 z-10 font-mono">
          SNAKE_CURSOR: [{snake[0].x.toString().padStart(2, '0')},{snake[0].y.toString().padStart(2, '0')}]
        </div>

        {/* Overlays */}
        <AnimatePresence>
          {gameState === 'START' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-[#050505]/95 z-20 backdrop-blur-sm"
            >
              <h2 className="text-6xl font-black neon-text-white mb-2 italic tracking-tighter">NEON<span className="text-neon-magenta">SNAKE</span></h2>
              <p className="text-[10px] tracking-[0.4em] uppercase opacity-40 mb-8 font-bold text-neon-green">Neural Rhythm Interface v2.04</p>
              <button 
                onClick={resetGame}
                className="flex items-center gap-3 px-10 py-4 bg-neon-green text-black font-black uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,255,65,0.4)]"
              >
                <Play size={20} fill="currentColor" />
                Initiate Terminal
              </button>
            </motion.div>
          )}

          {gameState === 'PAUSED' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-20 backdrop-blur-sm"
            >
              <h2 className="text-4xl font-black text-white mb-8 tracking-[0.2em] italic">LOOP_HALTED</h2>
              <button 
                onClick={() => setGameState('PLAYING')}
                className="w-20 h-20 rounded-full border-2 border-neon-green flex items-center justify-center hover:bg-neon-green/10 transition-colors shadow-[0_0_15px_rgba(0,255,65,0.2)]"
              >
                <Play size={32} className="ml-1 text-neon-green fill-neon-green" />
              </button>
            </motion.div>
          )}

          {gameState === 'GAME_OVER' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/95 z-20"
            >
              <h2 className="text-5xl font-black text-white mb-2 uppercase italic tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">Terminated</h2>
              <p className="text-2xl text-neon-green font-black mb-8 border-y border-neon-green/20 py-2 px-8 uppercase">Score: {score.toString().padStart(4, '0')}</p>
              <button 
                onClick={resetGame}
                className="flex items-center gap-2 px-10 py-4 bg-white text-black font-black uppercase tracking-widest hover:bg-neon-magenta hover:text-white transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]"
              >
                <RefreshCw size={20} />
                Hard Restart
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
