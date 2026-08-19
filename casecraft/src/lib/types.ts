// ============================================================================
// CaseCraft core data model
// Everything the app persists (localStorage) or renders is typed here.
// Designed so a database can later mirror this shape 1:1 (skill/question ids
// are stable strings, attempts are append-only events).
// ============================================================================

export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  1: "Recognition",
  2: "Basic Calculation",
  3: "Business Application",
  4: "Multi-Step Problem",
  5: "Interview-Style",
};

export type MasteryBand =
  | "Beginner"
  | "Developing"
  | "Proficient"
  | "Strong"
  | "Near Mastery"
  | "Mastered";

export function bandForScore(score: number): MasteryBand {
  if (score >= 100) return "Mastered";
  if (score >= 90) return "Near Mastery";
  if (score >= 80) return "Strong";
  if (score >= 60) return "Proficient";
  if (score >= 30) return "Developing";
  return "Beginner";
}

export const BAND_COLORS: Record<MasteryBand, { bg: string; text: string; bar: string }> = {
  Beginner: { bg: "bg-slate-100", text: "text-slate-600", bar: "bg-slate-400" },
  Developing: { bg: "bg-amber-50", text: "text-amber-700", bar: "bg-amber-400" },
  Proficient: { bg: "bg-blue-50", text: "text-blue-700", bar: "bg-blue-500" },
  Strong: { bg: "bg-teal-50", text: "text-teal-700", bar: "bg-teal-500" },
  "Near Mastery": { bg: "bg-emerald-50", text: "text-emerald-700", bar: "bg-emerald-500" },
  Mastered: { bg: "bg-emerald-100", text: "text-emerald-800", bar: "bg-emerald-600" },
};

// ----------------------------------------------------------------------------
// Question types
// ----------------------------------------------------------------------------

export type QuestionKind =
  | "multiple-choice"
  | "select-all"
  | "numeric"
  | "percent"
  | "dollar"
  | "short-answer"
  | "ordering"
  | "fill-equation"
  | "table-interpretation"
  | "chart-interpretation"
  | "case-prompt"
  | "structure-building"
  | "recommendation"
  | "error-identification"
  | "matching";

export interface ChoiceOption {
  id: string;
  label: string;
}

export interface TableData {
  columns: string[];
  rows: (string | number)[][];
}

export interface ChartData {
  kind: "bar" | "line" | "stacked-bar";
  labels: string[];
  series: { name: string; values: number[] }[];
  unit?: string;
}

export interface MatchPair {
  left: string;
  right: string;
}

/** A single practice question. `answer` shape depends on `kind`. */
export interface Question {
  id: string;
  skillId: string;
  kind: QuestionKind;
  level: DifficultyLevel;
  prompt: string;
  /** Extra context shown above the prompt (case framing, exhibit intro, etc.) */
  context?: string;
  table?: TableData;
  chart?: ChartData;
  options?: ChoiceOption[]; // multiple-choice / select-all
  matchPairs?: MatchPair[]; // matching
  orderItems?: string[]; // ordering — items shown shuffled, answer = correct order of ids/text
  /** Correct answer. Numeric types: number. MC: option id. Select-all: option id[].
   * Ordering: string[] (correct order). Matching: Record<left,right>. Short-answer/
   * structure/recommendation: string[] of acceptable keyword sets (graded leniently
   * client-side, or self-assessed). */
  answer: string | number | string[] | Record<string, string>;
  /** Acceptable +/- tolerance for numeric/percent/dollar answers */
  tolerance?: number;
  unit?: string; // "%", "$", "$M", "units", etc.
  hints: string[];
  explanationSteps: string[];
  whyItMatters?: string;
  commonTrap?: string;
  mentalShortcut?: string;
  mistakeType?: MistakeType;
}

export type MistakeType =
  | "Arithmetic"
  | "Formula Selection"
  | "Units"
  | "Business Judgment"
  | "Structure"
  | "Interpretation"
  | "Assumption"
  | "Communication";

/** A parameterized generator produces fresh Questions on demand. */
export interface QuestionGenerator {
  id: string;
  skillId: string;
  levels: DifficultyLevel[];
  generate: (level: DifficultyLevel) => Question;
}

// ----------------------------------------------------------------------------
// Curriculum
// ----------------------------------------------------------------------------

export interface LessonSection {
  whatIsIt: string;
  whyItMatters: string;
  formula?: string;
  formulaNotes?: string;
  workedExample: { setup: string; steps: string[]; answer: string };
  commonTrap: string;
  yourTurn: {
    prompt: string;
    kind: QuestionKind;
    options?: ChoiceOption[];
    answer: string | number;
    tolerance?: number;
    explanation: string;
  };
}

export interface Skill {
  id: string;
  code: string; // e.g. "A.1"
  name: string;
  moduleId: string;
  categoryId: string; // sub-grouping within module, e.g. "Percentages"
  summary: string;
  lesson: LessonSection;
  /** Hand-authored static questions for this skill (varied types, varied levels). */
  questions: Question[];
  /** Generator ids (refs into generators registry) usable for this skill, for unlimited practice. */
  generatorIds: string[];
}

export interface Category {
  id: string;
  name: string;
}

export interface Module {
  id: string;
  number: number;
  name: string;
  description: string;
  categories: Category[];
}

// ----------------------------------------------------------------------------
// Progress / persistence
// ----------------------------------------------------------------------------

export interface Attempt {
  id: string;
  skillId: string;
  questionId: string;
  timestamp: number;
  level: DifficultyLevel;
  correct: boolean;
  usedHints: number;
  userAnswer: string;
  correctAnswer: string;
  mode: "lesson" | "practice" | "diagnostic" | "mastery-challenge" | "mixed" | "review" | "case-gym";
}

export interface SkillMastery {
  skillId: string;
  score: number; // 0-100
  attempts: number;
  correct: number;
  lastPracticed: number | null;
  currentLevel: DifficultyLevel;
  streak: number; // consecutive correct
}

export interface ErrorLogEntry {
  id: string;
  timestamp: number;
  skillId: string;
  skillName: string;
  questionId: string;
  questionPrompt: string;
  userAnswer: string;
  correctAnswer: string;
  mistakeType: MistakeType;
  explanation: string;
  masteryScoreAtTime: number;
  resolved: boolean;
}

export interface FlashcardContent {
  id: string;
  category: string;
  front: string;
  back: string;
}

export interface FlashcardState {
  cardId: string;
  box: 0 | 1 | 2 | 3 | 4; // leitner box, 4 = mastered
  lastReviewed: number | null;
  nextDue: number;
  reviews: number;
}

export interface StudyPlanTask {
  id: string;
  label: string;
  kind: "practice" | "lesson" | "review" | "case";
  targetSkillId?: string;
  targetCount?: number;
  done: boolean;
}

export interface StudyPlan {
  date: string; // yyyy-mm-dd
  minutesGoal: number;
  tasks: StudyPlanTask[];
}

export interface DiagnosticResult {
  timestamp: number;
  overallScore: number;
  strongCategoryIds: string[];
  developingCategoryIds: string[];
  weakCategoryIds: string[];
  recommendedSkillIds: string[];
}

// ----------------------------------------------------------------------------
// Case Gym — staged mini case simulations
// ----------------------------------------------------------------------------

export type CaseType =
  | "profitability"
  | "market-sizing"
  | "growth"
  | "market-entry"
  | "pricing"
  | "operations"
  | "ma";

export interface CaseStage {
  id: string;
  /** What the interviewer says / reveals at this beat of the case. */
  interviewerPrompt: string;
  exhibit?: { table?: TableData; chart?: ChartData };
  question: {
    kind: QuestionKind;
    prompt: string;
    options?: ChoiceOption[];
    answer: string | number | string[];
    tolerance?: number;
    explanation: string;
  };
}

export interface MiniCase {
  id: string;
  title: string;
  clientName: string;
  caseType: CaseType;
  industry: string;
  difficulty: DifficultyLevel;
  briefing: string;
  stages: CaseStage[];
  finalPrompt: string;
  finalGuidance: string;
}

export interface BehavioralStory {
  id: string;
  prompt: string; // which behavioral question this answers
  situation: string;
  task: string;
  action: string;
  result: string;
  reflection: string;
}

export interface UserProgress {
  createdAt: number;
  beginnerMode: boolean;
  streakDays: number;
  lastActiveDate: string | null;
  totalQuestionsAnswered: number;
  totalCorrect: number;
  questionsToday: number;
  correctToday: number;
  todayDate: string | null;
  studyTimeMinutes: number;
  mastery: Record<string, SkillMastery>;
  attempts: Attempt[];
  errorLog: ErrorLogEntry[];
  flashcards: Record<string, FlashcardState>;
  diagnosticResult: DiagnosticResult | null;
  studyPlan: StudyPlan | null;
  behavioralStories: BehavioralStory[];
  completedCaseIds: string[];
}
