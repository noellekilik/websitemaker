import type { QuestionGenerator } from "@/lib/types";
import { makeRng, randInt, randChoice } from "@/lib/random";
import { buildQuestion, scaleForBeginner } from "./helpers";

export const decimals: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-decimals";
  const den = randChoice(rng, [4, 5, 8, 10, 20, 25, 40, 50]);
  const num = randInt(rng, 1, den - 1);
  const decimal = Math.round((num / den) * 1000) / 1000;

  return buildQuestion({
    skillId,
    difficulty,
    prompt: `Convert ${num}/${den} to a decimal.`,
    correctValue: decimal,
    tolerance: 0.01,
    explanationSteps: [
      { label: "Step 1", detail: `Divide numerator by denominator: ${num} ÷ ${den} = ${decimal}` },
    ],
    whyItMatters: "Quickly moving between fractions, decimals, and percents is the backbone of fast mental math in a case.",
    commonTrap: "Misplacing the decimal point by one digit - always sanity check the magnitude.",
    mentalShortcut: "Denominators of 4, 5, 8, 10, 20, 25, 40, 50 all convert to clean 2-3 digit decimals - memorize the common ones.",
    hints: ["Perform long division of numerator by denominator.", `${den} goes into ${num * 10} how many times?`],
    mistakeType: "arithmetic",
  });
};

export const ratios: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-ratios";
  const a = randInt(rng, 2, 12);
  const b = randInt(rng, 2, 12);
  const scale = randInt(rng, 2, 8);

  if (difficulty <= 2) {
    return buildQuestion({
      skillId,
      difficulty,
      prompt: `A recipe uses a ${a}:${b} ratio of flour to sugar. If you use ${a * scale} cups of flour, how much sugar (in cups) do you need?`,
      correctValue: b * scale,
      tolerance: 0.1,
      explanationSteps: [
        { label: "Step 1", detail: `The ratio ${a}:${b} means for every ${a} units of the first, there are ${b} of the second.` },
        { label: "Step 2", detail: `Flour was scaled by ${scale}× (${a} → ${a * scale}), so sugar scales the same way: ${b} × ${scale} = ${b * scale}` },
      ],
      whyItMatters: "Ratios show up in mix questions - product mix, channel mix, staffing ratios.",
      commonTrap: "Scaling only one side of the ratio instead of both by the same factor.",
      mentalShortcut: "Find the scale factor on the side you know, then apply that SAME factor to the other side.",
      hints: ["Figure out how much the known side was multiplied by.", `${a} was multiplied by ${scale} to get ${a * scale}.`, "Apply the same multiplier to the other side."],
      mistakeType: "arithmetic",
    });
  }

  const total = a + b;
  const wholeAmount = scaleForBeginner(randInt(rng, 5, 30) * total, opts?.beginnerMode);
  const aShare = Math.round((wholeAmount * a) / total);

  return buildQuestion({
    skillId,
    difficulty,
    context: `A client's customer base splits into segments in a ${a}:${b} ratio (Segment A : Segment B).`,
    prompt: `If there are ${wholeAmount.toLocaleString()} total customers, how many are in Segment A?`,
    correctValue: aShare,
    tolerance: Math.max(1, wholeAmount * 0.01),
    explanationSteps: [
      { label: "Step 1", detail: `Total parts = ${a} + ${b} = ${total}` },
      { label: "Step 2", detail: `Segment A's share of the whole = ${a}/${total}` },
      { label: "Step 3", detail: `${wholeAmount.toLocaleString()} × ${a}/${total} = ${aShare.toLocaleString()}` },
    ],
    whyItMatters: "Splitting a total by a ratio is exactly how you'd size a segment once a case tells you the mix.",
    commonTrap: `Dividing by ${a} or ${b} alone instead of the TOTAL number of parts (${total}).`,
    mentalShortcut: "Convert the ratio into a fraction of the whole first (part / total parts), then multiply.",
    hints: ["Add the ratio parts together to find the total number of parts.", `Segment A is ${a} out of ${total} total parts.`, `${wholeAmount.toLocaleString()} × (${a}/${total})`],
    mistakeType: "formula-selection",
  });
};

export const proportions: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-proportions";
  const rate = randInt(rng, 2, 9);
  const per = randChoice(rng, [10, 25, 50, 100]);
  const scale = randInt(rng, 3, 20);
  const newBase = per * scale;
  const answer = rate * scale;

  return buildQuestion({
    skillId,
    difficulty,
    prompt: `If ${rate} out of every ${per} customers redeem a coupon, how many redemptions would you expect out of ${newBase.toLocaleString()} customers?`,
    correctValue: answer,
    tolerance: Math.max(1, answer * 0.03),
    explanationSteps: [
      { label: "Step 1", detail: `Rate = ${rate}/${per}` },
      { label: "Step 2", detail: `Set up a proportion: ${rate}/${per} = x/${newBase.toLocaleString()}` },
      { label: "Step 3", detail: `${newBase.toLocaleString()} is ${scale}× larger than ${per}, so x = ${rate} × ${scale} = ${answer}` },
    ],
    whyItMatters: "Scaling a known rate to a new population size is the core move in almost every market-sizing chain.",
    commonTrap: "Adding instead of multiplying when scaling the base up.",
    mentalShortcut: "Find how many times bigger the new base is, then multiply the rate by that same factor.",
    hints: ["Find the scale factor between the two bases.", `${newBase.toLocaleString()} / ${per} = ${scale}`, `Multiply the known count (${rate}) by ${scale}.`],
    mistakeType: "arithmetic",
  });
};

export const unitRates: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-unit-rates";
  const units = scaleForBeginner(randInt(rng, 3, 40) * 5, opts?.beginnerMode);
  const total = units * randInt(rng, 4, 60);

  return buildQuestion({
    skillId,
    difficulty,
    prompt: `A factory produces ${total.toLocaleString()} units using ${units.toLocaleString()} labor-hours. What is the unit rate (units per labor-hour)?`,
    correctValue: Math.round((total / units) * 100) / 100,
    tolerance: 0.2,
    explanationSteps: [{ label: "Step 1", detail: `Unit rate = Total ÷ Base = ${total.toLocaleString()} ÷ ${units.toLocaleString()}` }],
    whyItMatters: "Unit rates (per hour, per store, per customer) let you compare things of different sizes fairly.",
    commonTrap: "Dividing in the wrong direction (hours per unit instead of units per hour) - always match the units the question asks for.",
    mentalShortcut: "Whatever comes right after 'per' in the question is the denominator.",
    hints: ["Divide the total by the base quantity.", "Check which quantity the question wants 'per' - that's your denominator."],
    mistakeType: "units",
  });
};

export const mentalMultiplication: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-mental-multiplication";
  let a: number, b: number;
  if (difficulty <= 2) {
    a = randInt(rng, 6, 25);
    b = randInt(rng, 4, 12);
  } else if (difficulty === 3) {
    a = randInt(rng, 12, 45);
    b = randInt(rng, 11, 30);
  } else {
    a = randInt(rng, 25, 90) * (opts?.beginnerMode ? 1 : 10);
    b = randInt(rng, 12, 40);
  }
  return buildQuestion({
    skillId,
    difficulty,
    prompt: `Calculate: ${a} × ${b}`,
    correctValue: a * b,
    tolerance: 0,
    explanationSteps: [
      { label: "Break it apart", detail: `${a} × ${b} = ${a} × (${Math.floor(b / 10) * 10} + ${b % 10})` },
      { label: "Multiply the pieces", detail: `${a} × ${Math.floor(b / 10) * 10} = ${a * Math.floor(b / 10) * 10}, and ${a} × ${b % 10} = ${a * (b % 10)}` },
      { label: "Add", detail: `${a * Math.floor(b / 10) * 10} + ${a * (b % 10)} = ${a * b}` },
    ],
    whyItMatters: "Speed on 2-digit multiplication is what lets you keep talking while you calculate in a live interview.",
    commonTrap: "Losing track of place value when adding the broken-apart pieces back together.",
    mentalShortcut: "Break the second number into tens and ones, multiply each piece, then add.",
    hints: ["Break one number into tens + ones.", "Multiply each piece separately.", "Add the two partial products."],
    mistakeType: "arithmetic",
  });
};

export const mentalDivision: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-mental-division";
  const divisor = difficulty <= 2 ? randInt(rng, 2, 9) : randInt(rng, 4, 25);
  const quotient = difficulty <= 2 ? randInt(rng, 4, 20) : randInt(rng, 12, 90);
  const dividend = divisor * quotient;
  return buildQuestion({
    skillId,
    difficulty,
    prompt: `Calculate: ${dividend} ÷ ${divisor}`,
    correctValue: quotient,
    tolerance: 0,
    explanationSteps: [
      { label: "Step 1", detail: `Find a round number close to ${dividend} that divides evenly by ${divisor}.` },
      { label: "Step 2", detail: `${dividend} ÷ ${divisor} = ${quotient}` },
    ],
    whyItMatters: "Division under time pressure is the most common place candidates freeze - practicing it removes that friction.",
    commonTrap: "Trying to do textbook long division instead of estimating and adjusting.",
    mentalShortcut: `Round ${dividend} to the nearest multiple of ${divisor} you know, then adjust.`,
    hints: [`What times ${divisor} gets close to ${dividend}?`, "Adjust up or down from a round estimate."],
    mistakeType: "arithmetic",
  });
};

export const rounding: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-rounding";
  const raw = randInt(rng, 100, 999) * randChoice(rng, [1, 10, 100, 1000]) + randInt(rng, 1, 99);
  const roundTo = randChoice(rng, difficulty <= 2 ? [10, 100] : [100, 1000, 10000]);
  const rounded = Math.round(raw / roundTo) * roundTo;

  return buildQuestion({
    skillId,
    difficulty,
    prompt: `Round ${raw.toLocaleString()} to the nearest ${roundTo.toLocaleString()}.`,
    correctValue: rounded,
    tolerance: 0,
    explanationSteps: [
      { label: "Step 1", detail: `Look at the digit right below the rounding place.` },
      { label: "Step 2", detail: `${raw.toLocaleString()} rounds to ${rounded.toLocaleString()}` },
    ],
    whyItMatters: "Case math is rarely about exact precision - it's about getting to a directionally right number fast.",
    commonTrap: "Over-rounding early and compounding error across several steps.",
    mentalShortcut: "In a live case, round EACH number only once, right before you need it - not several times in a row.",
    hints: ["Identify the place value you're rounding to.", "Check the next digit down: 5 or higher rounds up."],
    mistakeType: "arithmetic",
  });
};

export const estimation: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-estimation";
  const a = randInt(rng, 180, 490);
  const b = randInt(rng, 18, 49);
  const exact = a * b;
  const aR = Math.round(a / 10) * 10;
  const bR = Math.round(b / 10) * 10;
  const estimate = aR * bR;

  return buildQuestion({
    skillId,
    difficulty,
    prompt: `Without calculating exactly, estimate: ${a} × ${b} (round each number first, then multiply).`,
    correctValue: estimate,
    tolerance: estimate * 0.15,
    explanationSteps: [
      { label: "Step 1", detail: `Round each factor: ${a} → ${aR}, ${b} → ${bR}` },
      { label: "Step 2", detail: `${aR} × ${bR} = ${estimate.toLocaleString()}` },
      { label: "For reference", detail: `The exact answer is ${exact.toLocaleString()} - close enough for a case discussion.` },
    ],
    whyItMatters: "Interviewers care about directional accuracy and speed far more than exact precision.",
    commonTrap: "Spending 30 seconds computing an exact answer when a 5-second estimate would do.",
    mentalShortcut: "Round to 1-2 significant figures, multiply the round numbers, done.",
    hints: ["Round both numbers to the nearest ten.", "Multiply the rounded numbers - that's your estimate."],
    mistakeType: "arithmetic",
  });
};

const NOTATION_UNITS = [
  { label: "thousand", mult: 1_000 },
  { label: "million", mult: 1_000_000 },
  { label: "billion", mult: 1_000_000_000 },
];

export const businessNotation: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-business-notation";
  const unit = randChoice(rng, difficulty <= 2 ? NOTATION_UNITS.slice(0, 2) : NOTATION_UNITS);
  const value = randInt(rng, 2, 950) / (difficulty <= 2 ? 1 : 10);
  const full = value * unit.mult;

  return buildQuestion({
    skillId,
    difficulty,
    prompt: `Write ${value} ${unit.label} as a full number.`,
    correctValue: full,
    tolerance: 0,
    explanationSteps: [{ label: "Step 1", detail: `${value} ${unit.label} = ${value} × ${unit.mult.toLocaleString()} = ${full.toLocaleString()}` }],
    whyItMatters: "Exhibits and case prompts constantly switch between $40M, $40,000,000, and '40 million' - fluent conversion avoids costly slips.",
    commonTrap: "Adding or dropping a zero when converting between millions and billions.",
    mentalShortcut: "Thousand = 3 zeros, Million = 6 zeros, Billion = 9 zeros.",
    hints: ["Thousand has 3 zeros, million has 6, billion has 9.", `Multiply ${value} by ${unit.mult.toLocaleString()}.`],
    mistakeType: "units",
  });
};

export const keyFractions: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mm-key-fractions";
  const table: [string, string][] = [
    ["1/2", "50%"], ["1/3", "33%"], ["2/3", "67%"], ["1/4", "25%"], ["3/4", "75%"],
    ["1/5", "20%"], ["2/5", "40%"], ["3/5", "60%"], ["4/5", "80%"], ["1/8", "12.5%"], ["1/10", "10%"],
  ];
  const [fraction, pct] = randChoice(rng, table);
  const askForPercent = rng() > 0.5;
  const answer = askForPercent ? pct : fraction;
  const wrongPool = table.filter(([f]) => f !== fraction).map(([f, p]) => (askForPercent ? p : f));
  const choices = [answer, ...shuffle(rng, wrongPool).slice(0, 3)];
  const shuffled = shuffle(rng, choices);

  return buildQuestion({
    skillId,
    difficulty,
    type: "multiple-choice",
    prompt: askForPercent ? `${fraction} equals which percent?` : `${pct} equals which fraction (memorized anchor value)?`,
    choices: shuffled,
    correctChoiceIndexes: [shuffled.indexOf(answer)],
    explanationSteps: [{ label: "Memorize this", detail: `${fraction} = ${pct}` }],
    whyItMatters: "This is the single highest-ROI memorization drill for case math speed - you'll use these constantly.",
    commonTrap: "Mixing up 1/3 (33%) and 1/8 (12.5%), or 2/3 (67%) and 3/4 (75%).",
    mentalShortcut: "Drill this table until it's instant recall, not calculation.",
    hints: ["This is a memorized anchor value, not a calculation.", "Think of the fraction wheel: halves, thirds, quarters, fifths, eighths, tenths."],
    mistakeType: "arithmetic",
  });
};

function shuffle<T>(rng: () => number, arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
