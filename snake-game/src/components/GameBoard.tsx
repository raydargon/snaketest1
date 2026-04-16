import React from 'react';
import { GameState, SPECIAL_BEAN_COLORS, Position } from '@/types/game';

interface GameBoardProps {
  gameState: GameState;
  gridSize?: number;
}

const CELL_SIZE = 20;

function getBeanColor(type: string): string {
  return SPECIAL_BEAN_COLORS[type as keyof typeof SPECIAL_BEAN_COLORS] || '#FF0000';
}

export function GameBoard({ gameState, gridSize = 20 }: GameBoardProps) {
  const { snake, food, barriers, specialBeans, status, activeEffects } = gameState;

  const renderCell = (x: number, y: number) => {
    const isSnake = snake.some((s) => s.x === x && s.y === y);
    const isHead = snake[0]?.x === x && snake[0]?.y === y;
    const isFood = food?.x === x && food?.y === y;
    const isBarrier = barriers.some((b) => b.x === x && b.y === y);
    const bean = specialBeans.find((b) => b.position.x === x && b.position.y === y);

    let backgroundColor = '#1a1a2e';
    let borderColor = '#16213e';

    if (isBarrier) {
      backgroundColor = '#4a4a6a';
      borderColor = '#6a6a8a';
    } else if (bean) {
      backgroundColor = getBeanColor(bean.type);
      borderColor = '#ffffff';
    } else if (isFood) {
      backgroundColor = '#22c55e';
      borderColor = '#4ade80';
    } else if (isSnake) {
      if (isHead) {
        backgroundColor = activeEffects.invincible ? '#00FFFF' : '#06b6d4';
        borderColor = '#ffffff';
      } else {
        backgroundColor = activeEffects.invincible ? '#00FFFF' : '#0891b2';
        borderColor = '#06b6d4';
      }
    }

    return (
      <div
        key={`${x}-${y}`}
        style={{
          width: CELL_SIZE,
          height: CELL_SIZE,
          backgroundColor,
          border: `1px solid ${borderColor}`,
          boxSizing: 'border-box',
        }}
      />
    );
  };

  const boardStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: `repeat(${gridSize}, ${CELL_SIZE}px)`,
    gap: 0,
    border: '4px solid #4a4a6a',
    padding: 4,
    backgroundColor: '#0f0f1a',
    imageRendering: 'pixelated',
  };

  const cells = [];
  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      cells.push(renderCell(x, y));
    }
  }

  return (
    <div style={{ position: 'relative' }}>
      <div style={boardStyle}>{cells}</div>
      {status === 'gameover' && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 16,
          }}
        >
          <div style={{ marginBottom: 16, color: '#ff0000' }}>GAME OVER</div>
          <div style={{ fontSize: 12 }}>Final Score: {gameState.score}</div>
          <div style={{ fontSize: 12, marginTop: 8 }}>High Score: {gameState.highScore}</div>
        </div>
      )}
    </div>
  );
}