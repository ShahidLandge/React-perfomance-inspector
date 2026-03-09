# React Performance Inspector

A developer tool that helps junior developers detect React performance issues such as unnecessary re-renders, inefficient state updates, and slow component rendering.

## Features

- **Render Tracking System** — Custom `useRenderTracker` hook tracks component render counts and dispatches to Redux
- **Performance Dashboard** — Visualize render frequency with Recharts, view leaderboards, and stats
- **Demo Components** — Compare SlowComponent (anti-patterns) vs OptimizedComponent (React.memo, useCallback, useMemo)
- **Virtualized List** — LargeList with 10,000 rows using react-virtualized
- **Inspector Panel** — Live view of component metrics (name, render count, last render time)
- **Bonus** — Performance tips panel, excessive render warnings, component leaderboard

## Tech Stack

- React 18
- TypeScript
- Vite
- Redux Toolkit + React Redux
- React Router
- TailwindCSS
- Recharts
- React Virtualized
- lodash.debounce
- clsx

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── app/                 # App setup, store, hooks
├── features/
│   ├── performance/     # Render tracking, Redux slice, selectors
│   ├── dashboard/       # Charts, leaderboard, tips, warnings
│   └── demos/           # SlowComponent, OptimizedComponent, LargeList
├── shared/
│   └── components/      # UI (Card, Badge, Button, MetricRow), layout
└── pages/               # Dashboard, Demos, Inspector
```

## Usage

1. Navigate to **Demo Components**
2. Interact with Slow vs Optimized components — click buttons repeatedly
3. Check the **Dashboard** for render counts and charts
4. View **Inspector Panel** for live metrics
5. Compare: SlowComponent triggers many re-renders; OptimizedComponent uses memoization
