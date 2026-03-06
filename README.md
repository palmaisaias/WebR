# Stat Lab 3D

Stat Lab 3D is a beginner-friendly interactive statistics app built with React, Vite, TypeScript, Tailwind CSS, React Three Fiber, Drei, Framer Motion, and Recharts.

## What it includes

- Landing page with animated concept cards and a 3D hero sculpture
- Separate modules for:
  - Residuals
  - Absolute Residuals
  - Squared Residuals
  - Mean / Empty Model
  - Variance / Standard Deviation
  - Histogram
  - Tally / Proportion
  - Row Sums
  - Normal Distribution
  - Sandbox
- Reusable glassmorphism dashboard layout
- Guided mode prompts on each concept page
- Preset scenarios and seed datasets
- Responsive dark-mode-only UI

## Project structure

- `src/components/` shared UI, layout, and chart components
- `src/pages/` route-level concept modules
- `src/scenes/` reusable 3D scenes
- `src/data/` preset scenarios and seed data
- `src/utils/` math helpers and chart prep
- `src/hooks/` light reusable hooks
- `src/types/` shared TypeScript types

## Setup

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

## Build

```bash
npm run build
npm run preview
```

## Notes for expansion

- Add more concept modules by reusing `ConceptScaffold`
- Add richer 3D scenes in `src/scenes/LabScenes.tsx`
- Add more presets in `src/data/scenarios.ts`
- If you want deeper state sharing later, the current route structure is ready for context or a small state library
