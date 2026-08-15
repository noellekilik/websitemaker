"use client";

import { useMemo, useState } from "react";
import type { Flashcard, FlashcardCategory } from "@/lib/types";
import { FLASHCARDS } from "@/lib/curriculum/flashcards";
import { useProgressStore } from "@/lib/store";

const CATEGORY_LABELS: Record<FlashcardCategory, string> = {
  formulas: "Formulas",
  "case-types": "Case Types",
  definitions: "Definitions",
  "growth-levers": "Growth Levers",
  pricing: "Pricing",
  operations: "Operations",
  "market-sizing-assumptions": "Market Sizing Assumptions",
  "industry-drivers": "Industry Drivers",
  segmentation: "Segmentation",
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function FlashcardsPage() {
  const [category, setCategory] = useState<FlashcardCategory | "all">("all");
  const [deck, setDeck] = useState<Flashcard[] | null>(null);
  const flashcardReviews = useProgressStore((s) => s.flashcardReviews);

  const categories = Object.keys(CATEGORY_LABELS) as FlashcardCategory[];
  const filtered = useMemo(() => (category === "all" ? FLASHCARDS : FLASHCARDS.filter((f) => f.category === category)), [category]);
  const reviewedCount = Object.keys(flashcardReviews).length;

  if (deck) {
    return <ReviewSession deck={deck} onExit={() => setDeck(null)} />;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">Flashcards</h1>
        <p className="mt-1 text-slate-500">
          {FLASHCARDS.length} cards across {categories.length} categories &middot; {reviewedCount} reviewed so far
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setCategory("all")}
          className={`rounded-lg border px-4 py-2 text-sm font-medium ${category === "all" ? "border-blue-600 bg-blue-50 text-blue-900" : "border-slate-200 bg-white text-slate-600"}`}
        >
          All ({FLASHCARDS.length})
        </button>
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-lg border px-4 py-2 text-sm font-medium ${category === c ? "border-blue-600 bg-blue-50 text-blue-900" : "border-slate-200 bg-white text-slate-600"}`}
          >
            {CATEGORY_LABELS[c]} ({FLASHCARDS.filter((f) => f.category === c).length})
          </button>
        ))}
      </div>

      <button
        onClick={() => setDeck(shuffle(filtered))}
        className="rounded-xl bg-blue-900 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-800"
      >
        Study {filtered.length} Card{filtered.length === 1 ? "" : "s"} →
      </button>

      <div className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 12).map((card) => (
          <div key={card.id} className="rounded-lg border border-slate-200 bg-white p-3 text-sm shadow-sm">
            <div className="font-medium text-slate-800">{card.front}</div>
          </div>
        ))}
        {filtered.length > 12 && <div className="flex items-center justify-center rounded-lg border border-dashed border-slate-300 p-3 text-sm text-slate-400">+{filtered.length - 12} more</div>}
      </div>
    </div>
  );
}

function ReviewSession({ deck, onExit }: { deck: Flashcard[]; onExit: () => void }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const reviewFlashcard = useProgressStore((s) => s.reviewFlashcard);

  const card = deck[index];
  const done = index >= deck.length;

  function answer(box: 0 | 1 | 2 | 3 | 4) {
    reviewFlashcard(card.id, box);
    setFlipped(false);
    setIndex((i) => i + 1);
  }

  if (done) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="mb-3 text-4xl">🎉</div>
        <h1 className="mb-2 text-xl font-bold text-blue-950">Deck complete</h1>
        <p className="mb-6 text-slate-500">You reviewed {deck.length} cards.</p>
        <button onClick={onExit} className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
          Back to Flashcards
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-8 sm:px-6">
      <div className="mb-4 flex items-center justify-between text-xs font-medium text-slate-500">
        <span>
          Card {index + 1} of {deck.length}
        </span>
        <button onClick={onExit} className="hover:underline">
          Exit
        </button>
      </div>

      <button
        onClick={() => setFlipped((f) => !f)}
        className="flex min-h-[220px] w-full flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-md"
      >
        <span className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">{flipped ? "Answer" : "Question"}</span>
        <span className="text-lg font-medium leading-snug text-slate-900">{flipped ? card.back : card.front}</span>
        {!flipped && <span className="mt-4 text-xs text-slate-400">(tap to reveal)</span>}
      </button>

      {flipped && (
        <div className="mt-4 grid grid-cols-4 gap-2">
          <button onClick={() => answer(0)} className="rounded-lg bg-red-500 px-2 py-2.5 text-xs font-semibold text-white hover:bg-red-600 sm:text-sm">
            Again
          </button>
          <button onClick={() => answer(1)} className="rounded-lg bg-orange-500 px-2 py-2.5 text-xs font-semibold text-white hover:bg-orange-600 sm:text-sm">
            Hard
          </button>
          <button onClick={() => answer(3)} className="rounded-lg bg-blue-700 px-2 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 sm:text-sm">
            Good
          </button>
          <button onClick={() => answer(4)} className="rounded-lg bg-emerald-600 px-2 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 sm:text-sm">
            Easy
          </button>
        </div>
      )}
    </div>
  );
}
