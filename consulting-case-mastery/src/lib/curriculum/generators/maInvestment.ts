import type { QuestionGenerator } from "@/lib/types";
import { makeRng, randInt } from "@/lib/random";
import { buildQuestion, scaleForBeginner } from "./helpers";
import { formatMoney } from "@/lib/format";

export const maValueGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "ma-value-equation";
  const standalone = scaleForBeginner(randInt(rng, 100, 900) * 1_000_000, opts?.beginnerMode);
  const costSynergies = scaleForBeginner(randInt(rng, 5, 60) * 1_000_000, opts?.beginnerMode);
  const revenueSynergies = scaleForBeginner(randInt(rng, 5, 50) * 1_000_000, opts?.beginnerMode);
  const integrationCost = scaleForBeginner(randInt(rng, 10, 80) * 1_000_000, opts?.beginnerMode);
  const value = standalone + costSynergies + revenueSynergies - integrationCost;

  return buildQuestion({
    skillId,
    difficulty,
    context: `Target's standalone value: ${formatMoney(standalone)}. Estimated cost synergies: ${formatMoney(costSynergies)}. Estimated revenue synergies: ${formatMoney(revenueSynergies)}. Estimated integration costs: ${formatMoney(integrationCost)}.`,
    prompt: "What is the total value of the target to the acquirer?",
    correctValue: value,
    tolerance: Math.max(1_000_000, value * 0.02),
    unit: "$",
    explanationSteps: [
      { label: "Formula", detail: "Value = Standalone Value + Synergies − Integration Costs (− Risk)" },
      { label: "Step 1", detail: `Total synergies = ${formatMoney(costSynergies)} + ${formatMoney(revenueSynergies)} = ${formatMoney(costSynergies + revenueSynergies)}` },
      { label: "Step 2", detail: `Value = ${formatMoney(standalone)} + ${formatMoney(costSynergies + revenueSynergies)} − ${formatMoney(integrationCost)} = ${formatMoney(value)}` },
    ],
    whyItMatters: "This equation is the backbone of every M&A valuation case - it forces you to separate what the target is worth alone from what it's worth WITH the acquirer.",
    commonTrap: "Forgetting to subtract integration costs, or double-counting synergies that overlap between cost and revenue categories.",
    mentalShortcut: "Start from standalone value (what the target is worth on its own), then add only what's genuinely incremental from combining the two companies.",
    hints: ["Start with standalone value.", "Add both types of synergies.", "Subtract integration costs at the end."],
    mistakeType: "formula-selection",
  });
};
