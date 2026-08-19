import { ChoiceOption } from "../types";

export function opts(...labels: string[]): ChoiceOption[] {
  return labels.map((label, i) => ({ id: String.fromCharCode(97 + i), label }));
}
