import { QuestionGenerator } from "../types";
import { buildQuestion, choice, CLIENT_NAMES, genId, randInt } from "./helpers";

// ---------------------------------------------------------------------------
// Contribution per unit & contribution margin %
// ---------------------------------------------------------------------------
export const contributionGenerator: QuestionGenerator = {
  id: "gen-contribution",
  skillId: "contribution-margin",
  levels: [1, 2, 3, 4],
  generate(level) {
    const price = choice([10, 15, 20, 25, 30, 40, 50, 60]);
    const variableCost = Math.round(price * (randInt(30, 70) / 100));
    const contribution = price - variableCost;
    const contributionPct = Math.round((contribution / price) * 1000) / 10;
    const client = choice(CLIENT_NAMES);
    const askPct = level >= 2 && Math.random() < 0.5;

    return buildQuestion({
      id: genId("contrib"),
      skillId: "contribution-margin",
      level,
      prompt:
        level === 1
          ? `Price is $${price} and variable cost per unit is $${variableCost}. What is the contribution per unit?`
          : askPct
          ? `${client} sells a unit for $${price} with a variable cost of $${variableCost}. What is the contribution margin PERCENTAGE?`
          : `${client} sells a unit for $${price} with a variable cost of $${variableCost}. What is the contribution per unit (in $)?`,
      answer: askPct ? contributionPct : contribution,
      unit: askPct ? "%" : "$",
      hints: [
        "Contribution per unit = Price - Variable Cost.",
        askPct ? "Contribution Margin % = Contribution / Price." : `$${price} - $${variableCost} = ?`,
      ],
      explanationSteps: askPct
        ? [
            `Contribution per unit = $${price} - $${variableCost} = $${contribution}`,
            `Contribution Margin % = $${contribution} / $${price} = ${contributionPct}%`,
          ]
        : [`Contribution per unit = Price - Variable Cost = $${price} - $${variableCost} = $${contribution}`],
      whyItMatters: "Contribution is what's left from each sale to cover fixed costs and generate profit — it's the building block for break-even analysis.",
      commonTrap: "Subtracting ALL costs (including fixed costs) instead of just variable cost.",
      mistakeType: "Formula Selection",
    });
  },
};

// ---------------------------------------------------------------------------
// Break-even units = Fixed Cost / Contribution per unit
// ---------------------------------------------------------------------------
export const breakEvenGenerator: QuestionGenerator = {
  id: "gen-break-even",
  skillId: "break-even",
  levels: [2, 3, 4, 5],
  generate(level) {
    const price = choice([20, 25, 30, 40, 50, 75, 100]);
    const variableCost = Math.round(price * (randInt(30, 65) / 100));
    const contribution = price - variableCost;
    const breakEvenUnits = randInt(200, 2000);
    const fixedCost = breakEvenUnits * contribution;
    const client = choice(CLIENT_NAMES);

    if (level <= 3) {
      return buildQuestion({
        id: genId("be"),
        skillId: "break-even",
        level,
        prompt: `${client} has fixed costs of $${fixedCost.toLocaleString()} and each unit sold contributes $${contribution} after variable costs. How many units must be sold to break even?`,
        answer: breakEvenUnits,
        unit: "units",
        hints: [
          "Break-even units = Fixed Cost / Contribution per unit.",
          `$${fixedCost.toLocaleString()} / $${contribution} = ?`,
        ],
        explanationSteps: [`Break-even units = Fixed Cost / Contribution per unit = ${fixedCost.toLocaleString()} / ${contribution} = ${breakEvenUnits.toLocaleString()} units`],
        commonTrap: "Dividing fixed cost by PRICE instead of CONTRIBUTION per unit.",
        mistakeType: "Formula Selection",
      });
    }

    if (level === 4) {
      const targetProfit = randInt(5, 20) * 1000;
      const unitsForTarget = Math.round((fixedCost + targetProfit) / contribution);
      return buildQuestion({
        id: genId("be"),
        skillId: "break-even",
        level,
        prompt: `${client} has fixed costs of $${fixedCost.toLocaleString()}, price of $${price}, and variable cost of $${variableCost} per unit. How many units must be sold to earn a PROFIT of $${targetProfit.toLocaleString()} (not just break even)?`,
        answer: unitsForTarget,
        unit: "units",
        hints: [
          "Treat the target profit like an extra fixed cost to cover.",
          `Units = (Fixed Cost + Target Profit) / Contribution per unit`,
          `(${fixedCost.toLocaleString()} + ${targetProfit.toLocaleString()}) / ${contribution} = ?`,
        ],
        explanationSteps: [
          `Contribution per unit = $${price} - $${variableCost} = $${contribution}`,
          `Units needed = (Fixed Cost + Target Profit) / Contribution = (${fixedCost.toLocaleString()} + ${targetProfit.toLocaleString()}) / ${contribution} = ${unitsForTarget.toLocaleString()} units`,
        ],
        commonTrap: "Solving for plain break-even and forgetting to add the target profit on top of fixed costs.",
        mistakeType: "Structure",
      });
    }

    // level 5: interview-style interpretation
    return buildQuestion({
      id: genId("be"),
      skillId: "break-even",
      level,
      kind: "multiple-choice",
      context: `${client} is deciding whether to launch a new product line. Fixed costs would be $${fixedCost.toLocaleString()}/year, price is set at $${price}, and variable cost is $${variableCost}/unit. Realistic demand is estimated at ${Math.round(breakEvenUnits * 0.8).toLocaleString()} units/year.`,
      prompt: "Given break-even is roughly " + breakEvenUnits.toLocaleString() + " units, what should the client's next move be?",
      options: [
        { id: "a", label: "Don't launch as-is — projected demand falls short of break-even, so investigate ways to raise price, cut variable cost, or lower fixed costs before committing." },
        { id: "b", label: "Launch immediately since fixed costs are already committed." },
        { id: "c", label: "Launch immediately because contribution per unit is positive." },
        { id: "d", label: "The break-even figure is irrelevant to the launch decision." },
      ],
      answer: "a",
      hints: ["Compare realistic demand to the break-even threshold before recommending anything."],
      explanationSteps: [
        `Break-even is ~${breakEvenUnits.toLocaleString()} units, but realistic demand is only ~${Math.round(breakEvenUnits * 0.8).toLocaleString()} units — below break-even.`,
        "A positive contribution margin alone doesn't justify launch if you can't sell enough volume to cover fixed costs.",
        "Recommend investigating levers (price, cost, fixed cost) before greenlighting — not a flat no forever, but not launch as-is either.",
      ],
      commonTrap: "Treating 'contribution is positive' as sufficient justification without checking volume feasibility against break-even.",
      mistakeType: "Business Judgment",
    });
  },
};

// ---------------------------------------------------------------------------
// Utilization = Actual Output / Capacity
// ---------------------------------------------------------------------------
export const utilizationGenerator: QuestionGenerator = {
  id: "gen-utilization",
  skillId: "utilization",
  levels: [1, 2, 3],
  generate(level) {
    const capacity = randInt(500, 5000);
    const utilPct = randInt(55, 95);
    const actual = Math.round(capacity * (utilPct / 100));
    const client = choice(CLIENT_NAMES);
    const actualPct = Math.round((actual / capacity) * 1000) / 10;

    return buildQuestion({
      id: genId("util"),
      skillId: "utilization",
      level,
      prompt:
        level === 1
          ? `A plant has a capacity of ${capacity.toLocaleString()} units/day and actually produces ${actual.toLocaleString()} units/day. What is utilization?`
          : `${client}'s facility runs at ${actual.toLocaleString()} units/day against a rated capacity of ${capacity.toLocaleString()} units/day. What is the utilization rate?`,
      answer: actualPct,
      unit: "%",
      hints: ["Utilization = Actual Output / Capacity.", `${actual.toLocaleString()} / ${capacity.toLocaleString()} = ?`],
      explanationSteps: [`Utilization = Actual / Capacity = ${actual.toLocaleString()} / ${capacity.toLocaleString()} = ${actualPct}%`],
      whyItMatters: "Low utilization signals room to grow volume without new capex; high utilization signals a capacity constraint.",
      commonTrap: "Dividing capacity by actual output instead of the reverse.",
    });
  },
};

// ---------------------------------------------------------------------------
// Payback period = Initial Investment / Annual Benefit
// ---------------------------------------------------------------------------
export const paybackGenerator: QuestionGenerator = {
  id: "gen-payback",
  skillId: "payback-period",
  levels: [2, 3, 4],
  generate(level) {
    const annualBenefit = randInt(2, 20) * 100_000;
    const paybackYears = choice([1, 1.5, 2, 2.5, 3, 4]);
    const investment = Math.round(annualBenefit * paybackYears);
    const client = choice(CLIENT_NAMES);

    return buildQuestion({
      id: genId("payback"),
      skillId: "payback-period",
      level,
      prompt:
        level === 2
          ? `An investment costs $${investment.toLocaleString()} and generates $${annualBenefit.toLocaleString()} in benefit per year. What is the payback period, in years?`
          : `${client} is considering a $${investment.toLocaleString()} system upgrade expected to generate $${annualBenefit.toLocaleString()} in annual savings. How many years until it pays back?`,
      answer: paybackYears,
      unit: "years",
      tolerance: 0.05,
      hints: ["Payback = Initial Investment / Annual Benefit.", `$${investment.toLocaleString()} / $${annualBenefit.toLocaleString()} = ?`],
      explanationSteps: [`Payback period = Investment / Annual Benefit = ${investment.toLocaleString()} / ${annualBenefit.toLocaleString()} = ${paybackYears} years`],
      whyItMatters: "Payback period is a quick screen for investment attractiveness — shorter is generally better, though it ignores what happens after payback.",
      commonTrap: "Forgetting this is a simple screening metric — it ignores the time value of money and any benefit after the payback point.",
      mistakeType: "Formula Selection",
    });
  },
};

// ---------------------------------------------------------------------------
// Retention = 1 - Churn
// ---------------------------------------------------------------------------
export const retentionGenerator: QuestionGenerator = {
  id: "gen-retention",
  skillId: "retention-churn",
  levels: [1, 2, 3],
  generate(level) {
    const churnPct = randInt(3, 35);
    const retentionPct = 100 - churnPct;
    const client = choice(CLIENT_NAMES);
    const askChurn = Math.random() < 0.5;

    return buildQuestion({
      id: genId("ret"),
      skillId: "retention-churn",
      level,
      prompt: askChurn
        ? `${client} retains ${retentionPct}% of customers each year. What is the annual churn rate?`
        : `${client} loses ${churnPct}% of its customers each year (churn). What is the retention rate?`,
      answer: askChurn ? churnPct : retentionPct,
      unit: "%",
      hints: ["Retention = 1 - Churn (as percentages, they sum to 100%)."],
      explanationSteps: [`Retention + Churn = 100%, so the missing figure = 100% - ${askChurn ? retentionPct : churnPct}% = ${askChurn ? churnPct : retentionPct}%`],
      commonTrap: "Forgetting retention and churn are complements that must sum to 100%.",
    });
  },
};

// ---------------------------------------------------------------------------
// Yield = Good Output / Input
// ---------------------------------------------------------------------------
export const yieldGenerator: QuestionGenerator = {
  id: "gen-yield",
  skillId: "yield-rate",
  levels: [1, 2, 3],
  generate(level) {
    const input = randInt(500, 5000);
    const yieldPct = randInt(80, 99);
    const goodOutput = Math.round(input * (yieldPct / 100));
    const client = choice(CLIENT_NAMES);
    const actualYield = Math.round((goodOutput / input) * 1000) / 10;

    return buildQuestion({
      id: genId("yield"),
      skillId: "yield-rate",
      level,
      prompt:
        level === 1
          ? `A process starts with ${input.toLocaleString()} units and ${goodOutput.toLocaleString()} pass quality inspection. What is the yield rate?`
          : `${client}'s line processes ${input.toLocaleString()} units and ${goodOutput.toLocaleString()} come out defect-free. What is the yield?`,
      answer: actualYield,
      unit: "%",
      hints: ["Yield = Good Output / Total Input.", `${goodOutput.toLocaleString()} / ${input.toLocaleString()} = ?`],
      explanationSteps: [`Yield = Good Output / Input = ${goodOutput.toLocaleString()} / ${input.toLocaleString()} = ${actualYield}%`],
      commonTrap: "Using total output (including defects) instead of only GOOD output in the numerator.",
    });
  },
};

export const unitEconomicsGenerators = [
  contributionGenerator,
  breakEvenGenerator,
  utilizationGenerator,
  paybackGenerator,
  retentionGenerator,
  yieldGenerator,
];
