import type { DifficultyLevel, DiagnosticResult, Question } from "@/lib/types";
import { getQuestionForSkill } from "./index";
import { getModule } from "./modules";

/** Fixed skill/difficulty plan for the diagnostic: ~30 questions spanning
 * mental math, business math, profitability, market sizing, fundamentals,
 * structuring, and data interpretation - roughly increasing in difficulty. */
const DIAGNOSTIC_PLAN: { skillId: string; difficulty: DifficultyLevel }[] = [
  { skillId: "mm-percent-of-number", difficulty: 1 },
  { skillId: "mm-fraction-to-percent", difficulty: 1 },
  { skillId: "mm-percent-increase", difficulty: 2 },
  { skillId: "mm-percent-decrease", difficulty: 2 },
  { skillId: "mm-percent-points-vs-change", difficulty: 2 },
  { skillId: "mm-ratios", difficulty: 2 },
  { skillId: "mm-mental-multiplication", difficulty: 2 },
  { skillId: "mm-business-notation", difficulty: 2 },
  { skillId: "bf-revenue-cost-profit", difficulty: 1 },
  { skillId: "bf-margin-types", difficulty: 2 },
  { skillId: "bf-cost-structure", difficulty: 2 },
  { skillId: "cm-profit-formula", difficulty: 2 },
  { skillId: "cm-revenue-formula", difficulty: 2 },
  { skillId: "cm-market-share", difficulty: 3 },
  { skillId: "cm-margin", difficulty: 2 },
  { skillId: "cm-growth-rate", difficulty: 3 },
  { skillId: "cm-contribution-per-unit", difficulty: 2 },
  { skillId: "cm-breakeven-units", difficulty: 3 },
  { skillId: "cm-weighted-average", difficulty: 3 },
  { skillId: "seg-mix-effects", difficulty: 3 },
  { skillId: "prof-diagnose-framework", difficulty: 2 },
  { skillId: "prof-driver-type", difficulty: 2 },
  { skillId: "ms-population-based", difficulty: 2 },
  { skillId: "ms-bottom-up", difficulty: 3 },
  { skillId: "ms-assumption-building", difficulty: 2 },
  { skillId: "st-mece", difficulty: 2 },
  { skillId: "st-hypothesis", difficulty: 2 },
  { skillId: "ex-four-step-method", difficulty: 2 },
  { skillId: "ex-table-interpretation", difficulty: 3 },
  { skillId: "rg-levers", difficulty: 2 },
];

export interface DiagnosticQuestionSlot {
  skillId: string;
  moduleId: string;
  question: Question;
}

export function buildDiagnostic(): DiagnosticQuestionSlot[] {
  const slots: DiagnosticQuestionSlot[] = [];
  for (const plan of DIAGNOSTIC_PLAN) {
    const question = getQuestionForSkill(plan.skillId, plan.difficulty, { beginnerMode: false });
    if (!question) continue;
    const moduleId = question.skillId.startsWith("mm-")
      ? "mental-math"
      : question.skillId.startsWith("cm-")
        ? "case-math"
        : question.skillId.startsWith("bf-")
          ? "business-fundamentals"
          : question.skillId.startsWith("seg-")
            ? "segmentation"
            : question.skillId.startsWith("prof-")
              ? "profitability"
              : question.skillId.startsWith("ms-")
                ? "market-sizing"
                : question.skillId.startsWith("st-")
                  ? "structuring"
                  : question.skillId.startsWith("ex-")
                    ? "exhibits"
                    : question.skillId.startsWith("rg-")
                      ? "revenue-growth"
                      : "case-math";
    slots.push({ skillId: plan.skillId, moduleId, question });
  }
  return slots;
}

export interface DiagnosticAnswer {
  skillId: string;
  moduleId: string;
  correct: boolean;
}

export function scoreDiagnostic(answers: DiagnosticAnswer[]): DiagnosticResult {
  const byModule: Record<string, { correct: number; total: number }> = {};
  for (const a of answers) {
    byModule[a.moduleId] ??= { correct: 0, total: 0 };
    byModule[a.moduleId].total += 1;
    if (a.correct) byModule[a.moduleId].correct += 1;
  }

  const moduleScores: Record<string, number> = {};
  for (const [moduleId, stats] of Object.entries(byModule)) {
    moduleScores[moduleId] = Math.round((stats.correct / stats.total) * 100);
  }

  const strongAreas: string[] = [];
  const developingAreas: string[] = [];
  const weakAreas: string[] = [];

  for (const [moduleId, score] of Object.entries(moduleScores)) {
    const name = getModule(moduleId)?.title ?? moduleId;
    if (score >= 75) strongAreas.push(name);
    else if (score >= 45) developingAreas.push(name);
    else weakAreas.push(name);
  }

  const totalCorrect = answers.filter((a) => a.correct).length;
  const overallReadiness = Math.round((totalCorrect / Math.max(1, answers.length)) * 100);

  return {
    date: new Date().toISOString(),
    overallReadiness,
    strongAreas,
    developingAreas,
    weakAreas,
    moduleScores,
  };
}
