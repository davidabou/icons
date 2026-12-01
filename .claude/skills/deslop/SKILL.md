---
name: deslop
description: Remove AI-generated code slop and clean up code style
---

<!-- From Cursor's deslop skill: https://github.com/cursor/plugins/blob/main/cursor-team-kit/skills/deslop/SKILL.md -->

# Remove AI code slop

Check the uncommitted changes and the unpushed commits on `master` (work happens directly on it), and remove the AI-generated slop they introduce.

## Focus Areas

- Extra comments that are unnecessary or inconsistent with local style
- Defensive checks or try/catch blocks that are abnormal for trusted code paths
- Casts to `any` used only to bypass type issues
- Deeply nested code that should be simplified with early returns
- Other patterns inconsistent with the file and surrounding codebase

## Guardrails

- Keep behavior unchanged unless fixing a clear bug.
- Prefer minimal, focused edits over broad rewrites.
- Keep the final summary concise (1-3 sentences).
