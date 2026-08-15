import type { DifficultyLevel, Question, QuestionGenerator } from "@/lib/types";
import { makeRng, randInt, randChoice } from "@/lib/random";
import { buildQuestion, scaleForBeginner } from "./helpers";
import { formatMoney } from "@/lib/format";

const COMPANIES = ["Northgate Retail", "Alden Foods", "Brightline Air", "Vector Health", "Cascade Bank", "Marlow Media", "Optimo Logistics", "Pierce & Co."];
const ITEMS = ["gadgets", "subscriptions", "units", "policies", "rooms", "seats", "orders"];

export const percentOfNumber: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-percent-of-number";

  if (difficulty <= 2) {
    const base = scaleForBeginner(randInt(rng, 4, 40) * 10, opts?.beginnerMode);
    const pct = randChoice(rng, [5, 10, 15, 20, 25, 30, 40, 50, 75]);
    const answer = (base * pct) / 100;
    return buildQuestion({
      skillId,
      difficulty,
      prompt: `What is ${pct}% of ${base}?`,
      correctValue: answer,
      tolerance: 0.5,
      explanationSteps: [
        { label: "Step 1", detail: `Convert the percent to a decimal: ${pct}% = ${pct / 100}` },
        { label: "Step 2", detail: `Multiply: ${base} × ${pct / 100} = ${answer}` },
      ],
      whyItMatters: "You'll do this dozens of times per case - on revenue, costs, shares, and growth.",
      commonTrap: "Forgetting to move the decimal two places when converting the percent.",
      mentalShortcut: "10% is just moving the decimal one place left. Find 10%, then scale up or down from there.",
      hints: [
        "Convert the percent into a decimal first.",
        `${pct}% = ${pct}/100`,
        `Multiply ${base} by ${pct / 100}.`,
      ],
      mistakeType: "arithmetic",
    });
  }

  if (difficulty === 3) {
    const company = randChoice(rng, COMPANIES);
    const base = randInt(rng, 20, 90) * 1_000_000;
    const pct = randChoice(rng, [8, 12, 18, 22, 35, 45]);
    const answer = Math.round((base * pct) / 100);
    return buildQuestion({
      skillId,
      difficulty,
      context: `${company} reports total revenue of ${formatMoney(base)}.`,
      prompt: `${pct}% of revenue comes from repeat customers. What is repeat-customer revenue, in dollars?`,
      correctValue: answer,
      tolerance: base * 0.01,
      unit: "$",
      explanationSteps: [
        { label: "Step 1", detail: `${pct}% = ${pct / 100}` },
        { label: "Step 2", detail: `${formatMoney(base)} × ${pct / 100} = ${formatMoney(answer)}` },
      ],
      whyItMatters: "Splitting a total into a percent-based slice is the core move behind segment sizing.",
      commonTrap: "Rounding the base number before multiplying, which compounds error on large figures.",
      mentalShortcut: "Break the percent into 10% chunks: 10% of $80M is $8M, so 40% is $32M.",
      hints: ["Convert the percent to a decimal.", "Multiply revenue by that decimal.", `${pct}% of ${formatMoney(base)}`],
      mistakeType: "arithmetic",
    });
  }

  // difficulty 4-5: multi-step / interview framing
  const company = randChoice(rng, COMPANIES);
  const totalCustomers = randInt(rng, 8, 40) * 10000;
  const pctActive = randChoice(rng, [55, 62, 68, 74, 80]);
  const pctOfActiveBuying = randChoice(rng, [15, 20, 25, 30]);
  const active = Math.round((totalCustomers * pctActive) / 100);
  const buyers = Math.round((active * pctOfActiveBuying) / 100);

  return buildQuestion({
    skillId,
    difficulty,
    context: `${company} has ${totalCustomers.toLocaleString()} total registered customers. ${pctActive}% are "active" (purchased in the last 12 months). Of active customers, ${pctOfActiveBuying}% bought the new premium product this quarter.`,
    prompt: "How many customers bought the premium product this quarter?",
    correctValue: buyers,
    tolerance: Math.max(5, active * 0.01),
    explanationSteps: [
      { label: "Step 1", detail: `Active customers = ${totalCustomers.toLocaleString()} × ${pctActive}% = ${active.toLocaleString()}` },
      { label: "Step 2", detail: `Premium buyers = ${active.toLocaleString()} × ${pctOfActiveBuying}% = ${buyers.toLocaleString()}` },
      {
        label: "So what?",
        detail:
          difficulty === 5
            ? "In an interview, you'd flag that premium buyers are a small slice of a small slice - two multiplicative filters compound quickly, which matters for sizing any funnel."
            : "Chaining two percent-of calculations is common whenever a case gives you nested segments.",
      },
    ],
    whyItMatters: "Real cases chain multiple percentages together (active rate × conversion rate, etc).",
    commonTrap: "Applying both percentages to the original total instead of applying the second percentage to the *filtered* result.",
    mentalShortcut: "Work top to bottom: filter once, then filter the result again - never both from the original number.",
    hints: [
      "Find active customers first.",
      "Then apply the second percentage to that (smaller) number, not the original total.",
      `${totalCustomers.toLocaleString()} × ${pctActive}% × ${pctOfActiveBuying}%`,
    ],
    mistakeType: "formula-selection",
  });
};

export const percentIncrease: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-percent-increase";

  const buildBasic = (old: number, next: number, context?: string, item = "revenue"): Question => {
    const change = next - old;
    const pct = (change / old) * 100;
    return buildQuestion({
      skillId,
      difficulty,
      context,
      prompt: `${item[0].toUpperCase()}${item.slice(1)} grew from ${old.toLocaleString()} to ${next.toLocaleString()}. What was the percent increase?`,
      correctValue: Math.round(pct * 10) / 10,
      tolerance: 0.5,
      unit: "%",
      explanationSteps: [
        { label: "Step 1", detail: `Change = New − Old = ${next.toLocaleString()} − ${old.toLocaleString()} = ${change.toLocaleString()}` },
        { label: "Step 2", detail: `Divide by the ORIGINAL value: ${change.toLocaleString()} / ${old.toLocaleString()} = ${(pct / 100).toFixed(3)}` },
        { label: "Step 3", detail: `Convert to a percent: ${Math.round(pct * 10) / 10}%` },
      ],
      whyItMatters: "Growth rate is one of the most-used numbers in any case - almost every exhibit shows a change over time.",
      commonTrap: "Dividing by the NEW value instead of the ORIGINAL value.",
      mentalShortcut: "Round the change and the base to easy numbers first, then divide - exact precision rarely matters in a live case.",
      hints: [
        "Find the dollar (or unit) change first.",
        "Percent CHANGE always divides by the ORIGINAL value, not the new one.",
        `(${next.toLocaleString()} − ${old.toLocaleString()}) / ${old.toLocaleString()}`,
      ],
      mistakeType: "formula-selection",
    });
  };

  if (difficulty <= 2) {
    const old = scaleForBeginner(randInt(rng, 4, 20) * 10, opts?.beginnerMode);
    const pct = randChoice(rng, [10, 20, 25, 50]);
    const next = old + (old * pct) / 100;
    return buildBasic(old, next, undefined, "the metric");
  }
  if (difficulty === 3) {
    const old = randInt(rng, 20, 90) * 1_000_000;
    const next = old + randInt(rng, 2, 30) * 1_000_000;
    return buildBasic(old, next, `${randChoice(rng, COMPANIES)}'s annual revenue:`, "revenue");
  }

  // 4-5: multi-period or with a twist (percentage points vs percent, or reverse-solve)
  if (difficulty === 4) {
    const old = randInt(rng, 30, 80) * 1_000_000;
    const y1 = old + randInt(rng, 2, 10) * 1_000_000;
    const y2 = y1 + randInt(rng, 2, 12) * 1_000_000;
    const totalPct = ((y2 - old) / old) * 100;
    return buildQuestion({
      skillId,
      difficulty,
      context: `${randChoice(rng, COMPANIES)} revenue: Year 0 = ${formatMoney(old)}, Year 1 = ${formatMoney(y1)}, Year 2 = ${formatMoney(y2)}.`,
      prompt: "What was the TOTAL percent increase from Year 0 to Year 2?",
      correctValue: Math.round(totalPct * 10) / 10,
      tolerance: 1,
      unit: "%",
      explanationSteps: [
        { label: "Step 1", detail: "Ignore the middle year - total change only compares the first and last values." },
        { label: "Step 2", detail: `Change = ${formatMoney(y2)} − ${formatMoney(old)} = ${formatMoney(y2 - old)}` },
        { label: "Step 3", detail: `${formatMoney(y2 - old)} / ${formatMoney(old)} = ${(totalPct / 100).toFixed(3)} → ${Math.round(totalPct * 10) / 10}%` },
      ],
      whyItMatters: "Interviewers often give 3 years of data and ask for the total or average change - candidates frequently over-complicate this.",
      commonTrap: "Adding the two individual annual percent changes together - percent changes don't add across periods (they compound).",
      mentalShortcut: "For total change over multiple periods, only the first and last values matter.",
      hints: ["You don't need the middle year at all for TOTAL change.", "Total change = (Last − First) / First.", `(${formatMoney(y2)} − ${formatMoney(old)}) / ${formatMoney(old)}`],
      mistakeType: "formula-selection",
    });
  }

  // difficulty 5: reverse-solve, interview style
  const pct = randChoice(rng, [10, 15, 20, 25, 30]);
  const next = randInt(rng, 40, 130) * 1_000_000;
  const old = Math.round(next / (1 + pct / 100));
  return buildQuestion({
    skillId,
    difficulty,
    context: `The CEO of ${randChoice(rng, COMPANIES)} tells the board: "Revenue grew ${pct}% this year to reach ${formatMoney(next)}."`,
    prompt: "What was revenue last year? (round to the nearest million)",
    correctValue: Math.round(old / 1_000_000) * 1_000_000,
    tolerance: 1_500_000,
    unit: "$",
    explanationSteps: [
      { label: "Step 1", detail: `This year = Last year × (1 + growth) → ${formatMoney(next)} = Old × ${1 + pct / 100}` },
      { label: "Step 2", detail: `Old = ${formatMoney(next)} / ${1 + pct / 100} ≈ ${formatMoney(old)}` },
    ],
    whyItMatters: "Interviewers love giving you the END state and the growth rate, then asking you to back into the starting point.",
    commonTrap: `Subtracting ${pct}% from ${formatMoney(next)} instead of dividing by (1 + growth). That only works going forward, not backward.`,
    mentalShortcut: "Reframe as: New = Old × (1 + g). Whatever direction you're solving, isolate Old algebraically first.",
    hints: [
      "This year's value equals last year's value times (1 + growth rate).",
      "Set up the equation, then solve for the unknown by dividing, not subtracting.",
      `${formatMoney(next)} / ${(1 + pct / 100).toFixed(2)}`,
    ],
    mistakeType: "formula-selection",
  });
};

export const percentDecrease: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-percent-decrease";
  const old = difficulty <= 2 ? scaleForBeginner(randInt(rng, 5, 20) * 10, opts?.beginnerMode) : randInt(rng, 20, 90) * 1_000_000;
  const dropPct = randChoice(rng, [5, 10, 15, 20, 30]);
  const next = Math.round(old - (old * dropPct) / 100);
  const pct = ((old - next) / old) * 100;

  const money = difficulty > 2;
  const fmt = (n: number) => (money ? formatMoney(n) : n.toLocaleString());

  return buildQuestion({
    skillId,
    difficulty,
    context: money ? `${randChoice(rng, COMPANIES)}'s operating profit:` : undefined,
    prompt: `A value fell from ${fmt(old)} to ${fmt(next)}. What was the percent decrease?`,
    correctValue: Math.round(pct * 10) / 10,
    tolerance: 0.5,
    unit: "%",
    explanationSteps: [
      { label: "Step 1", detail: `Change = Old − New = ${fmt(old)} − ${fmt(next)} = ${fmt(old - next)}` },
      { label: "Step 2", detail: `Divide by the ORIGINAL value: ${fmt(old - next)} / ${fmt(old)} = ${(pct / 100).toFixed(3)} → ${Math.round(pct * 10) / 10}%` },
    ],
    whyItMatters: "Declines (margin compression, share loss, volume drops) are the setup for most profitability cases.",
    commonTrap: "Dividing the drop by the NEW (smaller) value, which overstates the percent decrease.",
    mentalShortcut: "Same rule as increases: always divide by the starting value.",
    hints: ["Find the size of the drop first.", "Divide by the ORIGINAL (larger, starting) value.", `(${fmt(old)} − ${fmt(next)}) / ${fmt(old)}`],
    mistakeType: "formula-selection",
  });
};

export const percentPointsVsChange: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-percent-points-vs-change";
  const oldPct = randInt(rng, 10, 40);
  const newPct = oldPct + randInt(rng, 2, 15);
  const ppChange = newPct - oldPct;
  const pctChange = (ppChange / oldPct) * 100;

  if (difficulty <= 3) {
    return buildQuestion({
      skillId,
      difficulty,
      context: `${randChoice(rng, COMPANIES)}'s market share moved from ${oldPct}% to ${newPct}%.`,
      prompt: "How many PERCENTAGE POINTS did share increase by?",
      correctValue: ppChange,
      tolerance: 0.1,
      unit: "pp",
      explanationSteps: [
        { label: "Step 1", detail: `Percentage points = New % − Old % = ${newPct} − ${oldPct} = ${ppChange}` },
        { label: "Note", detail: "Percentage POINTS is simple subtraction of the two percentages - it is NOT a percent change." },
      ],
      whyItMatters: "Interviewers use this distinction specifically to test precision - mixing them up signals sloppy communication.",
      commonTrap: "Calculating percent CHANGE (dividing by the old value) when the question asks for percentage POINTS (simple subtraction).",
      mentalShortcut: "\"Points\" = subtract the two percentages. \"Percent change\" = subtract, THEN divide by the original.",
      hints: ["Percentage points is the simpler of the two calculations.", "Just subtract the two percent figures directly.", `${newPct}% − ${oldPct}%`],
      mistakeType: "units",
    });
  }

  return buildQuestion({
    skillId,
    difficulty,
    context: `${randChoice(rng, COMPANIES)}'s market share moved from ${oldPct}% to ${newPct}%.`,
    prompt: "What was the PERCENT CHANGE in market share (not percentage points)?",
    correctValue: Math.round(pctChange * 10) / 10,
    tolerance: 1,
    unit: "%",
    explanationSteps: [
      { label: "Step 1", detail: `Percentage-point change = ${newPct} − ${oldPct} = ${ppChange} points` },
      { label: "Step 2", detail: `Percent CHANGE treats share itself as the base: ${ppChange} / ${oldPct} = ${(pctChange / 100).toFixed(3)} → ${Math.round(pctChange * 10) / 10}%` },
      {
        label: "Why this trips people up",
        detail: `Share only rose ${ppChange} percentage points, but that represents a much larger ${Math.round(pctChange)}% relative increase versus where it started.`,
      },
    ],
    whyItMatters: "This exact distinction is one of the most common 'gotcha' moments in real case interviews - and in this platform's Common Trap call-outs.",
    commonTrap: "Reporting the percentage-point difference when asked for percent change (or vice versa) - always re-read which one is being asked.",
    mentalShortcut: "Percent change of a percentage = (point change) / (starting percentage).",
    hints: [
      "First find the point change (simple subtraction).",
      "Then divide that point change by the STARTING percentage.",
      `${ppChange} / ${oldPct}`,
    ],
    mistakeType: "units",
  });
};

export const fractionToPercent: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-fraction-to-percent";
  const pairs: [number, number][] = [
    [1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8], [7, 8], [1, 10], [1, 6], [5, 6],
  ];
  const [num, den] = difficulty <= 2 ? randChoice(rng, pairs.slice(0, 9)) : randChoice(rng, pairs);
  const pct = (num / den) * 100;

  return buildQuestion({
    skillId,
    difficulty,
    prompt: `Convert ${num}/${den} to a percent (round to the nearest whole percent if needed).`,
    correctValue: Math.round(pct * 10) / 10,
    tolerance: 0.6,
    unit: "%",
    explanationSteps: [
      { label: "Step 1", detail: `Divide: ${num} ÷ ${den} = ${(num / den).toFixed(4)}` },
      { label: "Step 2", detail: `Multiply by 100: ${Math.round(pct * 10) / 10}%` },
    ],
    whyItMatters: "Case math is full of thirds, quarters, and eighths - memorizing these conversions is the single highest-leverage mental math habit.",
    commonTrap: "Confusing 1/3 (≈33%) with 1/8 (12.5%) under time pressure.",
    mentalShortcut: "Memorize the anchor set: 1/2=50%, 1/3≈33%, 2/3≈67%, 1/4=25%, 3/4=75%, 1/5=20%, 1/8=12.5%, 1/10=10%. Build every other fraction from these.",
    hints: ["Divide the numerator by the denominator.", "Multiply the decimal result by 100.", `${num}/${den} is close to a fraction you may have memorized.`],
    mistakeType: "arithmetic",
  });
};

export const percentToFraction: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-percent-to-fraction";
  const options = difficulty <= 2
    ? [{ pct: 50, num: 1, den: 2 }, { pct: 25, num: 1, den: 4 }, { pct: 75, num: 3, den: 4 }, { pct: 10, num: 1, den: 10 }, { pct: 20, num: 1, den: 5 }]
    : [{ pct: 33, num: 1, den: 3 }, { pct: 67, num: 2, den: 3 }, { pct: 12.5, num: 1, den: 8 }, { pct: 40, num: 2, den: 5 }, { pct: 60, num: 3, den: 5 }, { pct: 87.5, num: 7, den: 8 }];
  const choice = randChoice(rng, options);
  const answer = `${choice.num}/${choice.den}`;
  const distractors = [`${choice.num}/${choice.den + 2}`, `${choice.num + 1}/${choice.den}`, `${choice.den}/${choice.num + choice.den}`];
  const choices = shuffleWithAnswer(rng, answer, distractors);

  return buildQuestion({
    skillId,
    difficulty,
    type: "multiple-choice",
    prompt: `Which fraction is closest to ${choice.pct}%?`,
    choices,
    correctChoiceIndexes: [choices.indexOf(answer)],
    explanationSteps: [
      { label: "Step 1", detail: `${choice.pct}% = ${choice.pct}/100` },
      { label: "Step 2", detail: `Simplify to lowest terms: ${answer}` },
    ],
    whyItMatters: "Working in fractions is often faster than decimals for mental math under time pressure.",
    commonTrap: "Simplifying incorrectly - always check that numerator and denominator share no common factors left.",
    mentalShortcut: `Recognize ${choice.pct}% on sight as one of the anchor fractions.`,
    hints: [`Write ${choice.pct}% as ${choice.pct}/100.`, "Find the greatest common factor of numerator and denominator.", "Simplify."],
    mistakeType: "arithmetic",
  });
};

function shuffleWithAnswer(rng: () => number, answer: string, distractors: string[]): string[] {
  const arr = [answer, ...distractors];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
