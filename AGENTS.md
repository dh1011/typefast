# Typefast Agent Guide

## Project Shape

Typefast is a local-only React + Vite + TypeScript typing test app.

- `src/typing/engine.ts`: pure typing state transitions. Keep this UI-free.
- `src/typing/stats.ts`: pure result and live-stat calculations.
- `src/typing/words.ts`: bundled word pool and random generation.
- `src/typing/types.ts`: shared config, state, and result types.
- `src/ui/TypingTest.tsx`: typing surface, visible word window, caret, and input capture.
- `src/app/App.tsx`: app orchestration, timers, persistence, and result recording.
- `src/storage.ts`: localStorage helpers for settings and recent results.

## Commands

- Install: `npm install`
- Dev server: `npm run dev -- --port 5173`
- Tests: `npm test`
- Production build: `npm run build`

Run `npm test` and `npm run build` before committing behavior changes.

## Typing Behavior Invariants

- The test starts on the first typed character, not on page load.
- Space submits the current word unless the input is empty.
- Backspace edits the current input; if empty, it restores the previous submitted word.
- Time mode must keep replenishing target words before the buffer runs out.
- Word mode finishes when the selected word count is completed.
- Results under 1 second are invalid and must not be saved.
- Per-character highlighting matters: typed characters get correct/incorrect/extra styling immediately; untyped characters stay muted.
- The visible word area is line-based:
  - Show 3 lines.
  - Keep line 1 visible while the user types line 2.
  - Shift only when the active word enters line 3, so old line 2 becomes the new top line.

## Implementation Notes

- Prefer clean-room behavior inspired by Monkeytype, not copied Monkeytype source or assets.
- Keep engine and stats deterministic where possible and covered by unit tests.
- Avoid putting DOM, React state, localStorage, timers, or randomness into `stats.ts`.
- If changing line-following behavior, verify with browser QA because it depends on measured layout.
- Do not commit `node_modules/`, `dist/`, or TypeScript build info.
