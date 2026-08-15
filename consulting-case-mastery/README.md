# CaseCraft Mastery

An original, IXL-style mastery-learning platform for consulting case interview prep — skill map, adaptive practice, mastery scoring, error log, diagnostic, case gym, flashcards, and study plans.

Built with Next.js (App Router), React, TypeScript, Tailwind CSS, and Zustand. All progress is stored locally in the browser (`localStorage`) — no backend or account required.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm run start
```

## Architecture

```
src/
  app/                     Next.js routes (Home, Learn, Practice, Diagnostic,
                            Mastery, Mixed Practice, Case Gym, Flashcards,
                            Progress, Error Log)
  components/
    layout/                Navbar, progress hydration provider
    practice/               QuestionCard, FeedbackPanel, ExhibitView,
                            PracticeSession (adaptive engine UI)
    casegym/                Mini-case simulator (progressive reveal)
    mastery/                Mastery bar / badge
    skills/                 Skill map
  lib/
    types.ts                Shared data model (Skill, Question, MiniCase, ...)
    mastery.ts               Mastery scoring logic (0-100, difficulty-weighted)
    adaptive.ts               Adaptive difficulty selection
    grading.ts                 Per-question-type answer grading
    storage.ts / store.ts       localStorage persistence + Zustand store
    studyPlan.ts / analytics.ts  Daily plan generation, progress stats
    curriculum/
      modules.ts                20 modules, 130+ skills (metadata)
      lessons.ts                 6-part lesson content for anchor skills
      generators/                 Parameterized question generators
                                   (unlimited variety) for every math skill
      static/                      Hand-authored question banks for
                                    conceptual/strategy/behavioral skills
      cases.ts                      7 Case Gym mini simulations
      flashcards.ts                  80+ card deck
      diagnostic.ts                    Diagnostic test builder + scoring
```

### Adding more content

- **New math skill with unlimited questions**: add a generator function in `lib/curriculum/generators/`, register it in `generators/index.ts`, and add the skill's metadata to `lib/curriculum/modules.ts`.
- **New static questions**: use the `mc` / `selectAll` / `ordering` / `matching` / `open` helpers in `lib/curriculum/static/helpers.ts` and add to the relevant file in `lib/curriculum/static/`.
- **New lesson**: add an entry to `LESSONS` in `lib/curriculum/lessons.ts`.
- **New mini case**: add a `MiniCase` entry to `lib/curriculum/cases.ts`.

The data model is intentionally decoupled from `localStorage` (see `lib/types.ts` / `lib/storage.ts`) so a real database can be swapped in later without changing component code.
