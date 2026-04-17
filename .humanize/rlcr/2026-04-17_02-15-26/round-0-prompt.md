Read and execute below with ultrathink

## Goal Tracker Setup (REQUIRED FIRST STEP)

Before starting implementation, you MUST initialize the Goal Tracker:

1. Read @/app/workspaces/61cdbb85-a9ac-40f6-8a60-11f95f72a774/.humanize/rlcr/2026-04-17_02-15-26/goal-tracker.md
2. If the "Ultimate Goal" section says "[To be extracted...]", extract a clear goal statement from the plan
3. If the "Acceptance Criteria" section says "[To be defined...]", define 3-7 specific, testable criteria
4. Populate the "Active Tasks" table with tasks from the plan, mapping each to an AC and filling Tag/Owner
5. Write the updated goal-tracker.md

**IMPORTANT**: The IMMUTABLE SECTION can only be modified in Round 0. After this round, it becomes read-only.

---

## Implementation Plan

For all tasks that need to be completed, please use the Task system (TaskCreate, TaskUpdate, TaskList) to track each item in order of importance.
You are strictly prohibited from only addressing the most important issues - you MUST create Tasks for ALL discovered issues and attempt to resolve each one.

## Task Tag Routing (MUST FOLLOW)

Each task must have one routing tag from the plan: `coding` or `analyze`.

- Tag `coding`: Claude executes the task directly.
- Tag `analyze`: Claude must execute via `/humanize:ask-codex`, then integrate Codex output.
- Keep Goal Tracker "Active Tasks" columns **Tag** and **Owner** aligned with execution (`coding -> claude`, `analyze -> codex`).
- If a task has no explicit tag, default to `coding` (Claude executes directly).

# Next.js Snake Game Implementation Plan

## Goal Description

Build a Next.js-based snake game with enhanced gameplay features including randomized barriers, special power-up beans with various abilities and distinct colors, pixel art visual style, and multiple difficulty levels. The game runs entirely client-side with local high score persistence.

## Acceptance Criteria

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

## Acceptance Criteria

Following TDD philosophy, each criterion includes positive and negative tests for deterministic verification.

- AC-1: <First criterion>
  - Positive Tests (expected to PASS):
    - <Test case that should succeed when criterion is met>
    - <Another success case>
  - Negative Tests (expected to FAIL):
    - <Test case that should fail/be rejected when working correctly>
    - <Another failure/rejection case>
  - AC-1.1: <Sub-criterion if needed>
    - Positive: <...>
    - Negative: <...>
- AC-2: <Second criterion>
  - Positive Tests: <...>
  - Negative Tests: <...>
...

## Path Boundaries

Path boundaries define the acceptable range of implementation quality and choices.

### Upper Bound (Maximum Acceptable Scope)

The implementation includes a complete Next.js snake game with: Canvas-based or DOM-based rendering, randomized barrier generation with path validation algorithm, at least 4 special bean types with distinct colors and abilities (speed boost, invincibility, extra points, slow motion), 3 difficulty levels affecting speed/barrier density/spawn rates, pixel art visual style using CSS/canvas drawing, local score persistence with localStorage, keyboard controls with pause/restart functionality, and comprehensive README documentation.

### Lower Bound (Minimum Acceptable Scope)

The implementation includes core snake gameplay with fixed tick rate movement, growth on food consumption, collision detection (wall/self/barrier), simple randomized barriers without path validation, 3 difficulty levels modifying speed only, basic score display, pixel-art styled game elements using CSS, and a basic README with installation and usage instructions.

### Allowed Choices

- Can use: Next.js App Router or Pages Router, Canvas API or CSS/DOM grid for rendering, localStorage for score persistence, keyboard arrow keys or WASD for controls, CSS pixel art or embedded sprite assets
- Cannot use: Server-side game logic (game must run client-side), online leaderboards requiring backend authentication, complex physics engines or game libraries (implement core logic manually)

## Feasibility Hints and Suggestions

> **Note**: This section is for reference and understanding only. These are conceptual suggestions, not prescriptive requirements.

### Conceptual Approach

A Next.js snake game can be implemented using either Canvas API or CSS grid rendering. The recommended approach uses React state management for game state (snake position, score, game status) with a fixed tick interval (e.g., 100-200ms depending on difficulty) using useEffect/setInterval. Special beans can be implemented as an array of active power-ups with type, position, and expiration time. Barriers can be generated using a flood-fill algorithm to ensure path validity, or simpler random placement avoiding spawn zones.

### Relevant References

- Next.js documentation for project setup and routing
- Canvas API or CSS Grid for pixel-art rendering
- localStorage API for high score persistence
- React useState/useEffect hooks for game loop management

## Dependencies and Sequence

### Milestones
1. **Project Setup**: Initialize Next.js project, configure pixel-art styling, set up game canvas/grid component
2. **Core Game Logic**: Implement snake movement, collision detection, food spawning, growth mechanics
3. **Barrier System**: Add randomized barrier generation, ensure barriers do not block playability
4. **Special Beans**: Implement special bean types with distinct colors and abilities, spawn logic, effect duration
5. **Difficulty Levels**: Add difficulty selector, implement parameter variations (speed, barrier count, spawn rates)
6. **Visual Polish**: Apply consistent pixel art style, animations, UI elements
7. **Documentation**: Create comprehensive README with all required sections

## Task Breakdown

Each task must include exactly one routing tag:
- `coding`: implemented by Claude
- `analyze`: executed via Codex (`/humanize:ask-codex`)

| Task ID | Description | Target AC | Tag (`coding`/`analyze`) | Depends On |
|---------|-------------|-----------|----------------------------|------------|
| task1 | Initialize Next.js project with pixel art configuration | AC-1 | coding | - |
| task2 | Implement core snake movement and collision detection | AC-1 | coding | task1 |
| task3 | Implement food spawning and snake growth mechanics | AC-1, AC-6 | coding | task2 |
| task4 | Build randomized barrier generation system | AC-2 | coding | task2 |
| task5 | Create special beans system with distinct colors and abilities | AC-3 | coding | task3 |
| task6 | Implement difficulty level selector and parameter variations | AC-4 | coding | task4 |
| task7 | Apply pixel art visual styling throughout game | AC-5 | coding | task5 |
| task8 | Add score tracking and localStorage persistence | AC-6 | coding | task6 |
| task9 | Create comprehensive README documentation | AC-7 | coding | task8 |
| task10 | Review barrier generation algorithm for playability | AC-2 | analyze | task4 |

## Claude-Codex Deliberation

### Agreements

- Next.js is suitable for the game but game logic must run client-side
- Randomized barriers need algorithm to ensure valid path and safe spawn zones
- Special beans require clear visual distinction (colors) and documented effects
- Difficulty levels should modify well-defined parameters
- README with setup instructions is required

### Resolved Disagreements

- **Rendering approach**: Codex suggested Canvas vs DOM debate; resolved to allow either approach as both are valid for this game scope
- **Barrier generation algorithm**: Codex recommended path validation; resolved to include it as part of barrier system implementation

### Convergence Status

- Final Status: `partially_converged` (direct mode - no convergence rounds executed)

## Pending User Decisions

- DEC-1: Platform Support
  - Claude Position: Keyboard-only desktop play is sufficient for initial release
  - Codex Position: Suggests considering touch controls for mobile
  - Tradeoff Summary: Adding touch controls adds development time; keyboard-only is faster to implement
  - Decision Status: `PENDING`

- DEC-2: Gameplay Mode
  - Claude Position: Endless arcade mode (continuous play with high score focus)
  - Codex Position: Suggests considering stage-based levels with progression
  - Tradeoff Summary: Endless mode is simpler to implement; stage-based adds complexity but more engagement
  - Decision Status: `PENDING`

- DEC-3: Special Bean Abilities
  - Claude Position: Implement 4 abilities: speed boost, invincibility, extra points, slow motion
  - Codex Position: Asks for clarification on which abilities and whether effects stack
  - Tradeoff Summary: Need explicit decision on ability types and stacking behavior
  - Decision Status: `PENDING`

- DEC-4: Barrier Generation Algorithm
  - Claude Position: Simple random placement avoiding spawn zones
  - Codex Position: Recommends path validation algorithm to guarantee playability
  - Tradeoff Summary: Path validation adds complexity but ensures fair games; simple random is faster but may create unwinnable scenarios
  - Decision Status: `PENDING`

- DEC-5: Score Persistence
  - Claude Position: Local high scores only using localStorage
  - Codex Position: Asks about authenticated online leaderboards
  - Tradeoff Summary: Local-only is simpler; online leaderboards require backend
  - Decision Status: `PENDING`

- DEC-6: Pixel Art Assets
  - Claude Position: Use CSS-based pixel art styling
  - Codex Position: Asks whether custom assets or placeholders are acceptable
  - Tradeoff Summary: CSS pixel art is faster; custom assets require more time but look better
  - Decision Status: `PENDING`

- DEC-7: Difficulty Level Unlock
  - Claude Position: All difficulty levels selectable manually at start
  - Codex Position: Suggests progressive unlocking as alternative
  - Tradeoff Summary: Manual selection is simpler; progressive unlock adds engagement
  - Decision Status: `PENDING`

- DEC-8: Audio Requirements
  - Claude Position: No audio for initial release (focus on core gameplay)
  - Codex Position: Asks whether sound is required for first release
  - Tradeoff Summary: Audio adds development time and asset needs
  - Decision Status: `PENDING`

## Implementation Notes

### Code Style Requirements
- Implementation code and comments must NOT contain plan-specific terminology such as "AC-", "Milestone", "Step", "Phase", or similar workflow markers
- These terms are for plan documentation only, not for the resulting codebase
- Use descriptive, domain-appropriate naming in code instead

## Output File Convention

This template is used to produce the main output file (e.g., `plan.md`).

### Translated Language Variant

When `alternative_plan_language` resolves to a supported language name through merged config loading, a translated variant of the output file is also written after the main file. Humanize loads config from merged layers in this order: default config, optional user config, then optional project config; `alternative_plan_language` may be set at any of those layers. The variant filename is constructed by inserting `_<code>` (the ISO 639-1 code from the built-in mapping table) immediately before the file extension:

- `plan.md` becomes `plan_<code>.md` (e.g. `plan_zh.md` for Chinese, `plan_ko.md` for Korean)
- `docs/my-plan.md` becomes `docs/my-plan_<code>.md`
- `output` (no extension) becomes `output_<code>`

The translated variant file contains a full translation of the main plan file's current content in the configured language. All identifiers (`AC-*`, task IDs, file paths, API names, command flags) remain unchanged, as they are language-neutral.

When `alternative_plan_language` is empty, absent, set to `"English"`, or set to an unsupported language, no translated variant is written. Humanize does not auto-create `.humanize/config.json` when no project config file is present.

--- Original Design Draft Start ---

# Requirement

make a plan to build a next.js snake game,with more fun features,like barrris,special bean to eat

Barriers Randomized each game,Special Beans may have all you list abilities with diffrent colors,Game Style with pixel art,with Different difficulty levels

---

## Standard Deliverables (mandatory for every project)

- **README.md** — must be included at the project root with: project title & description, prerequisites, installation steps, usage examples with code snippets, configuration options, and project structure overview.
- **Git commits** — use conventional commit prefix `feat:` for all commits.

--- Original Design Draft End ---

---

## BitLesson Selection (REQUIRED FOR EACH TASK)

Before executing each task or sub-task, you MUST:

1. Read @/app/workspaces/61cdbb85-a9ac-40f6-8a60-11f95f72a774/.humanize/bitlesson.md
2. Run `bitlesson-selector` for each task/sub-task to select relevant lesson IDs
3. Follow the selected lesson IDs (or `NONE`) during implementation

Include a `## BitLesson Delta` section in your summary with:
- Action: none|add|update
- Lesson ID(s): NONE or comma-separated IDs
- Notes: what changed and why (required if action is add or update)

Reference: @/app/workspaces/61cdbb85-a9ac-40f6-8a60-11f95f72a774/.humanize/bitlesson.md

---

## Goal Tracker Rules

Throughout your work, you MUST maintain the Goal Tracker:

1. **Before starting a task**: Mark it as "in_progress" in Active Tasks
   - Confirm Tag/Owner routing is correct before execution
2. **After completing a task**: Move it to "Completed and Verified" with evidence (but mark as "pending verification")
3. **If you discover the plan has errors**:
   - Do NOT silently change direction
   - Add entry to "Plan Evolution Log" with justification
   - Explain how the change still serves the Ultimate Goal
4. **If you need to defer a task**:
   - Move it to "Explicitly Deferred" section
   - Provide strong justification
   - Explain impact on Acceptance Criteria
5. **If you discover new issues**: Add to "Open Issues" table

---

Note: You MUST NOT try to exit `start-rlcr-loop` loop by lying or edit loop state file or try to execute `cancel-rlcr-loop`

After completing the work, please:
0. If you have access to the `code-simplifier` agent, use it to review and optimize the code you just wrote
1. Finalize @/app/workspaces/61cdbb85-a9ac-40f6-8a60-11f95f72a774/.humanize/rlcr/2026-04-17_02-15-26/goal-tracker.md (this is Round 0, so you are initializing it - see "Goal Tracker Setup" above)
2. Commit your changes with a descriptive commit message
3. Write your work summary into @/app/workspaces/61cdbb85-a9ac-40f6-8a60-11f95f72a774/.humanize/rlcr/2026-04-17_02-15-26/round-0-summary.md
