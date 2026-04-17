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

### Acceptance Criteria
<!-- Each criterion must be independently verifiable -->
<!-- Claude must extract or define these in Round 0 -->


- AC-1: Core Snake Gameplay
  - Positive Tests (expected to PASS):
    - Snake moves continuously in the current direction at a fixed tick rate
    - Snake grows by one segment when eating food
    - Game ends when snake collides with walls, barriers, or itself
    - Player can restart the game after game over
  - Negative Tests (expected to FAIL):
    - Snake cannot move in the opposite direction without turning first (e.g., cannot go left when moving right)
    - Game does not end when snake reaches food (food is consumed, collision check passes)
    - Snake cannot pass through barriers

- AC-2: Randomized Barrier System
  - Positive Tests (expected to PASS):
    - Each new game generates a different barrier layout
    - Barriers do not spawn on the snake's initial position
    - Food does not spawn inside barriers
    - Game remains playable with barriers present
  - Negative Tests (expected to FAIL):
    - Barriers are not placed in fixed positions across games
    - New game does not reuse previous game's barrier layout

- AC-3: Special Beans System
  - Positive Tests (expected to PASS):
    - Special beans spawn with visually distinct colors
    - Each color corresponds to a different ability effect
    - Ability effects activate when snake consumes the bean
    - Ability effects have defined duration and then expire
  - Negative Tests (expected to FAIL):
    - All special beans look identical (must have different colors)
    - Special beans have no effect when consumed

- AC-4: Difficulty Levels
  - Positive Tests (expected to PASS):
    - At least 3 distinct difficulty levels are selectable
    - Each difficulty level modifies at least 2 gameplay parameters (speed, barrier count, special bean frequency)
    - Difficulty selection is accessible before game start
  - Negative Tests (expected to FAIL):
    - All difficulty levels play identically
    - Changing difficulty has no observable effect on gameplay

- AC-5: Pixel Art Visual Style
  - Positive Tests (expected to PASS):
    - Game board, snake, food, barriers, and UI elements use pixel art aesthetics
    - Consistent visual theme across all game elements
  - Negative Tests (expected to FAIL):
    - Game uses default browser styling or non-pixel fonts without pixelation effects

- AC-6: Score System
  - Positive Tests (expected to PASS):
    - Score increases when snake consumes food or special beans
    - Score is displayed during gameplay
    - Game over screen shows final score
  - Negative Tests (expected to FAIL):
    - Score does not update after consuming food

- AC-7: README Documentation
  - Positive Tests (expected to PASS):
    - README.md exists at project root
    - Contains project title and description
    - Includes installation steps
    - Provides usage examples with code snippets
    - Documents configuration options
    - Shows project structure overview
  - Negative Tests (expected to FAIL):
    - README.md is missing from project root

- AC-8: Git Commit Convention
  - Positive Tests (expected to PASS):
    - All commits use `feat:` prefix
    - Commit messages follow conventional commit format
  - Negative Tests (expected to FAIL):
    - Commits without proper prefix are accepted

---

## MUTABLE SECTION
<!-- Update each round with justification for changes -->

### Plan Version: 1 (Updated: Round 0)

#### Plan Evolution Log
<!-- Document any changes to the plan with justification -->
| Round | Change | Reason | Impact on AC |
|-------|--------|--------|--------------|
| 0 | Initial plan | - | - |

#### Active Tasks
<!-- Map each task to its target Acceptance Criterion and routing tag -->
| Task | Target AC | Status | Tag | Owner | Notes |
|------|-----------|--------|-----|-------|-------|
| task1 - Initialize Next.js project with pixel art configuration | AC-1, AC-5 | completed | coding | claude | Already implemented |
| task2 - Implement core snake movement and collision detection | AC-1 | completed | coding | claude | Already implemented |
| task3 - Implement food spawning and snake growth mechanics | AC-1, AC-6 | completed | coding | claude | Already implemented |
| task4 - Build randomized barrier generation system | AC-2 | completed | coding | claude | Already implemented |
| task5 - Create special beans system with distinct colors and abilities | AC-3 | completed | coding | claude | Already implemented |
| task6 - Implement difficulty level selector and parameter variations | AC-4 | completed | coding | claude | Already implemented |
| task7 - Apply pixel art visual styling throughout game | AC-5 | completed | coding | claude | Already implemented |
| task8 - Add score tracking and localStorage persistence | AC-6 | completed | coding | claude | Already implemented |
| task9 - Create comprehensive README documentation | AC-7 | completed | coding | claude | Already exists, meets AC-7 |
| task10 - Review barrier generation algorithm for playability | AC-2 | completed | analyze | claude | Manual review - acceptable for scope |

### Completed and Verified
<!-- Only move tasks here after Codex verification -->
| AC | Task | Completed Round | Verified Round | Evidence |
|----|------|-----------------|----------------|----------|

### Explicitly Deferred
<!-- Items here require strong justification -->
| Task | Original AC | Deferred Since | Justification | When to Reconsider |
|------|-------------|----------------|---------------|-------------------|

### Open Issues
<!-- Issues discovered during implementation -->
| Issue | Discovered Round | Blocking AC | Resolution Path |
|-------|-----------------|-------------|-----------------|
