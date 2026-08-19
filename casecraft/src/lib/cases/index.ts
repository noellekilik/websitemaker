import { MiniCase } from "../types";
import { FRESHFORK_CASE } from "./profitability";
import { PETCARE_SIZING_CASE } from "./marketSizing";
import { QUILLSOFT_GROWTH_CASE } from "./growth";
import { MARLOW_ENTRY_CASE } from "./marketEntry";
import { QUILL_PRICING_CASE } from "./pricing";
import { FERRO_OPERATIONS_CASE } from "./operations";
import { COBALT_MA_CASE } from "./ma";

export const ALL_CASES: MiniCase[] = [
  FRESHFORK_CASE,
  PETCARE_SIZING_CASE,
  QUILLSOFT_GROWTH_CASE,
  MARLOW_ENTRY_CASE,
  QUILL_PRICING_CASE,
  FERRO_OPERATIONS_CASE,
  COBALT_MA_CASE,
];

export const CASE_BY_ID = new Map(ALL_CASES.map((c) => [c.id, c]));

export function getCase(id: string): MiniCase | undefined {
  return CASE_BY_ID.get(id);
}
