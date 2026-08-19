"use client";

import { useMemo, useState } from "react";
import HydrationGate from "@/components/HydrationGate";
import { FLASHCARDS, FLASHCARD_CATEGORIES } from "@/lib/flashcards";
import { useStore } from "@/lib/store";

function shuffled<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function FlashcardsContent() {
  const flashcardState = useStore((s) => s.progress.flashcards);
  const reviewFlashcard = useStore((s) => s.reviewFlashcard);

  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [deck, setDeck] = useState(() => shuffled(FLASHCARDS));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewed, setReviewed] = useState(0);

  const filteredDeck = useMemo(() => {
    if (categoryFilter === "all") return deck;
    return deck.filter((c) => c.category === categoryFilter);
  }, [deck, categoryFilter]);

  const card = filteredDeck[index % Math.max(1, filteredDeck.length)];

  function handleGrade(grade: "again" | "hard" | "good" | "easy") {
    if (!card) return;
    reviewFlashcard(card.id, grade);
    setReviewed((r) => r + 1);
    setFlipped(false);
    setIndex((i) => i + 1);
  }

  function changeCategory(cat: string) {
    setCategoryFilter(cat);
    setIndex(0);
    setFlipped(false);
    setDeck(shuffled(FLASHCARDS));
  }

  const totalReviewed = Object.keys(flashcardState).length;
  const mastered = Object.values(flashcardState).filter((f) => f.box >= 4).length;

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-8 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Flashcards</h1>
        <p className="text-slate-500 text-sm mt-1">
          {FLASHCARDS.length} cards covering formulas, definitions, case types, and market sizing assumptions.
        </p>
        <p className="text-xs text-slate-400 mt-1">
          {totalReviewed} cards reviewed so far · {mastered} mastered
        </p>
      </div>

      <select
        value={categoryFilter}
        onChange={(e) => changeCategory(e.target.value)}
        className="self-start rounded-lg border border-slate-300 px-3 py-2 text-sm"
      >
        <option value="all">All Categories</option>
        {FLASHCARD_CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      {!card ? (
        <p className="text-slate-500">No cards in this category.</p>
      ) : (
        <>
          <p className="text-xs text-slate-400">
            Card {(index % filteredDeck.length) + 1} of {filteredDeck.length} · This session: {reviewed} reviewed
          </p>
          <button
            onClick={() => setFlipped((f) => !f)}
            className="min-h-56 rounded-2xl border border-slate-200 bg-white p-8 flex flex-col items-center justify-center text-center gap-3 hover:border-blue-300 transition-colors"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-blue-500">{card.category}</span>
            <p className="text-lg font-semibold text-slate-900">{flipped ? card.back : card.front}</p>
            {!flipped && <p className="text-xs text-slate-400 mt-2">Click to reveal answer</p>}
          </button>

          {flipped && (
            <div className="grid grid-cols-4 gap-2">
              <button onClick={() => handleGrade("again")} className="rounded-lg bg-red-100 text-red-700 py-2.5 text-sm font-semibold hover:bg-red-200">
                Again
              </button>
              <button onClick={() => handleGrade("hard")} className="rounded-lg bg-amber-100 text-amber-700 py-2.5 text-sm font-semibold hover:bg-amber-200">
                Hard
              </button>
              <button onClick={() => handleGrade("good")} className="rounded-lg bg-blue-100 text-blue-700 py-2.5 text-sm font-semibold hover:bg-blue-200">
                Good
              </button>
              <button onClick={() => handleGrade("easy")} className="rounded-lg bg-emerald-100 text-emerald-700 py-2.5 text-sm font-semibold hover:bg-emerald-200">
                Easy
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function FlashcardsPage() {
  return (
    <HydrationGate>
      <FlashcardsContent />
    </HydrationGate>
  );
}
