---
name: new-icon
description: Draw a new icon (or redraw an existing one) for this set, from references to commit. Use when asked to add, draw, create or rework an icon in src/icons/.
---

# New icon

The style rules are in `CONTRIBUTING.md` (canvas, live area, stroke, recurring shapes, filled exceptions): re-read them first, they are not repeated here. This skill is the workflow around them.

## 1. Check the need

- Look in `src/icons/` for an icon that already covers it, under another name. If one does, say so instead of drawing a duplicate.
- Pick the file name with the naming rules (kebab-case, what it represents, not its shape).
- Redrawing an existing icon changes it for every npm and Iconify (`codex:`) user, and renaming or removing one is a breaking change: never do either unasked. Only change what was asked: keep the rest of the icon as it is.
- If the concept needs many small hollows or details in 14×14 (gears, folds, tools), say upfront that it may not fit the style, and propose a simpler metaphor.

## 2. Draft variants

- Read 2–3 existing icons of the same family or complexity, and reuse their coordinates where the shapes match (container rect, corner radius, dot size).
- Draft 2–4 variants as SVG files in the scratchpad, never in `src/icons/` yet.
- Aim for at least 1.5px of white between strokes (between an inner element and its outline, between parallel lines), checked at 16px. Keep the gaps between nested strokes constant (concentric shapes).
- Keep details minimal: simple versions usually win. Watch for unintended resemblances.
- "Plumpy" means straight edges bowed slightly outward and generous corners, not a bigger or bolder icon.

## 3. Preview and recommend

Render the variants next to related existing icons:

```sh
bun .claude/skills/new-icon/preview.ts <scratchpad>/preview.png a=<scratchpad>/a.svg b=<scratchpad>/b.svg check bell
```

Each column shows the icon zoomed, then at 24px and 16px on light and dark, labelled. Look at the image yourself, fix what looks off, then show it with the labels used in the image (`a`, `b`…) and a clear recommendation. Iterate on the feedback.

## 4. Add it, only once a variant is picked

The user names a variant (or approves the single proposal). Moving on to something else is not approval: leave the icon out and mention it is pending.

1. Copy the picked SVG to `src/icons/<name>.svg`.
2. `bun run build`, and check that the report prints `N of N icons were generated`.
3. Look at `dist/icons/Icon<Name>.svg`, and render the final icon with `preview.ts` next to its neighbours.
4. Discard the generated files (commands in `CONTRIBUTING.md`): they are rebuilt on `master` after each merge, and conflict with the other icon branches when committed.
5. Commit the source SVG alone, one commit per icon: `feat: add the <name> icon` (a redraw: `feat: redraw the <name> icon`, or `fix(icons): …` when it corrects a style mistake). Ask before pushing.
