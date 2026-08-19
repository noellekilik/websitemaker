import { DifficultyLevel, QuestionGenerator } from "../types";
import { buildQuestion, choice, CLIENT_NAMES, genId, randInt } from "./helpers";

// ---------------------------------------------------------------------------
// percent-of-number
// ---------------------------------------------------------------------------
export const percentOfNumberGenerator: QuestionGenerator = {
  id: "gen-percent-of-number",
  skillId: "percent-of-a-number",
  levels: [1, 2, 3],
  generate(level: DifficultyLevel) {
    const pct = choice([10, 20, 25, 40, 50, 5, 15, 12.5, 30, 75]);
    const base = level === 1 ? randInt(20, 100) * 10 : randInt(4, 90) * 10;
    const answer = Math.round(((pct / 100) * base + Number.EPSILON) * 100) / 100;

    if (level === 1) {
      return buildQuestion({
        id: genId("poN"),
        skillId: "percent-of-a-number",
        level,
        prompt: `What is ${pct}% of ${base}?`,
        answer,
        unit: "",
        hints: [
          "Convert the percent to a decimal first (divide by 100).",
          `${pct}% = ${pct / 100} as a decimal.`,
          `${pct / 100} × ${base} = ?`,
        ],
        explanationSteps: [
          `Convert ${pct}% to a decimal: ${pct}/100 = ${pct / 100}`,
          `Multiply: ${pct / 100} × ${base} = ${answer}`,
        ],
        mentalShortcut:
          pct === 10
            ? "10% shortcut: just move the decimal point one place left."
            : pct === 50
            ? "50% shortcut: just divide by 2."
            : pct === 25
            ? "25% shortcut: divide by 4 (or halve, then halve again)."
            : undefined,
        commonTrap: "Forgetting to convert the percent to a decimal before multiplying.",
      });
    }

    const client = choice(CLIENT_NAMES);
    const dollarBase = base * 1_000_000;
    const dollarAnswer = Math.round((pct / 100) * dollarBase);
    return buildQuestion({
      id: genId("poN"),
      skillId: "percent-of-a-number",
      level,
      prompt: `${client} generated $${(dollarBase / 1_000_000).toLocaleString()}M in revenue last year. If ${pct}% of that came from repeat customers, how much revenue (in $M) came from repeat customers?`,
      answer: Math.round((dollarAnswer / 1_000_000) * 100) / 100,
      unit: "$M",
      hints: [
        "You need a percent of a dollar figure — same math as percent of a number.",
        `${pct}% = ${pct / 100}`,
        `${pct / 100} × $${(dollarBase / 1_000_000).toLocaleString()}M`,
      ],
      explanationSteps: [
        `${pct}% as a decimal is ${pct / 100}`,
        `${pct / 100} × $${(dollarBase / 1_000_000).toLocaleString()}M = $${(dollarAnswer / 1_000_000).toLocaleString()}M`,
      ],
      commonTrap: "Mixing up units — keep everything in $M throughout instead of converting to raw dollars.",
    });
  },
};

// ---------------------------------------------------------------------------
// percent-increase / percent-decrease (growth-rate style, no dollar framing)
// ---------------------------------------------------------------------------
function pctChangeQuestion(level: DifficultyLevel, direction: "increase" | "decrease") {
  const old = randInt(40, 400) * (level >= 3 ? 10 : 1);
  const pct = choice([5, 10, 15, 20, 25, 30, 33, 50]);
  const changeFactor = direction === "increase" ? 1 + pct / 100 : 1 - pct / 100;
  const next = Math.round(old * changeFactor);
  // keep it a clean-ish number
  const change = next - old;
  const impliedPct = Math.round((change / old) * 1000) / 10;

  if (level <= 2) {
    return buildQuestion({
      id: genId("pctchg"),
      skillId: direction === "increase" ? "percent-increase" : "percent-decrease",
      level,
      prompt: `A value goes from ${old} to ${next}. What is the percent ${direction}?`,
      answer: impliedPct,
      unit: "%",
      hints: [
        "Percent change compares the CHANGE to the ORIGINAL value, not the new value.",
        `Change = ${next} - ${old} = ${change}`,
        `${change} / ${old} = ?  Then convert to a percent.`,
      ],
      explanationSteps: [
        `Step 1: Change = ${next} - ${old} = ${change}`,
        `Step 2: Divide by the ORIGINAL value: ${change} / ${old} = ${(change / old).toFixed(4)}`,
        `Step 3: Convert to a percent: ${impliedPct}%`,
      ],
      commonTrap: "Dividing by the NEW value instead of the original value.",
      mentalShortcut: "Round both numbers to the nearest clean multiple before dividing to estimate fast.",
    });
  }

  const client = choice(CLIENT_NAMES);
  const metric = choice(["quarterly revenue", "unit volume", "active customers", "average order value", "store count"]);
  return buildQuestion({
    id: genId("pctchg"),
    skillId: direction === "increase" ? "percent-increase" : "percent-decrease",
    level,
    prompt: `${client}'s ${metric} went from ${old} to ${next} year over year. What was the percent ${direction}?`,
    answer: impliedPct,
    unit: "%",
    context: level >= 4 ? "Use this in your head before reaching for a calculator — interviewers notice." : undefined,
    hints: [
      "Percent change = (New - Old) / Old.",
      `Change = ${next} - ${old} = ${change}`,
      `${change} / ${old} → convert to %`,
    ],
    explanationSteps: [
      `Change = ${next} - ${old} = ${change}`,
      `${change} / ${old} = ${(change / old).toFixed(4)}`,
      `As a percent: ${impliedPct}%`,
    ],
    commonTrap: "Dividing by the new value, or forgetting the sign on a decrease.",
    mistakeType: "Arithmetic",
  });
}

export const percentIncreaseGenerator: QuestionGenerator = {
  id: "gen-percent-increase",
  skillId: "percent-increase",
  levels: [1, 2, 3, 4],
  generate: (level) => pctChangeQuestion(level, "increase"),
};

export const percentDecreaseGenerator: QuestionGenerator = {
  id: "gen-percent-decrease",
  skillId: "percent-decrease",
  levels: [1, 2, 3, 4],
  generate: (level) => pctChangeQuestion(level, "decrease"),
};

// ---------------------------------------------------------------------------
// percentage-points vs percent change
// ---------------------------------------------------------------------------
export const pointsVsPercentGenerator: QuestionGenerator = {
  id: "gen-points-vs-percent",
  skillId: "percentage-points-vs-percent",
  levels: [2, 3, 4],
  generate(level) {
    const oldMargin = randInt(10, 30);
    const ptChange = choice([2, 3, 4, 5, 6, 8]);
    const newMargin = oldMargin + ptChange;
    const pctChangeInMargin = Math.round((ptChange / oldMargin) * 1000) / 10;

    const askPoints = level < 4 || Math.random() < 0.5;
    const client = choice(CLIENT_NAMES);

    return buildQuestion({
      id: genId("ppvp"),
      skillId: "percentage-points-vs-percent",
      level,
      prompt: `${client}'s operating margin rose from ${oldMargin}% to ${newMargin}%. ${
        askPoints
          ? "How many PERCENTAGE POINTS did margin increase?"
          : "By what PERCENT did the margin itself increase (not points)?"
      }`,
      answer: askPoints ? ptChange : pctChangeInMargin,
      unit: askPoints ? "pp" : "%",
      hints: [
        "Percentage points = simple subtraction of the two percentages.",
        "Percent change treats the ORIGINAL percentage itself as the base value.",
        askPoints ? `${newMargin} - ${oldMargin} = ?` : `(${newMargin} - ${oldMargin}) / ${oldMargin} = ?`,
      ],
      explanationSteps: askPoints
        ? [
            `Percentage points is just subtraction: ${newMargin}% - ${oldMargin}% = ${ptChange} percentage points.`,
            "Note this is NOT the same as percent change — don't divide here.",
          ]
        : [
            `Treat ${oldMargin}% as the base value and ${newMargin}% as the new value.`,
            `Change = ${newMargin} - ${oldMargin} = ${ptChange} (points)`,
            `Percent change = ${ptChange} / ${oldMargin} = ${pctChangeInMargin}%`,
          ],
      commonTrap:
        "Confusing 'percentage points' (simple subtraction) with 'percent change' (division by the original). A margin moving from 10% to 15% is +5 points but +50%.",
      mistakeType: "Interpretation",
    });
  },
};

export const percentageGenerators = [
  percentOfNumberGenerator,
  percentIncreaseGenerator,
  percentDecreaseGenerator,
  pointsVsPercentGenerator,
];
