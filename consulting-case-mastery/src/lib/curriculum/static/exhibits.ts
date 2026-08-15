import type { Question } from "@/lib/types";
import { mc, ordering } from "./helpers";
import { buildQuestion } from "../generators/helpers";

export const exFourStepMethod: Question[] = [
  ordering("ex-four-step-method", 2, "Put the four-step exhibit interpretation method in order.", [
    "Orient - read the title, axes, units, and source before looking at the data itself",
    "Scan - look for the overall shape: trends, outliers, the biggest bars/lines",
    "Calculate - do the specific math the question requires",
    "Synthesize - translate the number into a business implication ('so what')",
  ], [0, 1, 2, 3], {
    explanation: "Jumping straight to calculation without orienting yourself first is a common way candidates misread units or mislabel a chart.",
    whyItMatters: "This four-step habit prevents the single most common exhibit mistake: misreading the axis or units.",
  }),
  mc("ex-four-step-method", 1, "Before calculating anything from a chart, what should you check FIRST?", [
    "The title, axis labels, and units",
    "Nothing - go straight to the numbers",
    "Only the largest bar",
    "The chart's color scheme",
  ], 0, {
    explanation: "Orienting to title/axes/units first prevents costly misreads (e.g., treating a % axis as raw dollars).",
    commonTrap: "Diving into the numbers before confirming what the axes actually represent.",
  }),
];

export const exTableInterpretation: Question[] = [
  buildQuestion({
    skillId: "ex-table-interpretation",
    difficulty: 3,
    type: "multiple-choice",
    exhibit: {
      kind: "table",
      title: "Regional Revenue ($M)",
      columns: ["Region", "2022", "2023"],
      rows: [
        ["North", "45", "52"],
        ["South", "38", "33"],
        ["East", "60", "64"],
        ["West", "22", "29"],
      ],
    },
    prompt: "Which region had the LARGEST percent decline in revenue?",
    choices: ["South", "North", "East", "West"],
    correctChoiceIndexes: [0],
    explanationSteps: [
      { label: "Step 1", detail: "South: ($33 − $38) / $38 = −13.2% — the only region with a decline." },
      { label: "Step 2", detail: "All other regions grew, so South is the only (and therefore largest) decline." },
    ],
    whyItMatters: "Reading a table for the biggest CHANGE (not just the biggest absolute number) is a common exhibit task.",
    commonTrap: "Picking West because it has the smallest absolute revenue, rather than checking which direction each region actually moved.",
    hints: ["Check the direction of change for each region, not just the size.", "Only one region actually declined."],
    mistakeType: "interpretation",
  }),
  buildQuestion({
    skillId: "ex-table-interpretation",
    difficulty: 4,
    type: "numeric",
    exhibit: {
      kind: "table",
      title: "Product Line Profitability",
      columns: ["Product", "Revenue ($M)", "Margin %"],
      rows: [
        ["Alpha", "120", "18%"],
        ["Beta", "80", "9%"],
        ["Gamma", "45", "22%"],
      ],
    },
    prompt: "What is the company's BLENDED (overall) profit margin across all three products, in percent?",
    correctValue: 16.1,
    tolerance: 0.5,
    unit: "%",
    explanationSteps: [
      { label: "Step 1", detail: "Profit by product: Alpha = $120M×18%=$21.6M, Beta = $80M×9%=$7.2M, Gamma = $45M×22%=$9.9M" },
      { label: "Step 2", detail: "Total profit = $21.6M+$7.2M+$9.9M = $38.7M. Total revenue = $120M+$80M+$45M = $245M" },
      { label: "Step 3", detail: "Blended margin = $38.7M / $245M ≈ 15.8-16.1%" },
    ],
    whyItMatters: "Blended margin from a table requires computing dollar profit per row before combining - never average the percentages directly.",
    commonTrap: "Averaging the three margin percentages (18%, 9%, 22% → ~16.3%) instead of weighting by each product's revenue.",
    hints: ["Convert each row's margin % into dollar profit first.", "Sum profit and sum revenue separately, then divide."],
    mistakeType: "formula-selection",
  }),
];

export const exChartInterpretation: Question[] = [
  buildQuestion({
    skillId: "ex-chart-interpretation",
    difficulty: 3,
    type: "multiple-choice",
    exhibit: {
      kind: "bar-chart",
      title: "Quarterly Revenue by Product Line ($M)",
      categories: ["Q1", "Q2", "Q3", "Q4"],
      series: [
        { name: "Hardware", values: [40, 38, 35, 30] },
        { name: "Software", values: [15, 22, 30, 42] },
      ],
    },
    prompt: "What is the most important trend shown in this chart?",
    choices: [
      "Software revenue is rapidly overtaking Hardware revenue, which is in steady decline",
      "Hardware and Software revenue are both flat",
      "Total revenue is declining every quarter",
      "Software revenue is declining",
    ],
    correctChoiceIndexes: [0],
    explanationSteps: [
      { label: "Scan", detail: "Hardware falls each quarter (40→30) while Software rises sharply (15→42)." },
      { label: "So what", detail: "By Q4, Software has overtaken Hardware - a mix shift with major strategic implications for where the business should invest." },
    ],
    whyItMatters: "The most valuable exhibit insight is often a CROSSOVER or diverging trend, not just 'numbers went up.'",
    commonTrap: "Reporting each series' trend separately without noticing the crossover point where Software overtakes Hardware.",
    hints: ["Look at both series together, not just one at a time.", "Is there a point where the two lines/bars cross?"],
    mistakeType: "interpretation",
  }),
];

export const exTrendIdentification: Question[] = [
  mc("ex-trend-identification", 3, "A line chart shows revenue rising steadily for 3 years, then flattening sharply in year 4. What question should this prompt?", [
    "What changed in year 4 that caused growth to stall?",
    "Nothing - flat is the same as growth",
    "The chart must be drawn incorrectly",
    "Revenue must have declined, since it's not still rising",
  ], 0, {
    explanation: "An inflection point (a change in trend direction or slope) is exactly the kind of signal an interviewer wants you to notice and investigate.",
    whyItMatters: "Spotting WHERE a trend changes, not just that data exists, is what 'scan' is for in exhibit interpretation.",
  }),
];
