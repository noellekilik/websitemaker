import { DifficultyLevel, Question, QuestionKind } from "../types";

let counter = 0;
/** Deterministic-ish unique id for generated questions (not persisted as a bank id). */
export function genId(prefix: string): string {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter}-${Math.floor(Math.random() * 1e6)}`;
}

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function choice<T>(arr: T[]): T {
  return arr[randInt(0, arr.length - 1)];
}

/** Round to a "nice" number a case interviewer would actually use. */
export function niceRound(n: number): number {
  if (n >= 1000) return Math.round(n / 10) * 10;
  if (n >= 100) return Math.round(n / 5) * 5;
  return Math.round(n);
}

export function fmtMoney(n: number, unit = "$"): string {
  return `${unit}${n.toLocaleString("en-US")}`;
}

export function fmtPct(n: number): string {
  return `${n}%`;
}

export interface BuildArgs {
  id: string;
  skillId: string;
  level: DifficultyLevel;
  kind?: QuestionKind;
  prompt: string;
  context?: string;
  options?: Question["options"];
  answer: string | number | string[];
  tolerance?: number;
  unit?: string;
  hints: string[];
  explanationSteps: string[];
  whyItMatters?: string;
  commonTrap?: string;
  mentalShortcut?: string;
  mistakeType?: Question["mistakeType"];
}

export function buildQuestion(a: BuildArgs): Question {
  return {
    id: a.id,
    skillId: a.skillId,
    kind: a.kind ?? "numeric",
    level: a.level,
    prompt: a.prompt,
    context: a.context,
    options: a.options,
    answer: a.answer,
    tolerance: a.tolerance,
    unit: a.unit,
    hints: a.hints,
    explanationSteps: a.explanationSteps,
    whyItMatters: a.whyItMatters,
    commonTrap: a.commonTrap,
    mentalShortcut: a.mentalShortcut,
    mistakeType: a.mistakeType ?? "Arithmetic",
  };
}

/** Companies/clients used to keep generated word problems varied. */
export const CLIENT_NAMES = [
  "Northbridge Retail",
  "Solvix Health",
  "Vantage Airlines",
  "Cobalt Bank",
  "Ferro Manufacturing",
  "BrightLeaf CPG",
  "Marlow Hotels",
  "Quill & Co. SaaS",
  "Harbor Grocers",
  "Alden Logistics",
  "Crestline Insurance",
  "Fennel Restaurants",
  "Ridgeline Telecom",
  "Verity Pharma",
  "Oakstone Energy",
];

export const PRODUCT_NAMES = [
  "the flagship product line",
  "the premium segment",
  "the core subscription tier",
  "the national accounts channel",
  "the online storefront",
  "the private-label brand",
];
