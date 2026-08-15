"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useProgressStore } from "@/lib/store";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/learn", label: "Learn" },
  { href: "/practice", label: "Practice" },
  { href: "/diagnostic", label: "Diagnostic" },
  { href: "/mastery", label: "Mastery" },
  { href: "/mixed", label: "Mixed Practice" },
  { href: "/case-gym", label: "Case Gym" },
  { href: "/flashcards", label: "Flashcards" },
  { href: "/progress", label: "Progress" },
  { href: "/errors", label: "Error Log" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const streak = useProgressStore((s) => s.streakDays);
  const beginnerMode = useProgressStore((s) => s.beginnerMode);
  const toggleBeginnerMode = useProgressStore((s) => s.toggleBeginnerMode);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-900 text-sm font-bold text-white">CC</span>
          <span className="hidden text-base font-semibold tracking-tight text-blue-950 sm:inline">CaseCraft Mastery</span>
        </Link>

        <nav className="scrollbar-thin hidden flex-1 items-center gap-1 overflow-x-auto lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active ? "bg-blue-50 text-blue-900" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden items-center gap-1 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 sm:flex">
            🔥 {streak} day{streak === 1 ? "" : "s"}
          </div>
          <button
            onClick={toggleBeginnerMode}
            className={`hidden rounded-full border px-3 py-1 text-xs font-semibold transition-colors sm:block ${
              beginnerMode ? "border-blue-200 bg-blue-50 text-blue-800" : "border-slate-200 text-slate-500 hover:border-slate-300"
            }`}
            title="Toggle Beginner Mode: more hints, simpler numbers, slower difficulty progression"
          >
            Beginner Mode: {beginnerMode ? "On" : "Off"}
          </button>
          <button
            className="rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-0.5 border-t border-slate-200 bg-white px-4 py-2 lg:hidden">
          {NAV_ITEMS.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-3 py-2 text-sm font-medium ${active ? "bg-blue-50 text-blue-900" : "text-slate-600"}`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            onClick={toggleBeginnerMode}
            className="mt-1 rounded-md px-3 py-2 text-left text-sm font-medium text-slate-600"
          >
            Beginner Mode: {beginnerMode ? "On" : "Off"}
          </button>
        </nav>
      )}
    </header>
  );
}
