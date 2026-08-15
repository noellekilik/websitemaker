import type { QuestionGenerator } from "@/lib/types";
import { makeRng, randInt, randChoice } from "@/lib/random";
import { buildQuestion, scaleForBeginner } from "./helpers";
import { formatMoney } from "@/lib/format";

const COMPANIES = ["Northgate Retail", "Alden Foods", "Brightline Air", "Vector Health", "Cascade Bank", "Marlow Media", "Optimo Logistics", "Pierce & Co.", "Riverton Grocers", "SunPeak Outdoor"];
const c = (rng: () => number) => randChoice(rng, COMPANIES);

export const profitFormula: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-profit-formula";
  const revenue = scaleForBeginner(randInt(rng, 20, 200) * (difficulty <= 2 ? 1_000 : 1_000_000), opts?.beginnerMode);
  const cost = Math.round(revenue * (randInt(rng, 55, 88) / 100));
  const profit = revenue - cost;

  return buildQuestion({
    skillId,
    difficulty,
    context: `${c(rng)} had revenue of ${formatMoney(revenue)} and total costs of ${formatMoney(cost)}.`,
    prompt: "What is profit?",
    correctValue: profit,
    tolerance: Math.max(1, revenue * 0.005),
    unit: "$",
    explanationSteps: [
      { label: "Formula", detail: "Profit = Revenue − Cost" },
      { label: "Step 1", detail: `${formatMoney(revenue)} − ${formatMoney(cost)} = ${formatMoney(profit)}` },
    ],
    whyItMatters: "Profit = Revenue − Cost is the single most-used equation in case interviews - nearly every profitability case starts here.",
    commonTrap: "Adding cost to revenue instead of subtracting it.",
    mentalShortcut: "Round both numbers to 1-2 significant figures before subtracting.",
    hints: ["Profit is what's left after costs are paid.", "Profit = Revenue − Cost", `${formatMoney(revenue)} − ${formatMoney(cost)}`],
    mistakeType: "formula-selection",
  });
};

export const revenueFormula: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-revenue-formula";
  const price = scaleForBeginner(randInt(rng, 8, 400), opts?.beginnerMode);
  const volume = scaleForBeginner(randInt(rng, 200, 90000), opts?.beginnerMode);
  const revenue = price * volume;

  return buildQuestion({
    skillId,
    difficulty,
    context: difficulty >= 3 ? `${c(rng)} sells a product at $${price} per unit and sold ${volume.toLocaleString()} units last quarter.` : undefined,
    prompt: difficulty >= 3 ? "What was total revenue?" : `Price = $${price}, Volume = ${volume.toLocaleString()} units. What is Revenue?`,
    correctValue: revenue,
    tolerance: Math.max(1, revenue * 0.01),
    unit: "$",
    explanationSteps: [
      { label: "Formula", detail: "Revenue = Price × Volume" },
      { label: "Step 1", detail: `$${price} × ${volume.toLocaleString()} = ${formatMoney(revenue)}` },
    ],
    whyItMatters: "Revenue = Price × Volume is the starting point for diagnosing any revenue problem - did price or volume move?",
    commonTrap: "Adding price and volume instead of multiplying, or confusing price with average revenue per unit when a mix exists.",
    mentalShortcut: "Round price and volume to clean numbers, multiply, then adjust.",
    hints: ["Revenue = Price × Volume.", `$${price} × ${volume.toLocaleString()}`],
    mistakeType: "formula-selection",
  });
};

export const marketShareGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-market-share";

  if (difficulty === 1) {
    return buildQuestion({
      skillId,
      difficulty,
      type: "multiple-choice",
      prompt: "Which formula correctly calculates market share?",
      choices: [
        "Company Sales / Market Sales",
        "Market Sales / Company Sales",
        "Company Sales − Market Sales",
        "Company Sales × Market Sales",
      ],
      correctChoiceIndexes: [0],
      explanationSteps: [{ label: "Formula", detail: "Market Share = Company Sales / Total Market Sales" }],
      whyItMatters: "Market share is one of the most common metrics interviewers ask you to calculate or interpret.",
      commonTrap: "Flipping the numerator and denominator.",
      hints: ["Share is always a PART divided by the WHOLE.", "The company is the part; the market is the whole."],
      mistakeType: "formula-selection",
    });
  }

  if (difficulty === 2) {
    const marketSales = randInt(rng, 100, 900) * 1_000_000;
    const share = randChoice(rng, [8, 12, 15, 18, 22, 25, 30]);
    const companySales = Math.round((marketSales * share) / 100);
    return buildQuestion({
      skillId,
      difficulty,
      context: `${c(rng)} generates ${formatMoney(companySales)} in a ${formatMoney(marketSales)} market.`,
      prompt: "What is its market share?",
      correctValue: share,
      tolerance: 0.5,
      unit: "%",
      explanationSteps: [
        { label: "Formula", detail: "Market Share = Company Sales / Market Sales" },
        { label: "Step 1", detail: `${formatMoney(companySales)} / ${formatMoney(marketSales)} = ${(share / 100).toFixed(2)} → ${share}%` },
      ],
      whyItMatters: "This is the most literal, direct application of the formula - expect it as a warm-up in sizing or competitive cases.",
      commonTrap: "Dividing market sales by company sales (inverting the fraction).",
      mentalShortcut: "Round both numbers to 1-2 significant figures before dividing.",
      hints: ["Share = Company / Market.", `${formatMoney(companySales)} / ${formatMoney(marketSales)}`],
      mistakeType: "formula-selection",
    });
  }

  if (difficulty === 3) {
    const oldRev = randInt(rng, 30, 60) * 1_000_000;
    const newRev = oldRev + randInt(rng, 5, 20) * 1_000_000;
    const oldMarket = randInt(rng, 150, 250) * 1_000_000;
    const newMarket = oldMarket + randInt(rng, 40, 120) * 1_000_000;
    const oldShare = (oldRev / oldMarket) * 100;
    const newShare = (newRev / newMarket) * 100;
    const increased = newShare > oldShare;
    return buildQuestion({
      skillId,
      difficulty,
      type: "multiple-choice",
      context: `${c(rng)}'s revenue grew from ${formatMoney(oldRev)} to ${formatMoney(newRev)}, while the total market grew from ${formatMoney(oldMarket)} to ${formatMoney(newMarket)}.`,
      prompt: "Did the company's market share increase or decrease?",
      choices: ["Increased", "Decreased", "Stayed exactly the same", "Cannot be determined"],
      correctChoiceIndexes: [increased ? 0 : 1],
      explanationSteps: [
        { label: "Step 1", detail: `Old share = ${formatMoney(oldRev)} / ${formatMoney(oldMarket)} = ${oldShare.toFixed(1)}%` },
        { label: "Step 2", detail: `New share = ${formatMoney(newRev)} / ${formatMoney(newMarket)} = ${newShare.toFixed(1)}%` },
        { label: "Conclusion", detail: `Share ${increased ? "increased" : "decreased"} from ${oldShare.toFixed(1)}% to ${newShare.toFixed(1)}% - growing revenue doesn't guarantee growing share if the market grew faster (or slower).` },
      ],
      whyItMatters: "Revenue growth alone tells you nothing about competitive position - you must compare growth RATES.",
      commonTrap: "Assuming that because the company's revenue grew, its share must have grown too.",
      mentalShortcut: "Compare the company's growth RATE to the market's growth rate - whichever grew faster determines the direction of share.",
      hints: ["Calculate share at both points in time.", "Growing revenue in a faster-growing market can still mean LOSING share.", "Compute both percentages and compare."],
      mistakeType: "interpretation",
    });
  }

  if (difficulty === 4) {
    const segs = [
      { name: "Retail", company: randInt(rng, 10, 40) * 1_000_000, market: randInt(rng, 80, 200) * 1_000_000 },
      { name: "Online", company: randInt(rng, 15, 50) * 1_000_000, market: randInt(rng, 60, 180) * 1_000_000 },
      { name: "Wholesale", company: randInt(rng, 5, 25) * 1_000_000, market: randInt(rng, 40, 120) * 1_000_000 },
    ];
    const totalCompany = segs.reduce((s, x) => s + x.company, 0);
    const totalMarket = segs.reduce((s, x) => s + x.market, 0);
    const blendedShare = (totalCompany / totalMarket) * 100;
    return buildQuestion({
      skillId,
      difficulty,
      exhibit: {
        kind: "table",
        title: `${c(rng)} - Segment Sales`,
        columns: ["Segment", "Company Sales", "Segment Market Size"],
        rows: segs.map((s) => [s.name, formatMoney(s.company), formatMoney(s.market)]),
      },
      prompt: "What is the company's BLENDED (overall) market share across all three segments?",
      correctValue: Math.round(blendedShare * 10) / 10,
      tolerance: 1,
      unit: "%",
      explanationSteps: [
        { label: "Step 1", detail: `Total company sales = ${segs.map((s) => formatMoney(s.company)).join(" + ")} = ${formatMoney(totalCompany)}` },
        { label: "Step 2", detail: `Total market size = ${segs.map((s) => formatMoney(s.market)).join(" + ")} = ${formatMoney(totalMarket)}` },
        { label: "Step 3", detail: `Blended share = ${formatMoney(totalCompany)} / ${formatMoney(totalMarket)} = ${blendedShare.toFixed(1)}%` },
      ],
      whyItMatters: "Blended share requires summing the parts BEFORE dividing - a classic weighted-average trap.",
      commonTrap: "Averaging the three segment shares directly (adding the percentages and dividing by 3) instead of summing dollars first.",
      mentalShortcut: "Never average percentages across unequal-sized segments - always go back to the underlying dollars.",
      hints: ["Sum company sales across all segments first.", "Sum market size across all segments.", "Divide the two totals - don't average the individual percentages."],
      mistakeType: "formula-selection",
    });
  }

  // difficulty 5
  const oldShare = randInt(rng, 18, 30);
  const newShare = oldShare - randInt(rng, 2, 6);
  const marketGrowth = randInt(rng, 15, 35);
  return buildQuestion({
    skillId,
    difficulty,
    type: "short-answer",
    context: `${c(rng)}'s CEO is confused: "Our revenue is up 10% this year, so I don't understand why the board is worried." You've calculated that the total market grew ${marketGrowth}% over the same period, and the company's market share fell from ${oldShare}% to ${newShare}%.`,
    prompt: "In 2-3 sentences, explain to the CEO what's happening and what you'd investigate next.",
    sampleAnswer: `Revenue growth alone is misleading here - the market is growing faster (${marketGrowth}%) than the company (10%), so ${c(rng)} is actually losing competitive ground, with share falling from ${oldShare}% to ${newShare}%. I'd investigate whether competitors are winning on price, product, or distribution, and which customer segments are driving the market's faster growth that the company isn't capturing.`,
    acceptableKeywords: ["share", "losing", "market grew faster", "competitors", "relative", "lagging"],
    explanationSteps: [
      { label: "The core insight", detail: "Absolute revenue growth can mask relative decline - the right lens is always growth RELATIVE to the market." },
      { label: "Strong answer includes", detail: "1) State the share is falling despite revenue growth. 2) Explain why (market outgrowing the company). 3) Propose a next step (competitor or segment analysis)." },
    ],
    whyItMatters: "Synthesizing a math result into a business explanation for a client is exactly what interviewers are grading in the final minutes of a case.",
    commonTrap: "Reciting the numbers back without explaining the business implication ('so what') or proposing a next step.",
    hints: ["Lead with the counterintuitive insight: growth can coexist with losing.", "Compare growth rates, not absolute revenue.", "End with a proposed next analysis."],
    mistakeType: "communication",
  });
};

export const marginGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-margin";
  const revenue = scaleForBeginner(randInt(rng, 20, 300) * 1_000_000, opts?.beginnerMode);
  const marginPct = randChoice(rng, [8, 12, 15, 18, 22, 28, 35]);
  const profit = Math.round((revenue * marginPct) / 100);

  if (difficulty <= 3) {
    return buildQuestion({
      skillId,
      difficulty,
      context: `${c(rng)} earned ${formatMoney(profit)} in profit on ${formatMoney(revenue)} of revenue.`,
      prompt: "What is the profit margin?",
      correctValue: Math.round((profit / revenue) * 1000) / 10,
      tolerance: 0.5,
      unit: "%",
      explanationSteps: [
        { label: "Formula", detail: "Margin = Profit / Revenue" },
        { label: "Step 1", detail: `${formatMoney(profit)} / ${formatMoney(revenue)} = ${(profit / revenue).toFixed(3)} → ${Math.round((profit / revenue) * 1000) / 10}%` },
      ],
      whyItMatters: "Margin tells you how efficiently revenue converts to profit - critical for comparing businesses of different sizes.",
      commonTrap: "Dividing profit by COST instead of revenue.",
      mentalShortcut: "Margin is always profit over the TOP number (revenue), never over cost.",
      hints: ["Margin = Profit / Revenue.", `${formatMoney(profit)} / ${formatMoney(revenue)}`],
      mistakeType: "formula-selection",
    });
  }

  const cost = revenue - profit;
  return buildQuestion({
    skillId,
    difficulty,
    context: `${c(rng)}: Revenue ${formatMoney(revenue)}, Total Costs ${formatMoney(cost)}.`,
    prompt: "What is the profit margin (as a percent of revenue)?",
    correctValue: Math.round((profit / revenue) * 1000) / 10,
    tolerance: 0.7,
    unit: "%",
    explanationSteps: [
      { label: "Step 1", detail: `Profit = Revenue − Cost = ${formatMoney(revenue)} − ${formatMoney(cost)} = ${formatMoney(profit)}` },
      { label: "Step 2", detail: `Margin = Profit / Revenue = ${formatMoney(profit)} / ${formatMoney(revenue)} = ${Math.round((profit / revenue) * 1000) / 10}%` },
    ],
    whyItMatters: "You'll usually need to derive profit before you can compute margin - this two-step chain is extremely common.",
    commonTrap: "Computing margin as Profit / Cost, or forgetting to subtract cost from revenue first.",
    mentalShortcut: "Always derive Profit first (Revenue − Cost), then divide by Revenue.",
    hints: ["First find profit: Revenue − Cost.", "Then divide profit by REVENUE (not cost)."],
    mistakeType: "formula-selection",
  });
};

export const growthGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-growth-rate";
  const old = scaleForBeginner(randInt(rng, 20, 90) * 1_000_000, opts?.beginnerMode);
  const rate = randChoice(rng, [5, 8, 10, 12, 15, 20, 25]);
  const next = Math.round(old * (1 + rate / 100));

  return buildQuestion({
    skillId,
    difficulty,
    context: `${c(rng)} revenue: ${formatMoney(old)} last year, ${formatMoney(next)} this year.`,
    prompt: "What is the growth rate?",
    correctValue: rate,
    tolerance: 0.8,
    unit: "%",
    explanationSteps: [
      { label: "Formula", detail: "Growth = (New − Old) / Old" },
      { label: "Step 1", detail: `(${formatMoney(next)} − ${formatMoney(old)}) / ${formatMoney(old)} = ${rate}%` },
    ],
    whyItMatters: "Growth rate is the most frequently calculated metric across every case type.",
    commonTrap: "Dividing by the NEW value instead of the OLD (original) value.",
    mentalShortcut: "Change over ORIGINAL, always.",
    hints: ["Find the change first (New − Old).", "Divide by the ORIGINAL (old) value."],
    mistakeType: "formula-selection",
  });
};

export const contributionPerUnitGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-contribution-per-unit";
  const price = scaleForBeginner(randInt(rng, 15, 250), opts?.beginnerMode);
  const varCost = Math.round(price * (randInt(rng, 35, 75) / 100));
  const contribution = price - varCost;

  return buildQuestion({
    skillId,
    difficulty,
    context: `A product sells for $${price} with a variable cost of $${varCost} per unit.`,
    prompt: "What is the contribution per unit?",
    correctValue: contribution,
    tolerance: 0.5,
    unit: "$",
    explanationSteps: [
      { label: "Formula", detail: "Contribution per Unit = Price − Variable Cost" },
      { label: "Step 1", detail: `$${price} − $${varCost} = $${contribution}` },
    ],
    whyItMatters: "Contribution per unit tells you how much each additional sale contributes toward covering fixed costs and profit - the foundation of break-even analysis.",
    commonTrap: "Subtracting TOTAL cost (which includes fixed costs) instead of just the variable cost per unit.",
    mentalShortcut: "Only variable cost matters here - fixed costs are irrelevant to a per-unit calculation.",
    hints: ["Contribution = Price − Variable Cost.", "Ignore fixed costs entirely for this calculation."],
    mistakeType: "formula-selection",
  });
};

export const contributionMarginPctGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-contribution-margin-pct";
  const price = scaleForBeginner(randInt(rng, 20, 300), opts?.beginnerMode);
  const varCost = Math.round(price * (randInt(rng, 30, 70) / 100));
  const contribution = price - varCost;
  const cmPct = (contribution / price) * 100;

  return buildQuestion({
    skillId,
    difficulty,
    context: `Price = $${price}, Variable Cost = $${varCost} per unit.`,
    prompt: "What is the contribution margin percentage?",
    correctValue: Math.round(cmPct * 10) / 10,
    tolerance: 1,
    unit: "%",
    explanationSteps: [
      { label: "Step 1", detail: `Contribution per unit = $${price} − $${varCost} = $${contribution}` },
      { label: "Step 2", detail: `Contribution Margin % = Contribution / Price = $${contribution} / $${price} = ${Math.round(cmPct * 10) / 10}%` },
    ],
    whyItMatters: "Contribution margin % lets you compare profitability of products with very different price points.",
    commonTrap: "Dividing contribution by variable cost instead of by price.",
    mentalShortcut: "Contribution margin % is always contribution over PRICE (like a margin, but on the variable-cost line only).",
    hints: ["Find contribution per unit first.", "Divide by price, not variable cost."],
    mistakeType: "formula-selection",
  });
};

export const breakEvenGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-breakeven-units";
  const fixedCost = scaleForBeginner(randInt(rng, 50, 900) * 1_000, opts?.beginnerMode);
  const price = randInt(rng, 20, 200);
  const varCost = Math.round(price * (randInt(rng, 30, 70) / 100));
  const contribution = price - varCost;
  const breakEvenUnits = Math.round(fixedCost / contribution);

  if (difficulty <= 3) {
    return buildQuestion({
      skillId,
      difficulty,
      context: `Fixed costs are $${fixedCost.toLocaleString()}/year. Price = $${price}, Variable Cost = $${varCost} per unit.`,
      prompt: "How many units must be sold to break even?",
      correctValue: breakEvenUnits,
      tolerance: Math.max(1, breakEvenUnits * 0.02),
      explanationSteps: [
        { label: "Formula", detail: "Break-even Units = Fixed Cost / Contribution per Unit" },
        { label: "Step 1", detail: `Contribution per unit = $${price} − $${varCost} = $${contribution}` },
        { label: "Step 2", detail: `$${fixedCost.toLocaleString()} / $${contribution} = ${breakEvenUnits.toLocaleString()} units` },
      ],
      whyItMatters: "Break-even is the anchor question in nearly every new-product or new-launch case.",
      commonTrap: "Dividing fixed cost by PRICE instead of by CONTRIBUTION per unit.",
      mentalShortcut: "You must cover fixed costs using only the profit-per-unit (contribution), not the full price.",
      hints: ["First find contribution per unit (Price − Variable Cost).", "Break-even units = Fixed Cost / Contribution per unit."],
      mistakeType: "formula-selection",
    });
  }

  const targetProfit = randInt(rng, 20, 200) * 1_000;
  const unitsForTarget = Math.round((fixedCost + targetProfit) / contribution);
  return buildQuestion({
    skillId,
    difficulty,
    context: `Fixed costs = $${fixedCost.toLocaleString()}/year. Price = $${price}, Variable Cost = $${varCost}. The client wants a target PROFIT of $${targetProfit.toLocaleString()}, not just break-even.`,
    prompt: "How many units must be sold to hit the target profit?",
    correctValue: unitsForTarget,
    tolerance: Math.max(1, unitsForTarget * 0.02),
    explanationSteps: [
      { label: "Step 1", detail: `Contribution per unit = $${price} − $${varCost} = $${contribution}` },
      { label: "Step 2", detail: `Treat target profit like an extra fixed cost to cover: ($${fixedCost.toLocaleString()} + $${targetProfit.toLocaleString()}) / $${contribution} = ${unitsForTarget.toLocaleString()} units` },
    ],
    whyItMatters: "Extending break-even to a target-profit question is a very common difficulty-4 twist interviewers add.",
    commonTrap: "Forgetting to add the target profit to fixed costs before dividing.",
    mentalShortcut: "Target-profit units = (Fixed Cost + Target Profit) / Contribution per unit.",
    hints: ["Add the target profit to fixed costs, as if it were an additional cost to cover.", "Then divide by contribution per unit as usual."],
    mistakeType: "formula-selection",
  });
};

export const utilizationGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-utilization";
  const capacity = scaleForBeginner(randInt(rng, 200, 3000), opts?.beginnerMode);
  const utilPct = randChoice(rng, [55, 62, 68, 74, 80, 85, 92]);
  const actual = Math.round((capacity * utilPct) / 100);

  return buildQuestion({
    skillId,
    difficulty,
    context: `A facility has a maximum capacity of ${capacity.toLocaleString()} units/day and actually produces ${actual.toLocaleString()} units/day.`,
    prompt: "What is the utilization rate?",
    correctValue: utilPct,
    tolerance: 1,
    unit: "%",
    explanationSteps: [
      { label: "Formula", detail: "Utilization = Actual Output / Capacity" },
      { label: "Step 1", detail: `${actual.toLocaleString()} / ${capacity.toLocaleString()} = ${utilPct}%` },
    ],
    whyItMatters: "Low utilization is one of the first things to check in operations and capacity-expansion cases - it may mean you don't need a new facility at all.",
    commonTrap: "Dividing capacity by actual output (inverting the ratio).",
    mentalShortcut: "Utilization is always actual over the MAXIMUM POSSIBLE - a ratio that should land at or below 100%.",
    hints: ["Utilization = Actual / Capacity.", "The answer should be at or below 100%."],
    mistakeType: "formula-selection",
  });
};

export const paybackGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-payback";
  const investment = scaleForBeginner(randInt(rng, 2, 40) * 1_000_000, opts?.beginnerMode);
  const years = randChoice(rng, [2, 2.5, 3, 3.5, 4, 5]);
  const annualBenefit = Math.round(investment / years);

  return buildQuestion({
    skillId,
    difficulty,
    context: `An investment of ${formatMoney(investment)} generates ${formatMoney(annualBenefit)} in annual benefit.`,
    prompt: "What is the payback period, in years?",
    correctValue: years,
    tolerance: 0.2,
    unit: "years",
    explanationSteps: [
      { label: "Formula", detail: "Payback = Initial Investment / Annual Benefit" },
      { label: "Step 1", detail: `${formatMoney(investment)} / ${formatMoney(annualBenefit)} = ${years} years` },
    ],
    whyItMatters: "Payback period is the fastest sanity check on whether an investment case is even worth pursuing further.",
    commonTrap: "Dividing annual benefit by investment (inverting the ratio) which gives a percentage, not a number of years.",
    mentalShortcut: "Payback answers 'how many years of benefit does it take to earn back what we spent?'",
    hints: ["Payback = Investment / Annual Benefit.", "The units should come out in YEARS."],
    mistakeType: "units",
  });
};

export const retentionGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-retention-churn";
  const churnPct = randChoice(rng, [4, 6, 8, 10, 12, 15, 18, 22]);
  const asksRetention = rng() > 0.5;

  return buildQuestion({
    skillId,
    difficulty,
    prompt: asksRetention
      ? `Monthly churn is ${churnPct}%. What is the retention rate?`
      : `Retention rate is ${100 - churnPct}%. What is the churn rate?`,
    correctValue: asksRetention ? 100 - churnPct : churnPct,
    tolerance: 0.3,
    unit: "%",
    explanationSteps: [
      { label: "Formula", detail: "Retention = 1 − Churn" },
      { label: "Step 1", detail: asksRetention ? `100% − ${churnPct}% = ${100 - churnPct}%` : `100% − ${100 - churnPct}% = ${churnPct}%` },
    ],
    whyItMatters: "Retention and churn are two sides of the same coin - subscription, SaaS, and membership cases live and die by this number.",
    commonTrap: "Forgetting these are complements of each other (they must sum to 100%).",
    mentalShortcut: "Retention + Churn = 100%, always.",
    hints: ["Retention and churn always add up to 100%.", "Subtract the known one from 100%."],
    mistakeType: "formula-selection",
  });
};

export const yieldGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-yield";
  const input = scaleForBeginner(randInt(rng, 500, 20000), opts?.beginnerMode);
  const yieldPct = randChoice(rng, [82, 85, 88, 90, 93, 95, 97]);
  const goodOutput = Math.round((input * yieldPct) / 100);

  return buildQuestion({
    skillId,
    difficulty,
    context: `A production line starts with ${input.toLocaleString()} units of raw input and produces ${goodOutput.toLocaleString()} good (non-defective) units.`,
    prompt: "What is the yield rate?",
    correctValue: yieldPct,
    tolerance: 1,
    unit: "%",
    explanationSteps: [
      { label: "Formula", detail: "Yield = Good Output / Input" },
      { label: "Step 1", detail: `${goodOutput.toLocaleString()} / ${input.toLocaleString()} = ${yieldPct}%` },
    ],
    whyItMatters: "Yield quantifies how much waste/scrap/rework is happening in a process - core to manufacturing and operations cases.",
    commonTrap: "Using total input as the numerator instead of GOOD output only.",
    mentalShortcut: "Yield is always 'the good stuff' over 'everything you started with.'",
    hints: ["Yield = Good Output / Total Input.", "Make sure the numerator excludes defects/scrap."],
    mistakeType: "formula-selection",
  });
};

export const weightedAverageGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-weighted-average";
  const segA = { units: randInt(rng, 200, 800), price: randInt(rng, 20, 60) };
  const segB = { units: randInt(rng, 200, 800), price: randInt(rng, 61, 140) };
  const totalUnits = segA.units + segB.units;
  const weightedPrice = (segA.units * segA.price + segB.units * segB.price) / totalUnits;

  return buildQuestion({
    skillId,
    difficulty,
    exhibit: {
      kind: "table",
      title: "Sales Mix",
      columns: ["Segment", "Units Sold", "Price per Unit"],
      rows: [
        ["Segment A", segA.units.toLocaleString(), `$${segA.price}`],
        ["Segment B", segB.units.toLocaleString(), `$${segB.price}`],
      ],
    },
    prompt: "What is the weighted-average price across both segments?",
    correctValue: Math.round(weightedPrice * 100) / 100,
    tolerance: Math.max(0.3, weightedPrice * 0.02),
    unit: "$",
    explanationSteps: [
      { label: "Step 1", detail: `Total revenue = (${segA.units} × $${segA.price}) + (${segB.units} × $${segB.price}) = $${(segA.units * segA.price + segB.units * segB.price).toLocaleString()}` },
      { label: "Step 2", detail: `Total units = ${segA.units} + ${segB.units} = ${totalUnits.toLocaleString()}` },
      { label: "Step 3", detail: `Weighted average = Total revenue / Total units = $${Math.round(weightedPrice * 100) / 100}` },
    ],
    whyItMatters: "A simple average of the two prices would be WRONG whenever segment sizes differ - this is one of the most-tested traps in case math.",
    commonTrap: `Simply averaging $${segA.price} and $${segB.price} to get $${((segA.price + segB.price) / 2).toFixed(0)} - this ignores that the segments have different volumes.`,
    mentalShortcut: "Weighted average = Total value / Total quantity - never average the rates directly unless the weights are equal.",
    hints: ["Do NOT simply average the two prices.", "Compute total revenue and total units separately, then divide.", "Weighted average = (Σ weight × value) / Σ weight"],
    mistakeType: "formula-selection",
  });
};

export const revenuePerCustomerGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-revenue-per-customer";
  const revenue = scaleForBeginner(randInt(rng, 5, 400) * 1_000_000, opts?.beginnerMode);
  const customers = scaleForBeginner(randInt(rng, 20, 900) * 1_000, opts?.beginnerMode);
  const perCustomer = revenue / customers;

  return buildQuestion({
    skillId,
    difficulty,
    context: `${c(rng)} has ${formatMoney(revenue)} in revenue and ${customers.toLocaleString()} customers.`,
    prompt: "What is average revenue per customer?",
    correctValue: Math.round(perCustomer * 100) / 100,
    tolerance: Math.max(0.5, perCustomer * 0.02),
    unit: "$",
    explanationSteps: [{ label: "Step 1", detail: `${formatMoney(revenue)} / ${customers.toLocaleString()} customers = $${Math.round(perCustomer * 100) / 100}` }],
    whyItMatters: "Per-customer metrics normalize for company size and are a fast way to sanity-check whether a number is plausible.",
    commonTrap: "Forgetting to convert revenue out of millions before dividing by a raw customer count.",
    mentalShortcut: "Always double check the order of magnitude - revenue per customer for most businesses should look like a plausible transaction size.",
    hints: ["Divide total revenue by total customers.", "Watch your units (millions vs. raw dollars)."],
    mistakeType: "units",
  });
};

export const costPerCustomerGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-cost-per-customer";
  const cost = scaleForBeginner(randInt(rng, 5, 300) * 1_000_000, opts?.beginnerMode);
  const customers = scaleForBeginner(randInt(rng, 20, 900) * 1_000, opts?.beginnerMode);
  const perCustomer = cost / customers;

  return buildQuestion({
    skillId,
    difficulty,
    context: `${c(rng)} spends ${formatMoney(cost)} annually to serve ${customers.toLocaleString()} customers.`,
    prompt: "What is the cost to serve per customer?",
    correctValue: Math.round(perCustomer * 100) / 100,
    tolerance: Math.max(0.5, perCustomer * 0.02),
    unit: "$",
    explanationSteps: [{ label: "Step 1", detail: `${formatMoney(cost)} / ${customers.toLocaleString()} = $${Math.round(perCustomer * 100) / 100} per customer` }],
    whyItMatters: "Comparing cost-per-customer against revenue-per-customer is exactly how you'd spot an unprofitable segment.",
    commonTrap: "Confusing total cost with variable cost when only variable cost should scale per customer.",
    mentalShortcut: "Cost per customer and revenue per customer together let you estimate profit per customer directly.",
    hints: ["Divide total cost by total customers.", "Compare mentally to revenue per customer to see if it's a profitable relationship."],
    mistakeType: "units",
  });
};

export const revenuePerStoreGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-revenue-per-store";
  const stores = randInt(rng, 8, 400);
  const revenue = stores * randInt(rng, 800_000, 4_000_000);

  return buildQuestion({
    skillId,
    difficulty,
    context: `${c(rng)} operates ${stores} stores with total revenue of ${formatMoney(revenue)}.`,
    prompt: "What is average revenue per store?",
    correctValue: Math.round(revenue / stores),
    tolerance: Math.max(1000, (revenue / stores) * 0.02),
    unit: "$",
    explanationSteps: [{ label: "Step 1", detail: `${formatMoney(revenue)} / ${stores} stores = ${formatMoney(Math.round(revenue / stores))} per store` }],
    whyItMatters: "Per-store (or per-location) revenue is the standard way retail and restaurant cases normalize performance across a footprint.",
    commonTrap: "Using total company revenue when the question is about a specific region or subset of stores.",
    mentalShortcut: "Round the store count to a clean number before dividing.",
    hints: ["Divide total revenue by number of stores.", `${formatMoney(revenue)} / ${stores}`],
    mistakeType: "arithmetic",
  });
};

export const profitPerLocationGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-profit-per-location";
  const locations = randInt(rng, 5, 80);
  const revenuePerLoc = randInt(rng, 400, 3000) * 1000;
  const marginPct = randChoice(rng, [5, 8, 12, 15, 18]);
  const profitPerLoc = Math.round((revenuePerLoc * marginPct) / 100);

  return buildQuestion({
    skillId,
    difficulty,
    context: `Each of ${c(rng)}'s ${locations} locations averages ${formatMoney(revenuePerLoc)} in revenue at a ${marginPct}% margin.`,
    prompt: "What is total company-wide profit?",
    correctValue: profitPerLoc * locations,
    tolerance: Math.max(1000, profitPerLoc * locations * 0.02),
    unit: "$",
    explanationSteps: [
      { label: "Step 1", detail: `Profit per location = ${formatMoney(revenuePerLoc)} × ${marginPct}% = ${formatMoney(profitPerLoc)}` },
      { label: "Step 2", detail: `Total profit = ${formatMoney(profitPerLoc)} × ${locations} locations = ${formatMoney(profitPerLoc * locations)}` },
    ],
    whyItMatters: "Multi-location businesses require you to move fluidly between per-unit (per-store) and company-wide totals.",
    commonTrap: "Applying the margin to total revenue-times-locations correctly, but forgetting to multiply back up by location count at the end.",
    mentalShortcut: "Solve per-location first (simpler numbers), then scale up by the count.",
    hints: ["Find profit for ONE location first.", "Then multiply by the number of locations."],
    mistakeType: "arithmetic",
  });
};

export const priceVolumeMixGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "cm-price-volume-mix";
  const oldPrice = randInt(rng, 20, 80);
  const oldVolume = scaleForBeginner(randInt(rng, 10, 90) * 1000, opts?.beginnerMode);
  const priceChangePct = randChoice(rng, [-10, -5, 5, 10, 15]);
  const newPrice = Math.round(oldPrice * (1 + priceChangePct / 100));
  const volumeChangePct = randChoice(rng, [-15, -8, -3, 4, 10]);
  const newVolume = Math.round(oldVolume * (1 + volumeChangePct / 100));
  const oldRevenue = oldPrice * oldVolume;
  const newRevenue = newPrice * newVolume;

  return buildQuestion({
    skillId,
    difficulty,
    context: `Last year: Price $${oldPrice}, Volume ${oldVolume.toLocaleString()} units. This year: Price changed ${priceChangePct > 0 ? "+" : ""}${priceChangePct}%, Volume changed ${volumeChangePct > 0 ? "+" : ""}${volumeChangePct}%.`,
    prompt: "What was the dollar change in total revenue year over year?",
    correctValue: newRevenue - oldRevenue,
    tolerance: Math.max(500, Math.abs(newRevenue - oldRevenue) * 0.03),
    unit: "$",
    explanationSteps: [
      { label: "Step 1", detail: `New price = $${oldPrice} × ${(1 + priceChangePct / 100).toFixed(2)} = $${newPrice}` },
      { label: "Step 2", detail: `New volume = ${oldVolume.toLocaleString()} × ${(1 + volumeChangePct / 100).toFixed(2)} = ${newVolume.toLocaleString()}` },
      { label: "Step 3", detail: `Old revenue = $${oldPrice} × ${oldVolume.toLocaleString()} = ${formatMoney(oldRevenue)}` },
      { label: "Step 4", detail: `New revenue = $${newPrice} × ${newVolume.toLocaleString()} = ${formatMoney(newRevenue)}` },
      { label: "Step 5", detail: `Change = ${formatMoney(newRevenue)} − ${formatMoney(oldRevenue)} = ${formatMoney(newRevenue - oldRevenue)}` },
    ],
    whyItMatters: "Price and volume almost always move in opposite directions (elasticity) - isolating each effect is core to diagnosing a revenue problem.",
    commonTrap: "Applying the two percent changes to revenue directly instead of recomputing price and volume separately first, then multiplying.",
    mentalShortcut: "Never combine two percent changes by adding them - always apply each to its own base, then multiply the results.",
    hints: ["Compute the new price and new volume separately.", "Multiply the NEW price by the NEW volume for new revenue.", "Compare to old revenue (old price × old volume)."],
    mistakeType: "formula-selection",
  });
};
