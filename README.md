# Gamify Everything

A lightweight native Windows desktop app that turns everyday goals into an RPG-style progression system.

Built with React + Tauri. No cloud, no account, no bloat.

---

## Features

### XP & Levelling 
Every increment earns XP. A global level bar at the top fills up across all your activities. The level curve escalates — level 1→2 costs 100 XP, 2→3 costs 200, and so on — so early progress feels fast and later levels feel earned.

### Streaks
Each activity tracks whether you've hit it today and yesterday. A 🔥 badge shows your current streak. Miss a day and it resets.

### Milestones
Bounded activities celebrate crossing 25%, 50%, 75%, and 100%. Each one triggers a purple burst animation on the card and a rising three-note chime. Hitting 100% fires confetti.

### Sound
A subtle oscillator-based pop plays on every increment. Milestones get a chime. Volume slider in the header — drag to zero to mute. Preference is saved.

### Daily Reset
Optional per-activity flag. When enabled, the counter resets to 0 each day and milestones become available to celebrate again. Great for habits like water intake or pushups.

### System Tray
Closing the window hides the app to the system tray instead of quitting. Left-click the tray icon to show or hide. Right-click → Quit to exit fully.

### OS Notifications
A native Windows notification fires when an activity hits 100%.

---

## Tech stack

| Layer | Technology |
|---|---|
| UI | React 19 + TypeScript (Vite) |
| Desktop shell | Tauri v2 (Rust) |
| Persistence | Activities → `%APPDATA%\gamify-everything\activities.json` via Tauri IPC |
| Game state | XP + volume → `localStorage` |
| Animations | CSS keyframes + canvas-confetti |
| Audio | Web Audio API (no library) |

---

## Getting started

**Prerequisites:** Node.js 18+, Rust (via [rustup.rs](https://rustup.rs)), Microsoft C++ Build Tools.

```bash
git clone https://github.com/v0ice-za/gamify-everything.git
cd gamify-everything
npm install
```

**Dev (frontend only):**
```bash
npm run dev
```

**Dev (full desktop app):**
```bash
npx tauri dev
```

**Build standalone `.exe`:**
```bash
npx tauri build --no-bundle
# Output: src-tauri/target/release/gamify-everything.exe
```

**Build with installer:**
```bash
npx tauri build
# Output: src-tauri/target/release/bundle/
```

---

## Data model

```ts
{
  id: string
  name: string
  current: number
  max: number | null        // null = open-ended
  isOpenEnded: boolean
  createdAt: string         // ISO timestamp
  lastIncrementedAt: string | null
  streak: number
  dailyReset: boolean
  celebratedMilestones: number[]  // e.g. [25, 50]
}
```

---

## License

MIT
