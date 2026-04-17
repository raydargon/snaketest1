'use client';

import React, { useEffect, useCallback } from 'react';
import { GameState, Difficulty, SPECIAL_BEAN_COLORS, SPECIAL_BEAN_EFFECTS } from '@/types/game';
import { GameBoard } from './GameBoard';

interface GameUIProps {
  gameState: GameState;
  onStart: (difficulty: Difficulty) => void;
  onDirectionChange: (direction: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT') => void;
  onPause: () => void;
  onResume: () => void;
  onRestart: () => void;
}

export function GameUI({
  gameState,
  onStart,
  onDirectionChange,
  onPause,
  onResume,
  onRestart,
}: GameUIProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (gameState.status === 'idle' || gameState.status === 'gameover') return;

      if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
        if (gameState.status === 'paused') {
          onResume();
        } else {
          onPause();
        }
        return;
      }

      const keyMap: Record<string, 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'> = {
        ArrowUp: 'UP',
        w: 'UP',
        W: 'UP',
        ArrowDown: 'DOWN',
        s: 'DOWN',
        S: 'DOWN',
        ArrowLeft: 'LEFT',
        a: 'LEFT',
        A: 'LEFT',
        ArrowRight: 'RIGHT',
        d: 'RIGHT',
        D: 'RIGHT',
      };

      const direction = keyMap[e.key];
      if (direction) {
        e.preventDefault();
        onDirectionChange(direction);
      }
    },
    [gameState.status, onDirectionChange, onPause, onResume]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const renderDifficultySelector = () => (
    <div style={styles.difficultyContainer}>
      <div style={styles.title}>SNAKE GAME</div>
      <div style={styles.subtitle}>Select Difficulty</div>
      <div style={styles.buttonGroup}>
        {(['easy', 'normal', 'hard'] as Difficulty[]).map((diff) => (
          <button
            key={diff}
            onClick={() => onStart(diff)}
            style={{
              ...styles.button,
              backgroundColor: diff === 'easy' ? '#22c55e' : diff === 'normal' ? '#eab308' : '#ef4444',
            }}
          >
            {diff.toUpperCase()}
          </button>
        ))}
      </div>
      <div style={styles.controls}>
        <p>Arrow Keys or WASD to move</p>
        <p>P or Escape to pause</p>
      </div>
    </div>
  );

  const renderActiveEffects = () => {
    const effects = [];
    if (gameState.activeEffects.invincible) {
      effects.push(
        <span key="invincible" style={{ ...styles.effectBadge, backgroundColor: '#00FFFF', color: '#000' }}>
          INVINCIBLE
        </span>
      );
    }
    if (gameState.activeEffects.slowMotion) {
      effects.push(
        <span key="slow" style={{ ...styles.effectBadge, backgroundColor: '#FF6600', color: '#fff' }}>
          SLOW
        </span>
      );
    }
    if (gameState.activeEffects.speedBoost) {
      effects.push(
        <span key="speed" style={{ ...styles.effectBadge, backgroundColor: '#FFFF00', color: '#000' }}>
          SPEED
        </span>
      );
    }
    return effects.length > 0 ? <div style={styles.effectsContainer}>{effects}</div> : null;
  };

  const renderSpecialBeanLegend = () => (
    <div style={styles.legend}>
      <div style={styles.legendTitle}>Special Beans</div>
      {Object.entries(SPECIAL_BEAN_COLORS).map(([type, color]) => (
        <div key={type} style={styles.legendItem}>
          <div style={{ ...styles.legendColor, backgroundColor: color }} />
          <span>
            {type.toUpperCase()}: +{SPECIAL_BEAN_EFFECTS[type as keyof typeof SPECIAL_BEAN_EFFECTS].points} pts
          </span>
        </div>
      ))}
    </div>
  );

  if (gameState.status === 'idle') {
    return renderDifficultySelector();
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.scoreBoard}>
          <div style={styles.score}>Score: {gameState.score}</div>
          <div style={styles.highScore}>High Score: {gameState.highScore}</div>
          <div style={styles.difficulty}>Difficulty: {gameState.difficulty.toUpperCase()}</div>
        </div>
        {renderActiveEffects()}
      </div>

      <GameBoard gameState={gameState} />

      <div style={styles.controlsBar}>
        {gameState.status === 'paused' ? (
          <button onClick={onResume} style={styles.actionButton}>
            RESUME (P)
          </button>
        ) : gameState.status === 'playing' ? (
          <button onClick={onPause} style={styles.actionButton}>
            PAUSE (P)
          </button>
        ) : gameState.status === 'gameover' ? (
          <div style={styles.gameOverContainer}>
            <button onClick={onRestart} style={styles.actionButton}>
              PLAY AGAIN
            </button>
            <button onClick={() => onStart(gameState.difficulty)} style={styles.actionButton}>
              NEW GAME
            </button>
          </div>
        ) : null}
      </div>

      {renderSpecialBeanLegend()}

      <div style={styles.backButton}>
        <button onClick={onRestart} style={styles.smallButton}>
          ← Back to Menu
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 16,
    padding: 20,
    fontFamily: "'Courier New', monospace",
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: 440,
    alignItems: 'flex-start',
  },
  scoreBoard: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  score: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#22c55e',
  },
  highScore: {
    fontSize: 14,
    color: '#eab308',
  },
  difficulty: {
    fontSize: 12,
    color: '#9ca3af',
  },
  effectsContainer: {
    display: 'flex',
    gap: 8,
  },
  effectBadge: {
    padding: '4px 8px',
    borderRadius: 4,
    fontSize: 10,
    fontWeight: 'bold',
  },
  controlsBar: {
    display: 'flex',
    gap: 12,
  },
  actionButton: {
    padding: '12px 24px',
    fontSize: 14,
    fontWeight: 'bold',
    backgroundColor: '#4f46e5',
    color: '#fff',
    border: 'none',
    borderRadius: 4,
    cursor: 'pointer',
    fontFamily: "'Courier New', monospace",
  },
  gameOverContainer: {
    display: 'flex',
    gap: 12,
  },
  legend: {
    marginTop: 8,
    padding: 12,
    backgroundColor: '#1f2937',
    borderRadius: 8,
    width: '100%',
    maxWidth: 440,
  },
  legendTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#9ca3af',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 11,
    color: '#d1d5db',
    marginBottom: 4,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 2,
    border: '1px solid #fff',
  },
  backButton: {
    marginTop: 8,
  },
  smallButton: {
    padding: '8px 16px',
    fontSize: 12,
    backgroundColor: '#374151',
    color: '#fff',
    border: 'none',
    borderRadius: 4,
    cursor: 'pointer',
    fontFamily: "'Courier New', monospace",
  },
  difficultyContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 24,
    padding: 32,
    backgroundColor: '#1f2937',
    borderRadius: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#22c55e',
    fontFamily: "'Courier New', monospace",
    letterSpacing: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
  },
  buttonGroup: {
    display: 'flex',
    gap: 12,
  },
  button: {
    padding: '16px 32px',
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    fontFamily: "'Courier New', monospace",
  },
  controls: {
    textAlign: 'center',
    color: '#6b7280',
    fontSize: 12,
  },
};