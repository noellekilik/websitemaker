import type { Question } from "./types";

export type AnswerValue =
  | { kind: "choice"; indexes: number[] }
  | { kind: "numeric"; value: number | null }
  | { kind: "ordering"; order: number[] }
  | { kind: "matching"; selections: Record<number, string> }
  | { kind: "open"; text: string; selfAssessedCorrect: boolean | null };

export function isChoiceType(type: Question["type"]): boolean {
  return ["multiple-choice", "select-all", "recommendation-selection", "error-identification"].includes(type);
}

export function isNumericType(type: Question["type"]): boolean {
  return ["numeric", "percentage", "currency"].includes(type);
}

export function isOpenType(type: Question["type"]): boolean {
  return ["short-answer", "structure-building", "case-prompt"].includes(type);
}

function sameSet(a: number[], b: number[]): boolean {
  if (a.length !== b.length) return false;
  const sa = [...a].sort();
  const sb = [...b].sort();
  return sa.every((v, i) => v === sb[i]);
}

export function gradeAnswer(q: Question, answer: AnswerValue): boolean {
  if (answer.kind === "choice") {
    return sameSet(answer.indexes, q.correctChoiceIndexes ?? []);
  }
  if (answer.kind === "numeric") {
    if (answer.value === null || q.correctValue === undefined) return false;
    const tolerance = q.tolerance ?? Math.max(0.5, Math.abs(q.correctValue) * 0.02);
    return Math.abs(answer.value - q.correctValue) <= tolerance;
  }
  if (answer.kind === "ordering") {
    if (!q.correctOrder) return false;
    return answer.order.every((v, i) => v === q.correctOrder![i]);
  }
  if (answer.kind === "matching") {
    if (!q.matchingPairs) return false;
    return q.matchingPairs.every((pair, i) => answer.selections[i] === pair.right);
  }
  if (answer.kind === "open") {
    return answer.selfAssessedCorrect ?? false;
  }
  return false;
}

export function formatCorrectAnswer(q: Question): string {
  if (isChoiceType(q.type)) {
    return (q.correctChoiceIndexes ?? []).map((i) => q.choices?.[i]).join(", ");
  }
  if (isNumericType(q.type)) {
    const unit = q.unit === "$" ? "" : ` ${q.unit ?? ""}`;
    const prefix = q.unit === "$" ? "$" : "";
    return `${prefix}${q.correctValue?.toLocaleString(undefined, { maximumFractionDigits: 2 })}${unit}`.trim();
  }
  if (q.type === "ordering") {
    return (q.correctOrder ?? []).map((i) => q.orderItems?.[i]).join(" → ");
  }
  if (q.type === "matching") {
    return (q.matchingPairs ?? []).map((p) => `${p.left} → ${p.right}`).join("; ");
  }
  return q.sampleAnswer ?? "";
}

export function formatUserAnswer(q: Question, answer: AnswerValue): string {
  if (answer.kind === "choice") {
    return answer.indexes.map((i) => q.choices?.[i]).join(", ") || "(no answer)";
  }
  if (answer.kind === "numeric") {
    return answer.value === null ? "(no answer)" : String(answer.value);
  }
  if (answer.kind === "ordering") {
    return answer.order.map((i) => q.orderItems?.[i]).join(" → ");
  }
  if (answer.kind === "matching") {
    return (q.matchingPairs ?? []).map((p, i) => `${p.left} → ${answer.selections[i] ?? "?"}`).join("; ");
  }
  if (answer.kind === "open") {
    return answer.text || "(no answer)";
  }
  return "";
}
