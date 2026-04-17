export type Position = { x: number; y: number };

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export type GameStatus = 'idle' | 'playing' | 'paused' | 'gameover';

export type Difficulty = 'easy' | 'normal' | 'hard';

export type SpecialBeanType = 'speed' | 'invincible' | 'bonus' | 'slow';

export interface SpecialBean {
  id: string;
  position: Position;
  type: SpecialBeanType;
  expiresAt: number;
}

export interface GameState {
  snake: Position[];
  direction: Direction;
  nextDirection: Direction;
  food: Position | null;
  barriers: Position[];
  specialBeans: SpecialBean[];
  score: number;
  highScore: number;
  status: GameStatus;
  difficulty: Difficulty;
  activeEffects: {
    invincible: boolean;
    slowMotion: boolean;
    speedBoost: boolean;
  };
}

export interface GameConfig {
  gridSize: number;
  tickRates: Record<Difficulty, number>;
  barrierCounts: Record<Difficulty, number>;
  beanFrequency: Record<Difficulty, number>;
}

export const DIFFICULTY_SETTINGS: Record<Difficulty, { speed: number; barriers: number; beanChance: number }> = {
  easy: { speed: 200, barriers: 5, beanChance: 0.1 },
  normal: { speed: 150, barriers: 10, beanChance: 0.15 },
  hard: { speed: 100, barriers: 15, beanChance: 0.2 },
};

export const SPECIAL_BEAN_COLORS: Record<SpecialBeanType, string> = {
  speed: '#FFFF00',      // Yellow - speed boost
  invincible: '#00FFFF', // Cyan - invincibility
  bonus: '#FF00FF',      // Magenta - extra points
  slow: '#FF6600',       // Orange - slow motion
};

export const SPECIAL_BEAN_EFFECTS: Record<SpecialBeanType, { duration: number; points: number }> = {
  speed: { duration: 5000, points: 15 },
  invincible: { duration: 5000, points: 20 },
  bonus: { duration: 0, points: 50 },
  slow: { duration: 7000, points: 10 },
};

export const DEFAULT_CONFIG: GameConfig = {
  gridSize: 20,
  tickRates: { easy: 200, normal: 150, hard: 100 },
  barrierCounts: { easy: 5, normal: 10, hard: 15 },
  beanFrequency: { easy: 10, normal: 15, hard: 20 },
};