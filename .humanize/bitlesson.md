# BitLesson Knowledge Base

This file is project-specific. Keep entries precise and reusable for future rounds.

## Entry Template (Strict)

Use this exact field order for every entry:

```markdown
## Lesson: <unique-id>
Lesson ID: <BL-YYYYMMDD-short-name>
Scope: <component/subsystem/files>
Problem Description: <specific failure mode with trigger conditions>
Root Cause: <direct technical cause>
Solution: <exact fix that resolved the problem>
Constraints: <limits, assumptions, non-goals>
Validation Evidence: <tests/commands/logs/PR evidence>
Source Rounds: <round numbers where problem appeared and was solved>
```

## Entries

<!-- Add lessons below using the strict template. -->

## Lesson: Speed Bean Has No Effect
Lesson ID: BL-20250417-speed-bean-effect
Scope: snake-game/src/hooks/useSnakeGame.ts (special beans)
Problem Description: The speed bean (yellow) was defined in types and spawned correctly, but consuming it had no effect on game speed. Other special beans (invincible, slow) worked correctly.
Root Cause: Code oversight - the speed type was included in the conditional check (line ~198) but had no implementation block to set the speedBoost flag or modify tick rate.
Solution: Added speedBoost to activeEffects state, implemented tick rate reduction (tickRate *= 0.5) in getTickRate(), added speedBoost handling in gameTick to apply effect and setTimeout to clear it after duration.
Constraints: Must maintain compatibility with slowMotion effect (inverse operations)
Validation Evidence: Build passes, all 4 bean types now functional - Speed (+15 pts, 50% faster 5s), Invincible (+20 pts, pass through 5s), Bonus (+50 pts, instant), Slow (+10 pts, 50% slower 7s)
Source Rounds: Issue discovered in Round 0, fixed in Round 1
