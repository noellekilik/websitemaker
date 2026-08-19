# CaseCraft

**CaseCraft** is an original, IXL-style mastery-learning platform for consulting case interview prep. It teaches both the *knowledge* (business fundamentals, formulas, frameworks, industry intuition) and the *performance* (mental math, structuring, brainstorming, synthesis, recommendations) needed to go from "knows nothing about casing" to interview-ready.

This is **not** a copy of IXL's branding, design, or content — it's an original product built around the same mastery-learning philosophy (short lesson → guided practice → adaptive independent practice → mastery), applied to case interview prep.

## Features

- **Skill Map** — 20 modules, 100 skills/subskills, each with a full interactive lesson (What is it? / Why it matters / Formula / Worked example / Common trap / Your turn).
- **Adaptive practice** — 5 difficulty levels per skill (Recognition → Interview-style). Difficulty climbs after correct streaks and backs off after misses; a skill's mastery score gates how hard a question it can ever serve.
- **Mastery Score** — an original 0–100 mastery metric (Beginner → Developing → Proficient → Strong → Near Mastery → Mastered) that requires clearing *hard* questions to reach 100, not just volume.
- **Parameterized question generators** — 17 core math skills (percentages, revenue, margin, market share, contribution, break-even, utilization, payback, retention, yield, weighted averages, market sizing) generate effectively unlimited fresh numeric questions.
- **169 hand-authored questions** across the remaining conceptual/strategy/business-fundamentals/industry skills, spanning 12 question types (multiple choice, numeric/percent/dollar input, select-all, short answer, ordering, matching, table/chart interpretation, structure-building, recommendation, error-identification).
- **Diagnostic test** (31 questions) → personalized strong/developing/weak breakdown and a recommended learning path.
- **Mastery Challenge** — 10 mixed questions drawn from skills you've already practiced, at a harder difficulty.
- **Mixed Practice** — random questions filtered by difficulty, category, and count.
- **Case Gym** — 7 full staged mini-cases (profitability, market sizing, growth, market entry, pricing, operations, M&A) with progressive data reveals and a final Answer → Support → Risk → Next Step recommendation exercise.
- **Flashcards** — 323 cards (formulas, definitions, common traps, case types, market-sizing assumptions, fraction/percent conversions) with an Again/Hard/Good/Easy Leitner-style review system.
- **Error Log** — every missed question stored with mistake type and explanation; one-click "Practice My Mistakes."
- **Progress dashboard** — readiness %, mastery-by-module skill map, strongest/weakest skills, streaks, accuracy.
- **Study Plan** — pick 15/30/45/60/90 minutes, get a generated task list for the day.
- **Story Bank** — save STAR+ behavioral interview stories locally.
- **Beginner Mode** toggle for more hints and gentler progression.

All progress is stored in `localStorage` (via a typed Zustand store) — no backend or paid APIs required. The data model (`src/lib/types.ts`) is intentionally shaped so a database could later mirror it directly.

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Zustand (localStorage-persisted state)

## Project structure

```
src/
  app/                 Routes (Home, Learn, Practice, Diagnostic, Mastery, Mixed, Gym, Flashcards, Progress, Errors, Plan, Stories)
  components/           UI components, incl. question-types/ (one component per input type)
  lib/
    types.ts            Core data model
    mastery.ts           Mastery-score scoring logic
    store.ts             Zustand store (localStorage persistence)
    grading.ts            Auto-grading + "self-grade" logic for free-response
    practiceEngine.ts    Adaptive question selection
    generators/          Parameterized question generators (unlimited math practice)
    curriculum/           20 modules × 100 skills, each with a full lesson + questions
    cases/                7 mini case-gym simulations
    flashcards.ts         Flashcard deck (derived from curriculum + hand-curated)
```

## Running locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm run start
```

Progress is saved to your browser's `localStorage` under the key `casecraft-progress-v1` — clearing site data resets it.
