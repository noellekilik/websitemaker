import type { QuestionGenerator } from "@/lib/types";
import { makeRng, randInt, randChoice } from "@/lib/random";
import { buildQuestion, scaleForBeginner } from "./helpers";
import { formatMoney } from "@/lib/format";

export const cacGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mktg-cac";
  const spend = scaleForBeginner(randInt(rng, 20, 800) * 1000, opts?.beginnerMode);
  const newCustomers = scaleForBeginner(randInt(rng, 500, 20000), opts?.beginnerMode);
  const cac = spend / newCustomers;

  return buildQuestion({
    skillId,
    difficulty,
    context: `A company spends ${formatMoney(spend)} on marketing in a quarter and acquires ${newCustomers.toLocaleString()} new customers.`,
    prompt: "What is the Customer Acquisition Cost (CAC)?",
    correctValue: Math.round(cac * 100) / 100,
    tolerance: Math.max(0.5, cac * 0.03),
    unit: "$",
    explanationSteps: [
      { label: "Formula", detail: "CAC = Total Acquisition Spend / New Customers Acquired" },
      { label: "Step 1", detail: `${formatMoney(spend)} / ${newCustomers.toLocaleString()} = $${Math.round(cac * 100) / 100}` },
    ],
    whyItMatters: "CAC is the fundamental unit economics metric for evaluating whether marketing spend is efficient.",
    commonTrap: "Including costs unrelated to acquisition (like retention/support costs) in the CAC calculation.",
    mentalShortcut: "CAC is just total spend divided by new customers - keep the numerator limited to ACQUISITION-specific spend.",
    hints: ["CAC = Marketing Spend / New Customers Acquired.", `${formatMoney(spend)} / ${newCustomers.toLocaleString()}`],
    mistakeType: "formula-selection",
  });
};

export const ltvGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mktg-ltv";
  const avgRevenuePerYear = scaleForBeginner(randInt(rng, 20, 400), opts?.beginnerMode);
  const marginPct = randChoice(rng, [30, 40, 50, 60, 70]);
  const avgYearsRetained = randChoice(rng, [1.5, 2, 3, 4, 5]);
  const ltv = avgRevenuePerYear * (marginPct / 100) * avgYearsRetained;

  return buildQuestion({
    skillId,
    difficulty,
    context: `A customer generates $${avgRevenuePerYear}/year in revenue at a ${marginPct}% margin, and stays a customer for ${avgYearsRetained} years on average.`,
    prompt: "What is the customer's Lifetime Value (LTV), using margin-adjusted revenue?",
    correctValue: Math.round(ltv * 100) / 100,
    tolerance: Math.max(1, ltv * 0.03),
    unit: "$",
    explanationSteps: [
      { label: "Formula", detail: "LTV = Annual Margin per Customer × Average Years Retained" },
      { label: "Step 1", detail: `Annual margin = $${avgRevenuePerYear} × ${marginPct}% = $${(avgRevenuePerYear * marginPct) / 100}` },
      { label: "Step 2", detail: `LTV = $${(avgRevenuePerYear * marginPct) / 100} × ${avgYearsRetained} years = $${Math.round(ltv * 100) / 100}` },
    ],
    whyItMatters: "LTV tells you the total profit a customer is worth over their relationship with the company - it's the number CAC must be compared against.",
    commonTrap: "Using raw revenue instead of margin - LTV should reflect PROFIT generated, not top-line revenue.",
    mentalShortcut: "LTV = margin per year × years retained. Retention (via 1/churn) often estimates years retained.",
    hints: ["Convert annual revenue to annual MARGIN first.", "Multiply by the average number of years a customer stays."],
    mistakeType: "formula-selection",
  });
};

export const ltvCacRatioGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mktg-ltv-cac-ratio";
  const cac = randInt(rng, 20, 300);
  const ratio = randChoice(rng, [1.5, 2, 3, 4, 5, 6]);
  const ltv = cac * ratio;

  return buildQuestion({
    skillId,
    difficulty,
    context: `CAC = $${cac}. LTV = $${ltv}.`,
    prompt: "What is the LTV:CAC ratio?",
    correctValue: ratio,
    tolerance: 0.1,
    explanationSteps: [
      { label: "Formula", detail: "LTV:CAC = LTV / CAC" },
      { label: "Step 1", detail: `$${ltv} / $${cac} = ${ratio}` },
      {
        label: "Interpreting the result",
        detail:
          ratio < 3
            ? "A ratio below 3:1 is generally considered weak - the business may be over-spending on acquisition relative to the value each customer generates."
            : "A ratio of 3:1 or higher is generally considered healthy - customers generate multiple times what it costs to acquire them.",
      },
    ],
    whyItMatters: "LTV:CAC is one of the single most important health metrics for any subscription or repeat-purchase business - investors and interviewers both probe it constantly.",
    commonTrap: "Forgetting that a HIGHER ratio is better, or misreading which number goes in the numerator.",
    mentalShortcut: "A commonly cited healthy benchmark is roughly 3:1 or higher - below that suggests inefficient acquisition spend.",
    hints: ["LTV:CAC = LTV / CAC.", "A ratio around 3:1 or better is typically considered healthy."],
    mistakeType: "formula-selection",
  });
};

export const cacPaybackGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "mktg-cac-payback";
  const cac = randInt(rng, 50, 600);
  const monthlyMargin = randInt(rng, 5, 60);
  const months = Math.round((cac / monthlyMargin) * 10) / 10;

  return buildQuestion({
    skillId,
    difficulty,
    context: `CAC = $${cac}. The customer generates $${monthlyMargin}/month in margin.`,
    prompt: "What is the CAC payback period, in months?",
    correctValue: months,
    tolerance: 0.5,
    unit: "months",
    explanationSteps: [
      { label: "Formula", detail: "CAC Payback = CAC / Monthly Margin per Customer" },
      { label: "Step 1", detail: `$${cac} / $${monthlyMargin} = ${months} months` },
    ],
    whyItMatters: "CAC payback tells you how long it takes to recoup acquisition spend - critical for cash-flow-constrained businesses.",
    commonTrap: "Using monthly REVENUE instead of monthly MARGIN in the denominator.",
    mentalShortcut: "This is the marketing-economics version of the general payback formula: Investment / Periodic Benefit.",
    hints: ["CAC Payback = CAC / Monthly Margin per Customer.", "Make sure you're using margin, not revenue, per month."],
    mistakeType: "units",
  });
};
