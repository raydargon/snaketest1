# Snake Game

A modern Next.js-based snake game with enhanced gameplay features including randomized barriers, special power-up beans, and multiple difficulty levels.

## Features

- **Core Gameplay**: Classic snake mechanics with smooth movement and collision detection
- **Randomized Barriers**: Each game generates unique barriers that challenge players
- **Special Beans**: Power-ups with distinct abilities and colors:
  - Yellow (Speed): Speed boost for faster movement
  - Cyan (Invincibility): Pass through walls and barriers
  - Magenta (Bonus): Extra 50 points
  - Orange (Slow): Slow motion for precision moves
- **Difficulty Levels**: Three levels (Easy, Normal, Hard) with varying speed, barrier count, and bean frequency
- **Pixel Art Style**: Retro-inspired visual design
- **Score Persistence**: High scores saved locally

## Prerequisites

- Node.js 18+ 
- npm or yarn

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd snake-game

# Install dependencies
npm install

# Start the development server
npm run dev
```

## Usage

1. Open http://localhost:3000 in your browser
2. Select a difficulty level (Easy, Normal, or Hard)
3. Use Arrow Keys or WASD to control the snake
4. Press P or Escape to pause/resume
5. Eat food (green) to grow and earn points
6. Collect special beans for power-ups
7. Avoid walls, barriers, and yourself

## Configuration

The game uses the following configuration in `src/types/game.ts`:

| Setting | Easy | Normal | Hard |
|---------|------|--------|------|
| Tick Rate (ms) | 200 | 150 | 100 |
| Barrier Count | 5 | 10 | 15 |
| Bean Chance | 10% | 15% | 20% |

## Project Structure

```
snake-game/
├── src/
│   ├── app/
│   │   ├── page.tsx      # Main game page
│   │   └── globals.css   # Global styles
│   ├── components/
│   │   ├── GameBoard.tsx # Game board rendering
│   │   └── GameUI.tsx    # Game UI components
│   ├── hooks/
│   │   └── useSnakeGame.ts # Game logic hook
│   └── types/
│       └── game.ts       # TypeScript types
├── package.json
└── README.md
```

## Controls

| Key | Action |
|-----|--------|
| Arrow Up / W | Move Up |
| Arrow Down / S | Move Down |
| Arrow Left / A | Move Left |
| Arrow Right / D | Move Right |
| P / Escape | Pause/Resume |
| Enter | Restart (on game over) |

## License

MIT