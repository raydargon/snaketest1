import { useState, useCallback, useEffect, useRef } from 'react';
import {
  GameState,
  Position,
  Direction,
  GameStatus,
  Difficulty,
  SpecialBean,
  SpecialBeanType,
  DEFAULT_CONFIG,
  DIFFICULTY_SETTINGS,
  SPECIAL_BEAN_EFFECTS,
} from '@/types/game';

const GRID_SIZE = DEFAULT_CONFIG.gridSize;
const INITIAL_SNAKE: Position[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';

function getRandomPosition(occupied: Position[]): Position {
  let position: Position;
  do {
    position = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (occupied.some((p) => p.x === position.x && p.y === position.y));
  return position;
}

function generateBarriers(count: number, snake: Position[]): Position[] {
  const barriers: Position[] = [];
  const occupied = [...snake];

  while (barriers.length < count) {
    const barrier = getRandomPosition(occupied);
    barriers.push(barrier);
    occupied.push(barrier);
  }
  return barriers;
}

function generateSpecialBean(
  snake: Position[],
  barriers: Position[],
  food: Position | null,
  existingBeans: SpecialBean[]
): SpecialBean | null {
  const occupied = [...snake, ...barriers];
  if (food) occupied.push(food);
  existingBeans.forEach((b) => occupied.push(b.position));

  const position = getRandomPosition(occupied);
  const types: SpecialBeanType[] = ['speed', 'invincible', 'bonus', 'slow'];
  const type = types[Math.floor(Math.random() * types.length)];

  return {
    id: Math.random().toString(36).substr(2, 9),
    position,
    type,
    expiresAt: Date.now() + 10000,
  };
}

export function useSnakeGame() {
  const [gameState, setGameState] = useState<GameState>({
    snake: INITIAL_SNAKE,
    direction: INITIAL_DIRECTION,
    nextDirection: INITIAL_DIRECTION,
    food: null,
    barriers: [],
    specialBeans: [],
    score: 0,
    highScore: 0,
    status: 'idle',
    difficulty: 'normal',
    activeEffects: { invincible: false, slowMotion: false, speedBoost: false },
  });

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const effectsRef = useRef<{ invincible: boolean; slowMotion: boolean; speedBoost: boolean }>({ invincible: false, slowMotion: false, speedBoost: false });

  const getTickRate = useCallback(() => {
    const baseRate = DIFFICULTY_SETTINGS[gameState.difficulty].speed;
    let tickRate = baseRate;
    if (gameState.activeEffects.slowMotion) tickRate *= 1.5;
    if (gameState.activeEffects.speedBoost) tickRate *= 0.5;
    return tickRate;
  }, [gameState.difficulty, gameState.activeEffects.slowMotion, gameState.activeEffects.speedBoost]);

  const startGame = useCallback((difficulty: Difficulty = 'normal') => {
    const snake = INITIAL_SNAKE;
    const barriers = generateBarriers(DIFFICULTY_SETTINGS[difficulty].barriers, snake);
    const food = getRandomPosition([...snake, ...barriers]);

    setGameState({
      snake,
      direction: INITIAL_DIRECTION,
      nextDirection: INITIAL_DIRECTION,
      food,
      barriers,
      specialBeans: [],
      score: 0,
      highScore: parseInt(localStorage.getItem('snakeHighScore') || '0'),
      status: 'playing',
      difficulty,
      activeEffects: { invincible: false, slowMotion: false, speedBoost: false },
    });

    effectsRef.current = { invincible: false, slowMotion: false, speedBoost: false };
  }, []);

  const changeDirection = useCallback((newDirection: Direction) => {
    setGameState((prev) => {
      const current = prev.direction;
      const isOpposite =
        (current === 'UP' && newDirection === 'DOWN') ||
        (current === 'DOWN' && newDirection === 'UP') ||
        (current === 'LEFT' && newDirection === 'RIGHT') ||
        (current === 'RIGHT' && newDirection === 'LEFT');

      if (isOpposite) return prev;
      return { ...prev, nextDirection: newDirection };
    });
  }, []);

  const checkCollision = useCallback((head: Position, snake: Position[], barriers: Position[]): boolean => {
    // Wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      return true;
    }

    // Self collision (skip head)
    if (!effectsRef.current.invincible) {
      for (let i = 1; i < snake.length; i++) {
        if (snake[i].x === head.x && snake[i].y === head.y) {
          return true;
        }
      }
    }

    // Barrier collision
    if (!effectsRef.current.invincible) {
      for (const barrier of barriers) {
        if (barrier.x === head.x && barrier.y === head.y) {
          return true;
        }
      }
    }

    return false;
  }, []);

  const gameTick = useCallback(() => {
    setGameState((prev) => {
      if (prev.status !== 'playing') return prev;

      const direction = prev.nextDirection;
      const head = prev.snake[0];
      let newHead: Position;

      switch (direction) {
        case 'UP': newHead = { x: head.x, y: head.y - 1 }; break;
        case 'DOWN': newHead = { x: head.x, y: head.y + 1 }; break;
        case 'LEFT': newHead = { x: head.x - 1, y: head.y }; break;
        case 'RIGHT': newHead = { x: head.x + 1, y: head.y }; break;
      }

      if (checkCollision(newHead, prev.snake, prev.barriers)) {
        const newHighScore = Math.max(prev.score, prev.highScore);
        localStorage.setItem('snakeHighScore', newHighScore.toString());
        return { ...prev, status: 'gameover', highScore: newHighScore };
      }

      const newSnake = [newHead, ...prev.snake];
      let newScore = prev.score;
      let newFood = prev.food;
      const newEffects = { ...prev.activeEffects };
      let newSpecialBeans = [...prev.specialBeans];

      // Check food collision
      if (prev.food && newHead.x === prev.food.x && newHead.y === prev.food.y) {
        newScore += 10;
        newFood = getRandomPosition([...newSnake, ...prev.barriers, ...newSpecialBeans.map((b) => b.position)]);
      } else {
        newSnake.pop();
      }

      // Check special beans
      const beanIndex = newSpecialBeans.findIndex(
        (b) => b.position.x === newHead.x && b.position.y === newHead.y
      );
      if (beanIndex !== -1) {
        const bean = newSpecialBeans[beanIndex];
        const effect = SPECIAL_BEAN_EFFECTS[bean.type];
        newScore += effect.points;

        if (bean.type === 'speed' || bean.type === 'invincible' || bean.type === 'slow') {
          const duration = effect.duration;
          if (bean.type === 'invincible') {
            newEffects.invincible = true;
            effectsRef.current.invincible = true;
          }
          if (bean.type === 'slow') {
            newEffects.slowMotion = true;
            effectsRef.current.slowMotion = true;
          }
          if (bean.type === 'speed') {
            newEffects.speedBoost = true;
            effectsRef.current.speedBoost = true;
          }

          setTimeout(() => {
            if (bean.type === 'invincible') {
              effectsRef.current.invincible = false;
              setGameState((s) => ({ ...s, activeEffects: { ...s.activeEffects, invincible: false } }));
            }
            if (bean.type === 'slow') {
              effectsRef.current.slowMotion = false;
              setGameState((s) => ({ ...s, activeEffects: { ...s.activeEffects, slowMotion: false } }));
            }
            if (bean.type === 'speed') {
              effectsRef.current.speedBoost = false;
              setGameState((s) => ({ ...s, activeEffects: { ...s.activeEffects, speedBoost: false } }));
            }
          }, duration);
        }

        newSpecialBeans.splice(beanIndex, 1);
      }

      // Spawn new special beans
      if (Math.random() < DIFFICULTY_SETTINGS[prev.difficulty].beanChance / 100 && newSpecialBeans.length < 3) {
        const newBean = generateSpecialBean(newSnake, prev.barriers, newFood, newSpecialBeans);
        if (newBean) newSpecialBeans.push(newBean);
      }

      // Clean expired beans
      const now = Date.now();
      newSpecialBeans = newSpecialBeans.filter((b) => b.expiresAt > now);

      return {
        ...prev,
        snake: newSnake,
        direction,
        food: newFood,
        score: newScore,
        specialBeans: newSpecialBeans,
        activeEffects: newEffects,
      };
    });
  }, [checkCollision]);

  useEffect(() => {
    if (gameState.status === 'playing') {
      const tickRate = getTickRate();
      intervalRef.current = setInterval(gameTick, tickRate);
      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    }
  }, [gameState.status, getTickRate, gameTick]);

  const pauseGame = useCallback(() => {
    setGameState((prev) => ({ ...prev, status: 'paused' }));
  }, []);

  const resumeGame = useCallback(() => {
    setGameState((prev) => ({ ...prev, status: 'playing' }));
  }, []);

  const restartGame = useCallback(() => {
    startGame(gameState.difficulty);
  }, [startGame, gameState.difficulty]);

  return {
    gameState,
    startGame,
    changeDirection,
    pauseGame,
    resumeGame,
    restartGame,
  };
}