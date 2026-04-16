# Snake Game Implementation Plan

## 1. Project Overview

- **Project Name**: Pixel Snake Arcade
- **Type**: Next.js Web Game
- **Core Functionality**: Classic snake game with randomized barriers, special power-up beans, pixel art style, and multiple difficulty levels
- **Target Users**: Casual gamers looking for a fun, nostalgic arcade experience

## 2. UI/UX Specification

### Layout Structure

**Pages:**
- `Home Page` - Main menu with play button, difficulty selector, high scores
- `Game Page` - The actual snake game canvas
- `Game Over Page` - Shows final score, restart button, return to menu

**Game Canvas:**
- 20x20 grid system
- Each cell: 20px × 20px
- Total canvas: 400px × 400px
- Centered on screen with score/stats overlay

**Responsive:**
- Desktop: Full canvas centered
- Mobile: Touch controls, scaled canvas

### Visual Design

**Color Palette:**
- Background: `#0a0a0f` (deep dark)
- Game board: `#1a1a2e` (dark purple-gray)
- Grid lines: `#2a2a4e` (subtle)
- Snake head: `#00ff88` (neon green)
- Snake body: `#00cc6a` (darker green)
- Snake trail: `#006633` (very dark green)

**Special Bean Colors:**
- Speed Boost: `#ffaa00` (orange)
- Slow Down: `#00aaff` (cyan)
- Ghost Mode: `#aa66ff` (purple)
- Extra Points: `#ffff00` (yellow)
- Extra Life: `#ff3366` (pink-red)
- Reverse Controls: `#ff66aa` (magenta)

**Barrier Colors:**
- Static walls: `#4a4a6a` (gray-purple)
- Border walls: `#ff6b6b` (coral)

**Typography:**
- Font: "Press Start 2P" (Google Fonts - pixel art font)
- Fallback: monospace
- Title: 24px
- Score: 16px
- UI text: 12px

**Spacing:**
- Page padding: 20px
- Component gaps: 16px
- Button padding: 12px 24px

**Visual Effects:**
- Scanline overlay effect (subtle)
- CRT screen curvature (optional)
- Bean glow animation (pulsing)
- Snake movement interpolation
- Death animation (flash)
- Score popup on bean eat

### Components

**Home Page:**
- Game title with pixel effect
- "START GAME" button (neon glow)
- Difficulty selector (Easy / Medium / Hard)
- High score display
- Brief controls hint

**Game Page:**
- Score display (top-left)
- Lives display (top-right)
- Current power-up indicator (center-top)
- Timer/power-up duration bar
- Game canvas (center)
- Pause button
- Touch controls (mobile)

**Game Over Page:**
- "GAME OVER" title
- Final score (large)
- Score breakdown (beans eaten, time survived)
- "PLAY AGAIN" button
- "MAIN MENU" button

## 3. Functionality Specification

### Core Features

**Snake Movement:**
- Arrow keys / WASD for direction
- Continuous movement (configurable speed)
- Cannot reverse direction directly
- Grows by 1 segment when eating

**Food & Scoring:**
- Regular food: +10 points, grows snake by 1
- Special beans: various effects (see below)
- Combo system: eating beans in succession gives multiplier

**Barriers (Randomized Each Game):**
- Random placement on game start
- Cannot spawn on snake starting position
- 5-15 barriers depending on difficulty
- Static throughout game (don't move)
- Collision causes death

**Special Beans (Power-ups):**

| Bean | Color | Effect | Duration | Spawn Rate |
|------|-------|--------|----------|------------|
| Speed Boost | Orange | 2x speed | 5 sec | 15% |
| Slow Down | Cyan | 0.5x speed | 8 sec | 15% |
| Ghost Mode | Purple | Pass through barriers | 4 sec | 10% |
| Extra Points | Yellow | +50 bonus | Instant | 20% |
| Extra Life | Pink-Red | +1 life | Instant | 10% |
| Reverse Controls | Magenta | Left becomes Right | 6 sec | 10% |

- One special bean active at a time on board
- Respawns 3-5 seconds after collected
- Visual indicator shows active power-up

**Difficulty Levels:**

| Level | Snake Speed | Barrier Count | Special Bean Rate | Points Multiplier |
|-------|-------------|---------------|-------------------|-------------------|
| Easy | 150ms/tick | 5 | 20% | 1x |
| Medium | 100ms/tick | 10 | 15% | 1.5x |
| Hard | 70ms/tick | 15 | 10% | 2x |

**Lives System:**
- Start with 3 lives
- Lose 1 life on wall/barrier collision
- Lose 1 life on self-collision
- Game over at 0 lives

### User Interactions

- **Keyboard**: Arrow keys or WASD for movement
- **Touch**: Swipe gestures for mobile
- **Pause**: ESC key or pause button
- **Start/Restart**: Enter or click button

### Data Handling

- High scores stored in localStorage
- Current game state in React state
- No backend required

### Edge Cases

- Snake fills entire board = win condition (or game over)
- Multiple power-ups cannot stack (new one replaces old)
- Barriers cannot block spawn area completely (validate generation)
- Handle window blur (auto-pause)

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Pixel art font loads correctly
- [ ] Game board displays with grid
- [ ] Snake renders with head distinguishable from body
- [ ] All 6 special bean types render with correct colors
- [ ] Barriers display with distinct style
- [ ] Score updates in real-time
- [ ] Power-up indicator shows active effect
- [ ] Game over screen displays correctly

### Functional Checkpoints
- [ ] Snake moves continuously in current direction
- [ ] Arrow keys change direction correctly
- [ ] Cannot reverse into self
- [ ] Eating food grows snake and adds score
- [ ] Barriers generate randomly each game
- [ ] Collision with barrier ends life
- [ ] Self-collision ends life
- [ ] All 6 power-ups work as specified
- [ ] Difficulty affects speed/barriers
- [ ] High score persists across sessions
- [ ] Pause functionality works
- [ ] Game restarts cleanly

### Performance
- [ ] Smooth 60fps animation
- [ ] No input lag
- [ ] Quick game start

---

Ready to proceed? Type **start** or **proceed** to generate the implementation code!