'use client';

import { useSnakeGame } from '@/hooks/useSnakeGame';
import { GameUI } from '@/components/GameUI';

export default function Home() {
  const { gameState, startGame, changeDirection, pauseGame, resumeGame, restartGame } = useSnakeGame();

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0a0a0f',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
    }}>
      <GameUI
        gameState={gameState}
        onStart={startGame}
        onDirectionChange={changeDirection}
        onPause={pauseGame}
        onResume={resumeGame}
        onRestart={restartGame}
      />
    </div>
  );
}