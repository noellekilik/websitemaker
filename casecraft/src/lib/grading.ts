import { Question } from "./types";

export type GradingMode = "auto" | "self";

/** Which kinds/shapes can be graded automatically vs. require the learner to self-assess free text. */
export function gradingModeFor(q: Question): GradingMode {
  if (q.kind === "multiple-choice" || q.kind === "select-all" || q.kind === "ordering" || q.kind === "matching") {
    return "auto";
  }
  if (q.kind === "numeric" || q.kind === "percent" || q.kind === "dollar" || q.kind === "fill-equation") {
    return "auto";
  }
  // table/chart/case-prompt/recommendation/error-identification: auto if MC-style (has options), else self.
  if (q.options && q.options.length > 0) return "auto";
  return "self";
}

export type AnswerValue = string | string[] | Record<string, string> | null;

export function gradeAuto(q: Question, value: AnswerValue): boolean {
  switch (q.kind) {
    case "numeric":
    case "percent":
    case "dollar":
    case "fill-equation": {
      const user = typeof value === "string" ? parseFloat(value) : NaN;
      const correct = typeof q.answer === "number" ? q.answer : parseFloat(String(q.answer));
      if (Number.isNaN(user) || Number.isNaN(correct)) return false;
      const tol = q.tolerance ?? Math.max(Math.abs(correct) * 0.02, 0.01);
      return Math.abs(user - correct) <= tol;
    }
    case "select-all": {
      const userArr = Array.isArray(value) ? [...value].sort() : [];
      const correctArr = Array.isArray(q.answer) ? [...q.answer].sort() : [];
      return JSON.stringify(userArr) === JSON.stringify(correctArr);
    }
    case "ordering": {
      const userArr = Array.isArray(value) ? value : [];
      const correctArr = Array.isArray(q.answer) ? q.answer : [];
      return JSON.stringify(userArr) === JSON.stringify(correctArr);
    }
    case "matching": {
      const userMap = value && typeof value === "object" && !Array.isArray(value) ? value : {};
      const correctMap = typeof q.answer === "object" && !Array.isArray(q.answer) ? q.answer : {};
      const keys = Object.keys(correctMap);
      if (keys.length === 0) return false;
      return keys.every((k) => userMap[k] === correctMap[k]);
    }
    default: {
      // multiple-choice / table / chart / case-prompt style with options
      return value === q.answer;
    }
  }
}

export function formatCorrectAnswer(q: Question): string {
  if (q.kind === "multiple-choice" || (q.options && !Array.isArray(q.answer))) {
    const opt = q.options?.find((o) => o.id === q.answer);
    return opt ? opt.label : String(q.answer);
  }
  if (q.kind === "select-all" && Array.isArray(q.answer)) {
    return q.answer
      .map((id) => q.options?.find((o) => o.id === id)?.label ?? id)
      .join(", ");
  }
  if (q.kind === "ordering" && Array.isArray(q.answer)) {
    return q.answer.map((s, i) => `${i + 1}. ${s}`).join("  ");
  }
  if (q.kind === "matching" && typeof q.answer === "object" && !Array.isArray(q.answer)) {
    return Object.entries(q.answer)
      .map(([k, v]) => `${k} → ${v}`)
      .join("; ");
  }
  if (Array.isArray(q.answer)) return q.answer[0] ?? "";
  const unit = q.unit === "%" ? "%" : q.unit === "$" ? "" : "";
  const prefix = q.unit === "$" ? "$" : "";
  return `${prefix}${q.answer}${unit ? unit : q.unit ? ` ${q.unit}` : ""}`;
}
