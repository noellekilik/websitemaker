import type { QuestionGenerator } from "@/lib/types";
import { makeRng, randInt, randChoice } from "@/lib/random";
import { buildQuestion, scaleForBeginner } from "./helpers";
import { formatMoney } from "@/lib/format";

export const pricingProfitGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "pr-pricing-profit-calc";
  const price = scaleForBeginner(randInt(rng, 20, 200), opts?.beginnerMode);
  const varCost = Math.round(price * (randInt(rng, 30, 65) / 100));
  const volume = scaleForBeginner(randInt(rng, 1000, 60000), opts?.beginnerMode);
  const fixedCost = scaleForBeginner(randInt(rng, 20, 400) * 1000, opts?.beginnerMode);
  const profit = (price - varCost) * volume - fixedCost;

  return buildQuestion({
    skillId,
    difficulty,
    context: `Price = $${price}, Variable Cost = $${varCost}/unit, Volume = ${volume.toLocaleString()} units, Fixed Costs = $${fixedCost.toLocaleString()}.`,
    prompt: "What is total profit?",
    correctValue: profit,
    tolerance: Math.max(50, Math.abs(profit) * 0.02),
    unit: "$",
    explanationSteps: [
      { label: "Formula", detail: "Profit = (Price − Variable Cost) × Volume − Fixed Cost" },
      { label: "Step 1", detail: `Contribution per unit = $${price} − $${varCost} = $${price - varCost}` },
      { label: "Step 2", detail: `Total contribution = $${price - varCost} × ${volume.toLocaleString()} = ${formatMoney((price - varCost) * volume)}` },
      { label: "Step 3", detail: `Profit = ${formatMoney((price - varCost) * volume)} − ${formatMoney(fixedCost)} = ${formatMoney(profit)}` },
    ],
    whyItMatters: "This is THE core pricing profit equation - almost every pricing case eventually reduces to this formula.",
    commonTrap: "Subtracting fixed costs per unit instead of once, at the very end, against total contribution.",
    mentalShortcut: "Find contribution per unit first, scale to total contribution, THEN subtract fixed costs once at the end.",
    hints: ["Start with contribution per unit (Price − Variable Cost).", "Multiply by volume to get total contribution.", "Subtract fixed costs ONCE, not per unit."],
    mistakeType: "formula-selection",
  });
};

export const priceChangeImpactGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "pr-price-change-impact";
  const price = randInt(rng, 30, 150);
  const varCost = Math.round(price * (randInt(rng, 35, 60) / 100));
  const volume = scaleForBeginner(randInt(rng, 5000, 60000), opts?.beginnerMode);
  const priceChangePct = randChoice(rng, [-15, -10, -5, 5, 10, 15]);
  const volumeChangePct = randChoice(rng, [-20, -12, -6, 4, 8]);

  const newPrice = price * (1 + priceChangePct / 100);
  const newVolume = Math.round(volume * (1 + volumeChangePct / 100));
  const oldProfit = (price - varCost) * volume;
  const newProfit = (newPrice - varCost) * newVolume;

  return buildQuestion({
    skillId,
    difficulty,
    context: `Current: Price $${price}, Variable Cost $${varCost}, Volume ${volume.toLocaleString()}. Proposed: price changes ${priceChangePct > 0 ? "+" : ""}${priceChangePct}%, which management expects will change volume by ${volumeChangePct > 0 ? "+" : ""}${volumeChangePct}%.`,
    prompt: "Should the client make this price change? Enter the dollar change in total profit (positive = better, negative = worse).",
    correctValue: Math.round(newProfit - oldProfit),
    tolerance: Math.max(500, Math.abs(newProfit - oldProfit) * 0.05),
    unit: "$",
    explanationSteps: [
      { label: "Step 1", detail: `Current profit = ($${price} − $${varCost}) × ${volume.toLocaleString()} = ${formatMoney(oldProfit)}` },
      { label: "Step 2", detail: `New price = $${price} × ${(1 + priceChangePct / 100).toFixed(2)} = $${newPrice.toFixed(2)}` },
      { label: "Step 3", detail: `New volume = ${volume.toLocaleString()} × ${(1 + volumeChangePct / 100).toFixed(2)} = ${newVolume.toLocaleString()}` },
      { label: "Step 4", detail: `New profit = ($${newPrice.toFixed(2)} − $${varCost}) × ${newVolume.toLocaleString()} = ${formatMoney(newProfit)}` },
      { label: "Step 5", detail: `Change = ${formatMoney(newProfit)} − ${formatMoney(oldProfit)} = ${formatMoney(newProfit - oldProfit)}` },
    ],
    whyItMatters: "This is the classic price-volume tradeoff test: a price INCREASE can destroy profit if volume falls too much, and a price CUT can grow profit if volume rises enough.",
    commonTrap: "Assuming a price increase is automatically good, or a price decrease automatically bad, without running the actual contribution math.",
    mentalShortcut: "Always compute profit fully at both the old and new price/volume - intuition about direction is often wrong here.",
    hints: ["Compute total profit under current conditions first.", "Then compute total profit under the new price and new volume.", "Compare the two - don't assume the direction."],
    mistakeType: "formula-selection",
  });
};
