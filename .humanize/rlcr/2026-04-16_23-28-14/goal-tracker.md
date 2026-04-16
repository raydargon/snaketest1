# Goal Tracker

<!--
This file tracks the ultimate goal, acceptance criteria, and plan evolution.
It prevents goal drift by maintaining a persistent anchor across all rounds.

RULES:
- IMMUTABLE SECTION: Do not modify after initialization
- MUTABLE SECTION: Update each round, but document all changes
- Every task must be in one of: Active, Completed, or Deferred
- Deferred items require explicit justification
-->

## IMMUTABLE SECTION
<!-- Do not modify after initialization -->

### Ultimate Goal

Build a Next.js-based snake game with enhanced gameplay features including randomized barriers, special power-up beans with various abilities and distinct colors, pixel art visual style, and multiple difficulty levels. The game runs entirely client-side with local high score persistence.

## Acceptance Criteria

### AC-1: Core Snake Gameplay
- Positive Tests (expected to PASS):
  - Snake moves continuously in the current direction at a fixed tick rate
  - Snake grows by one segment when eating food
  - Game ends when snake collides with walls, barriers, or itself
  - Player can restart the game after game over
- Negative Tests (expected to FAIL):
  - Snake cannot move in the opposite direction without turning first
  - Game does not end when snake reaches food (food is consumed)
  - Snake cannot pass through barriers

### AC-2: Randomized Barrier System
- Positive Tests (expected to PASS):
  - Each new game generates a different barrier layout
  - Barriers do not spawn on the snake's initial position
  - Food does not spawn inside barriers
  - Game remains playable with barriers present
- Negative Tests (expected to FAIL):
  - Barriers are not placed in fixed positions across games
  - New game does not reuse previous game's barrier layout

### AC-3: Special Beans System
- Positive Tests (expected to PASS):
  - Special beans spawn with visually distinct colors
  - Each color corresponds to a different ability effect
  - Ability effects activate when snake consumes the bean
  - Ability effects have defined duration and then expire
- Negative Tests (expected to FAIL):
  - All special beans look identical
  - Special beans have no effect when consumed

### AC-4: Difficulty Levels
- Positive Tests (expected to PASS):
  - At least 3 distinct difficulty levels are selectable
  - Each difficulty level modifies at least 2 gameplay parameters
  - Difficulty selection is accessible before game start
- Negative Tests (expected to FAIL):
  - All difficulty levels play identically
  - Changing difficulty has no observable effect on gameplay

### AC-5: Pixel Art Visual Style
- Positive Tests (expected to PASS):
  - Game board, snake, food, barriers, and UI elements use pixel art aesthetics
  - Consistent visual theme across all game elements
- Negative Tests (expected to FAIL):
  - Game uses default browser styling or non-pixel fonts

### AC-6: Score System
- Positive Tests (expected to PASS):
  - Score increases when snake consumes food or special beans
  - Score is displayed during gameplay
  - Game over screen shows final score
- Negative Tests (expected to FAIL):
  - Score does not update after consuming food

### AC-7: README Documentation
- Positive Tests (expected to PASS):
  - README.md exists at project root
  - Contains project title and description
  - Includes installation steps
  - Provides usage examples with code snippets
  - Documents configuration options
  - Shows project structure overview
- Negative Tests (expected to FAIL):
  - README.md is missing from project root

### AC-8: Git Commit Convention
- Positive Tests (expected to PASS):
  - All commits use `feat:` prefix
  - Commit messages follow conventional commit format
- Negative Tests (expected to FAIL):
  - Commits without proper prefix are accepted

---

## MUTABLE SECTION

### Plan Version: 1 (Updated: Round 0)

#### Plan Evolution Log
| Round | Change | Reason | Impact on AC |
|-------|--------|--------|--------------|
| 0 | Initial plan | - | - |

#### Active Tasks
| Task | Target AC | Status | Tag | Owner | Notes |
|------|-----------|--------|-----|-------|-------|
| task1 - Initialize Next.js project | AC-1 | completed | coding | claude | Project setup, pixel art config |
| task2 - Core snake movement | AC-1 | completed | coding | claude | Movement, collision detection |
| task3 - Food spawning, growth | AC-1, AC-6 | completed | coding | claude | Food mechanics, score |
| task4 - Barrier generation | AC-2 | completed | coding | claude | Randomized barriers |
| task5 - Special beans | AC-3 | completed | coding | claude | Power-ups with abilities |
| task6 - Difficulty levels | AC-4 | completed | coding | claude | Level selector, variations |
| task7 - Pixel art styling | AC-5 | completed | coding | claude | Visual style |
| task8 - Score persistence | AC-6 | completed | coding | claude | localStorage high scores |
| task9 - README | AC-7 | completed | coding | claude | Documentation |
| task10 - Barrier analysis | AC-2 | completed | analyze | codex | Algorithm review - needs path validation |
| task6 - Difficulty levels | AC-4 | pending | coding | claude | Level selector, variations |
| task7 - Pixel art styling | AC-5 | pending | coding | claude | Visual style |
| task8 - Score persistence | AC-6 | pending | coding | claude | localStorage high scores |
| task9 - README | AC-7 | pending | coding | claude | Documentation |
| task10 - Barrier analysis | AC-2 | pending | analyze | codex | Algorithm review |

### Completed and Verified
| AC | Task | Completed Round | Verified Round | Evidence |
|----|------|-----------------|----------------|----------|

### Explicitly Deferred
| Task | Original AC | Deferred Since | Justification | When to Reconsider |

### Open Issues
| Issue | Discovered Round | Blocking AC | Resolution Path |
|-------|-----------------|-------------|-----------------|
| Barrier generation lacks path validation - could create unwinnable games | 0 | AC-2 | Add BFS flood-fill validation with retry logic |