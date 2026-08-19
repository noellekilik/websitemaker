import { ChoiceOption, DifficultyLevel, MistakeType, Question, QuestionKind, TableData, ChartData, MatchPair } from "../types";

let n = 0;
function nextIdx() {
  n += 1;
  return n;
}

export interface SQArgs {
  skillId: string;
  level: DifficultyLevel;
  kind?: QuestionKind;
  prompt: string;
  context?: string;
  options?: ChoiceOption[];
  table?: TableData;
  chart?: ChartData;
  matchPairs?: MatchPair[];
  orderItems?: string[];
  answer: Question["answer"];
  tolerance?: number;
  unit?: string;
  hints?: string[];
  steps: string[];
  why?: string;
  trap?: string;
  shortcut?: string;
  mistakeType?: MistakeType;
}

/** Compact builder for hand-authored curriculum questions. */
export function sq(a: SQArgs): Question {
  return {
    id: `${a.skillId}-s${nextIdx()}`,
    skillId: a.skillId,
    kind: a.kind ?? "multiple-choice",
    level: a.level,
    prompt: a.prompt,
    context: a.context,
    table: a.table,
    chart: a.chart,
    options: a.options,
    matchPairs: a.matchPairs,
    orderItems: a.orderItems,
    answer: a.answer,
    tolerance: a.tolerance,
    unit: a.unit,
    hints: a.hints ?? [],
    explanationSteps: a.steps,
    whyItMatters: a.why,
    commonTrap: a.trap,
    mentalShortcut: a.shortcut,
    mistakeType: a.mistakeType ?? "Business Judgment",
  };
}

export function opts(...labels: string[]): ChoiceOption[] {
  return labels.map((label, i) => ({ id: String.fromCharCode(97 + i), label }));
}
