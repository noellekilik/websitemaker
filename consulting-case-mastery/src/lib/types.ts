// Core data model for the consulting case-prep mastery platform.
// Designed so a real database could replace localStorage later without
// changing the shape of these types (see lib/storage.ts).

export type ModuleId =
  | "mental-math"
  | "case-math"
  | "business-fundamentals"
  | "segmentation"
  | "revenue-growth"
  | "profitability"
  | "market-sizing"
  | "growth-strategy"
  | "market-entry"
  | "pricing"
  | "marketing-economics"
  | "operations"
  | "ma-investment"
  | "exhibits"
  | "structuring"
  | "brainstorming"
  | "synthesis"
  | "recommendations"
  | "industry-intuition"
  | "behavioral";

export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  1: "Recognition",
  2: "Basic calculation",
  3: "Business application",
  4: "Multi-step problem",
  5: "Interview-style",
};

export type QuestionType =
  | "multiple-choice"
  | "numeric"
  | "percentage"
  | "currency"
  | "short-answer"
  | "select-all"
  | "ordering"
  | "equation"
  | "table-interpretation"
  | "chart-interpretation"
  | "case-prompt"
  | "structure-building"
  | "recommendation-selection"
  | "error-identification"
  | "matching";

export type MistakeType =
  | "arithmetic"
  | "formula-selection"
  | "units"
  | "business-judgment"
  | "structure"
  | "interpretation"
  | "assumption"
  | "communication";

/** A single step in a worked/step-by-step explanation. */
export interface ExplanationStep {
  label: string;
  detail: string;
}

/** Optional structured data rendered above a question (table/chart). */
export interface QuestionExhibit {
  kind: "table" | "bar-chart" | "line-chart";
  title: string;
  /** Table: rows of cells. Chart: categories + series. */
  columns?: string[];
  rows?: (string | number)[][];
  categories?: string[];
  series?: { name: string; values: number[] }[];
  unit?: string;
}

export interface MatchingPair {
  left: string;
  right: string;
}

export interface Question {
  id: string;
  skillId: string;
  difficulty: DifficultyLevel;
  type: QuestionType;
  prompt: string;
  /** Extra context/case framing shown above the prompt. */
  context?: string;
  exhibit?: QuestionExhibit;

  // multiple-choice / select-all / recommendation-selection / error-identification
  choices?: string[];
  correctChoiceIndexes?: number[];

  // numeric / percentage / currency
  correctValue?: number;
  tolerance?: number; // absolute tolerance allowed
  unit?: string; // e.g. "%" or "$"

  // short-answer / structure-building (keyword-graded, self-assessed for open ones)
  acceptableKeywords?: string[];
  sampleAnswer?: string;

  // ordering
  orderItems?: string[];
  correctOrder?: number[];

  // matching
  matchingPairs?: MatchingPair[];

  explanationSteps: ExplanationStep[];
  whyItMatters?: string;
  commonTrap?: string;
  mentalShortcut?: string;
  hints: string[];
  mistakeType: MistakeType;
}

/** A generator produces an (effectively) unlimited stream of parameterized questions. */
export type QuestionGenerator = (
  difficulty: DifficultyLevel,
  opts?: { beginnerMode?: boolean; seed?: number }
) => Question;

export interface LessonSection {
  whatIsIt: string;
  whyItMatters: string;
  formula?: string;
  workedExample: ExplanationStep[];
  commonTrap: string;
  yourTurnQuestion: Question;
}

export interface Skill {
  id: string;
  moduleId: ModuleId;
  name: string;
  shortDescription: string;
  /** Sort key inside the module, e.g. "A.1" */
  code: string;
  lesson?: LessonSection;
  generator?: QuestionGenerator;
  staticQuestions?: Question[];
  tags?: string[];
}

export interface Module {
  id: ModuleId;
  title: string;
  description: string;
  order: number;
  color: string;
}

// ---------------- Progress / mastery ----------------

export type MasteryTier =
  | "beginner"
  | "developing"
  | "proficient"
  | "strong"
  | "near-mastery"
  | "mastered";

export interface SkillMastery {
  skillId: string;
  score: number; // 0-100
  attempts: number;
  correct: number;
  lastPracticed: string | null; // ISO date
  highestDifficultyCorrect: DifficultyLevel | 0;
}

export interface ErrorLogEntry {
  id: string;
  date: string; // ISO
  skillId: string;
  questionId: string;
  questionPrompt: string;
  userAnswer: string;
  correctAnswer: string;
  mistakeType: MistakeType;
  explanation: string;
  masteryScoreAtTime: number;
}

export interface AttemptRecord {
  id: string;
  date: string;
  skillId: string;
  questionId: string;
  difficulty: DifficultyLevel;
  correct: boolean;
  hintsUsed: number;
  timeMs: number;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  questionsAnswered: number;
  correct: number;
  minutesStudied: number;
}

export interface StudyPlanTask {
  id: string;
  label: string;
  kind: "practice" | "lesson" | "review" | "case";
  targetId: string; // skillId or caseId
  targetCount?: number;
  done: boolean;
}

export interface StudyPlan {
  date: string;
  minutesGoal: number;
  tasks: StudyPlanTask[];
}

export interface FlashcardReview {
  cardId: string;
  box: 0 | 1 | 2 | 3 | 4; // leitner-style box (Again..Easy escalates)
  lastReviewed: string | null;
  timesReviewed: number;
}

export interface DiagnosticResult {
  date: string;
  overallReadiness: number;
  strongAreas: string[];
  developingAreas: string[];
  weakAreas: string[];
  moduleScores: Record<string, number>;
}

export interface UserProgress {
  streakDays: number;
  lastActiveDate: string | null;
  mastery: Record<string, SkillMastery>;
  errorLog: ErrorLogEntry[];
  attempts: AttemptRecord[];
  dailyActivity: Record<string, DailyActivity>;
  beginnerMode: boolean;
  studyPlan: StudyPlan | null;
  flashcardReviews: Record<string, FlashcardReview>;
  diagnosticResult: DiagnosticResult | null;
  diagnosticTaken: boolean;
  storyBank: { id: string; prompt: string; story: string }[];
  totalMinutesStudied: number;
}

// ---------------- Case Gym ----------------

export interface CaseChoice {
  id: string;
  label: string;
  /** feedback shown after picking this choice */
  feedback: string;
  isRecommended?: boolean;
  nextStageId?: string;
}

export interface CaseStage {
  id: string;
  interviewerText: string;
  exhibit?: QuestionExhibit;
  /** if present, user picks one */
  choices?: CaseChoice[];
  /** if present, user types a free response before continuing */
  freeResponsePrompt?: string;
  freeResponseSample?: string;
  nextStageId?: string; // used when no choices (linear)
}

export type CaseCategory =
  | "profitability"
  | "market-sizing"
  | "growth"
  | "market-entry"
  | "pricing"
  | "operations"
  | "ma";

export interface MiniCase {
  id: string;
  title: string;
  category: CaseCategory;
  clientBrief: string;
  difficulty: DifficultyLevel;
  stages: CaseStage[];
  startStageId: string;
}

// ---------------- Flashcards ----------------

export type FlashcardCategory =
  | "formulas"
  | "case-types"
  | "definitions"
  | "growth-levers"
  | "pricing"
  | "operations"
  | "market-sizing-assumptions"
  | "industry-drivers"
  | "segmentation";

export interface Flashcard {
  id: string;
  category: FlashcardCategory;
  front: string;
  back: string;
}
