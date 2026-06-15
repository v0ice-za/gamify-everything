# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev              # Start Vite dev server (frontend only)
npm run build            # tsc -b && vite build (outputs to build/)
npm run lint             # ESLint
npm run preview          # Preview production build
npx tauri dev            # Start full desktop app (Vite + Tauri)
npx tauri build --no-bundle  # Build .exe without installer
npx tauri build          # Build .exe + NSIS/MSI installers
```

There is no test runner configured yet.

## Architecture

This is a **Vite + React 19 + TypeScript** SPA running inside **Tauri v2** as a native Windows desktop app.

```
React UI  →  Tauri IPC bridge  →  Rust core  →  Native OS (Windows)
```

### Tauri integration

- Rust entry: `src-tauri/src/lib.rs` — exposes `load_activities` and `save_activities` IPC commands, creates the system tray
- Activities are persisted to `%APPDATA%\gamify-everything\activities.json` via the Rust layer
- XP state and volume are persisted to `localStorage` (no Rust needed)
- The tray-icon feature must be enabled: `tauri = { features = ["tray-icon"] }` in `Cargo.toml`
- Closing the window hides to tray; right-click tray → Quit to exit

### React Compiler

The project uses the React Compiler (`babel-plugin-react-compiler`) via `@rolldown/plugin-babel` in `vite.config.ts`. Manual `useMemo`/`useCallback` is unnecessary — the compiler handles memoization automatically. Don't add them unless profiling shows a specific need.

### TypeScript strictness

`tsconfig.app.json` enables `noUnusedLocals`, `noUnusedParameters`, and `noFallthroughCasesInSwitch`. The build (`tsc -b`) will fail on these violations, not just the linter.

### Styling

Global CSS custom properties (colors, spacing, typography) are defined in `src/index.css` at `:root`. Dark mode is handled via `prefers-color-scheme: dark`. The codebase uses native CSS nesting — no preprocessor.

## Data model

### Activity

```ts
{
  id: string;                    // uuid
  name: string;
  current: number;
  max: number | null;            // null = open-ended tracking
  isOpenEnded: boolean;
  createdAt: string;             // ISO timestamp
  lastIncrementedAt: string | null; // ISO timestamp, used for streak calculation
  streak: number;                // consecutive days incremented
  dailyReset: boolean;           // resets current to 0 each new day
  celebratedMilestones: number[]; // [25, 50, 75, 100] milestones already celebrated
}
```

Milestones reset when `dailyReset` activities are zeroed. Streaks break if the activity wasn't incremented yesterday or today.

### Game state (localStorage)

- `gamify_xp` — total XP earned (number). Level is derived from this via `getLevelInfo()` in `src/types.ts`. Level curve: level N costs N×100 XP to reach.
- `gamify_volume` — sound volume 0–1 (number).

## Key hooks

| Hook | Purpose |
|---|---|
| `useActivities` | Load/save activities via Tauri IPC, streak logic, daily reset, milestone detection. Returns `IncrementEvent` from `incrementActivity`. |
| `useGameState` | XP accumulation and level calculation from localStorage. |
| `useSound` | Web Audio API oscillator sounds (pop on increment, chime on milestone). Volume persisted to localStorage. |

## Key components

| Component | Purpose |
|---|---|
| `LevelBar` | Global XP/level progress bar shown in the header. |
| `ActivityCard` | Single activity — handles hold-to-increment, streak badge, milestone flash, confetti (canvas-confetti) on 100%. |
| `AddActivityForm` | Name + goal input with open-ended and daily-reset checkboxes. |
