import { QuestionGenerator } from "../types";
import { buildQuestion, choice, CLIENT_NAMES, genId, randInt } from "./helpers";

// ---------------------------------------------------------------------------
// Revenue = Price x Volume
// ---------------------------------------------------------------------------
export const revenueGenerator: QuestionGenerator = {
  id: "gen-revenue",
  skillId: "revenue-price-volume",
  levels: [1, 2, 3, 4],
  generate(level) {
    const price = choice([8, 12, 15, 20, 25, 40, 50, 75, 100]);
    const volume = randInt(200, 9000) * (level >= 3 ? 10 : 1);
    const revenue = price * volume;

    if (level <= 2) {
      return buildQuestion({
        id: genId("rev"),
        skillId: "revenue-price-volume",
        level,
        prompt: `A product sells for $${price} and ${volume.toLocaleString()} units are sold. What is total revenue?`,
        answer: revenue,
        unit: "$",
        hints: ["Revenue = Price × Volume.", `$${price} × ${volume.toLocaleString()} = ?`],
        explanationSteps: [`Revenue = Price × Volume = $${price} × ${volume.toLocaleString()} = $${revenue.toLocaleString()}`],
        mentalShortcut: "Round volume to a clean number, multiply, then adjust for the rounding error.",
      });
    }

    const client = choice(CLIENT_NAMES);
    return buildQuestion({
      id: genId("rev"),
      skillId: "revenue-price-volume",
      level,
      prompt: `${client} sells its product at $${price}/unit and moved ${volume.toLocaleString()} units this quarter. The client wants total quarterly revenue in $ (thousands).`,
      answer: Math.round(revenue / 1000),
      unit: "$K",
      hints: ["Revenue = Price × Volume, then convert to thousands.", `$${price} × ${volume.toLocaleString()} = $${revenue.toLocaleString()}`],
      explanationSteps: [
        `Revenue = Price × Volume = $${price} × ${volume.toLocaleString()} = $${revenue.toLocaleString()}`,
        `In $K: $${revenue.toLocaleString()} / 1,000 = $${Math.round(revenue / 1000).toLocaleString()}K`,
      ],
      commonTrap: "Forgetting to convert units to what was actually asked for ($K vs raw $).",
      mistakeType: "Units",
    });
  },
};

// ---------------------------------------------------------------------------
// Profit = Revenue - Cost
// ---------------------------------------------------------------------------
export const profitGenerator: QuestionGenerator = {
  id: "gen-profit",
  skillId: "profit-basics",
  levels: [1, 2, 3],
  generate(level) {
    const revenue = randInt(50, 900) * (level >= 2 ? 10 : 1);
    const costPct = randInt(50, 85);
    const cost = Math.round((costPct / 100) * revenue);
    const profit = revenue - cost;
    const client = choice(CLIENT_NAMES);

    return buildQuestion({
      id: genId("prof"),
      skillId: "profit-basics",
      level,
      prompt:
        level === 1
          ? `Revenue is $${revenue}M and total costs are $${cost}M. What is profit?`
          : `${client} reported revenue of $${revenue}M and total costs of $${cost}M for the year. What was profit?`,
      answer: profit,
      unit: "$M",
      hints: ["Profit = Revenue - Cost.", `$${revenue}M - $${cost}M = ?`],
      explanationSteps: [`Profit = Revenue - Cost = $${revenue}M - $${cost}M = $${profit}M`],
      commonTrap: "Adding costs to revenue instead of subtracting.",
    });
  },
};

// ---------------------------------------------------------------------------
// Margin = Profit / Revenue
// ---------------------------------------------------------------------------
export const marginGenerator: QuestionGenerator = {
  id: "gen-margin",
  skillId: "margin-basics",
  levels: [1, 2, 3, 4],
  generate(level) {
    const revenue = randInt(40, 500) * (level >= 3 ? 10 : 1);
    const marginPctTarget = choice([8, 10, 12, 15, 18, 20, 22, 25]);
    const profit = Math.round((marginPctTarget / 100) * revenue);
    const actualMarginPct = Math.round((profit / revenue) * 1000) / 10;
    const client = choice(CLIENT_NAMES);

    if (level <= 2) {
      return buildQuestion({
        id: genId("marg"),
        skillId: "margin-basics",
        level,
        prompt: `Revenue is $${revenue}M and profit is $${profit}M. What is the profit margin?`,
        answer: actualMarginPct,
        unit: "%",
        hints: ["Margin = Profit / Revenue.", `$${profit}M / $${revenue}M = ?`],
        explanationSteps: [
          `Margin = Profit / Revenue = ${profit} / ${revenue} = ${(profit / revenue).toFixed(4)}`,
          `As a percent: ${actualMarginPct}%`,
        ],
        commonTrap: "Dividing revenue by profit instead of profit by revenue.",
      });
    }

    const cost = revenue - profit;
    return buildQuestion({
      id: genId("marg"),
      skillId: "margin-basics",
      level,
      prompt: `${client} had revenue of $${revenue}M and total costs of $${cost}M. What was the profit margin?`,
      answer: actualMarginPct,
      unit: "%",
      hints: ["First find profit, then divide by revenue.", `Profit = $${revenue}M - $${cost}M = $${profit}M`, `$${profit}M / $${revenue}M = ?`],
      explanationSteps: [
        `Profit = Revenue - Cost = $${revenue}M - $${cost}M = $${profit}M`,
        `Margin = Profit / Revenue = ${profit} / ${revenue} = ${actualMarginPct}%`,
      ],
      commonTrap: "Computing margin on cost instead of revenue.",
      mistakeType: "Formula Selection",
    });
  },
};

// ---------------------------------------------------------------------------
// Market share = company sales / market sales
// ---------------------------------------------------------------------------
export const marketShareGenerator: QuestionGenerator = {
  id: "gen-market-share",
  skillId: "market-share",
  levels: [1, 2, 3, 4, 5],
  generate(level) {
    const client = choice(CLIENT_NAMES);

    if (level === 1) {
      return buildQuestion({
        id: genId("mshare"),
        skillId: "market-share",
        level,
        kind: "short-answer",
        prompt: "Write the formula for market share.",
        answer: ["company sales / market sales", "company revenue / total market revenue"],
        hints: ["It's a ratio of the company's slice to the whole pie."],
        explanationSteps: ["Market Share = Company Sales (or Revenue) / Total Market Sales (or Revenue)"],
        whyItMatters: "Market share tells you how a company is doing RELATIVE to the market, not just in absolute terms.",
        mistakeType: "Formula Selection",
      });
    }

    if (level === 2) {
      const marketSales = randInt(8, 40) * 10;
      const companySales = Math.round(marketSales * (randInt(8, 35) / 100));
      const share = Math.round((companySales / marketSales) * 1000) / 10;
      return buildQuestion({
        id: genId("mshare"),
        skillId: "market-share",
        level,
        prompt: `${client} earns $${companySales}M in a $${marketSales}M market. What is its market share?`,
        answer: share,
        unit: "%",
        hints: ["Market Share = Company Sales / Market Sales.", `${companySales} / ${marketSales} = ?`],
        explanationSteps: [`Market Share = ${companySales} / ${marketSales} = ${(companySales / marketSales).toFixed(4)} = ${share}%`],
        commonTrap: "Dividing the market by the company instead of company by market.",
      });
    }

    if (level === 3) {
      const oldRev = randInt(30, 60);
      const newRev = oldRev + randInt(5, 20);
      const oldMarket = randInt(180, 260);
      const newMarket = oldMarket + randInt(20, 100);
      const oldShare = (oldRev / oldMarket) * 100;
      const newShare = (newRev / newMarket) * 100;
      const direction = newShare > oldShare ? "increased" : newShare < oldShare ? "decreased" : "stayed flat";
      return buildQuestion({
        id: genId("mshare"),
        skillId: "market-share",
        level,
        kind: "multiple-choice",
        prompt: `${client}'s revenue grew from $${oldRev}M to $${newRev}M while the total market grew from $${oldMarket}M to $${newMarket}M. Did ${client}'s market share increase, decrease, or stay flat?`,
        options: [
          { id: "inc", label: "Increased" },
          { id: "dec", label: "Decreased" },
          { id: "flat", label: "Stayed flat" },
        ],
        answer: direction === "increased" ? "inc" : direction === "decreased" ? "dec" : "flat",
        hints: [
          "Compute share before and after — growing revenue doesn't guarantee growing share.",
          `Old share = ${oldRev}/${oldMarket}, New share = ${newRev}/${newMarket}`,
        ],
        explanationSteps: [
          `Old share = ${oldRev}/${oldMarket} = ${oldShare.toFixed(1)}%`,
          `New share = ${newRev}/${newMarket} = ${newShare.toFixed(1)}%`,
          `Share ${direction} because the company's growth rate ${
            direction === "increased" ? "outpaced" : direction === "decreased" ? "lagged" : "matched"
          } the market's growth rate.`,
        ],
        commonTrap: "Assuming revenue growth automatically means share growth — always compare growth RATES, not absolute dollars.",
        mistakeType: "Interpretation",
      });
    }

    if (level === 4) {
      const segments = [1, 2, 3].map(() => ({
        market: randInt(20, 80) * 10,
        company: 0,
      }));
      let totalCompany = 0;
      let totalMarket = 0;
      const lines = segments.map((s, i) => {
        const share = randInt(10, 40);
        const company = Math.round(s.market * (share / 100));
        totalCompany += company;
        totalMarket += s.market;
        return `Segment ${i + 1}: company sales $${company}M in a $${s.market}M market`;
      });
      const overall = Math.round((totalCompany / totalMarket) * 1000) / 10;
      return buildQuestion({
        id: genId("mshare"),
        skillId: "market-share",
        level,
        context: lines.join("; ") + ".",
        prompt: `What is ${client}'s OVERALL market share across all three segments combined?`,
        answer: overall,
        unit: "%",
        hints: [
          "Do not average the three percentages — weight by segment size.",
          "Sum all company sales, sum all market sales, then divide.",
        ],
        explanationSteps: [
          `Total company sales = $${totalCompany}M`,
          `Total market sales = $${totalMarket}M`,
          `Overall share = ${totalCompany}/${totalMarket} = ${overall}%`,
        ],
        commonTrap: "Averaging the three segment shares equally instead of weighting by segment revenue.",
        mistakeType: "Formula Selection",
      });
    }

    // level 5 — interpretation embedded in a case
    const companySales = randInt(30, 70);
    const marketSales = randInt(150, 300);
    const share = Math.round((companySales / marketSales) * 1000) / 10;
    return buildQuestion({
      id: genId("mshare"),
      skillId: "market-share",
      level,
      kind: "multiple-choice",
      context: `${client}'s CEO wants to know if the company should be worried about competitors. ${client} earns $${companySales}M in a $${marketSales}M market (${share}% share), and the #1 competitor holds 35% share.`,
      prompt: "What does this market share figure most directly tell the CEO?",
      options: [
        { id: "a", label: `${client} is far from market-leading and has meaningful room to grow share before hitting saturation.` },
        { id: "b", label: `${client} is profitable because its share is above 10%.` },
        { id: "c", label: `${client}'s revenue is declining.` },
        { id: "d", label: "The market itself is shrinking." },
      ],
      answer: "a",
      hints: ["Market share is a competitive-position metric, not a profitability or trend metric."],
      explanationSteps: [
        `${client} holds ${share}% share vs. a leader at 35% — there's a real gap to close, but also real room to grow before hitting a natural ceiling.`,
        "Market share alone says nothing about profitability or whether the market is growing or shrinking — those require separate data.",
      ],
      commonTrap: "Over-interpreting a single share figure as evidence of profitability or trend without more data.",
      mistakeType: "Interpretation",
    });
  },
};

// ---------------------------------------------------------------------------
// Growth rate = (New - Old) / Old, applied to business metrics (YoY revenue etc.)
// ---------------------------------------------------------------------------
export const growthRateGenerator: QuestionGenerator = {
  id: "gen-growth-rate",
  skillId: "growth-rate",
  levels: [1, 2, 3, 4],
  generate(level) {
    const old = randInt(20, 150) * (level >= 3 ? 2 : 1);
    const growthPct = choice([5, 8, 10, 12, 15, 20, 25]);
    const next = Math.round(old * (1 + growthPct / 100));
    const actualPct = Math.round(((next - old) / old) * 1000) / 10;
    const client = choice(CLIENT_NAMES);

    return buildQuestion({
      id: genId("grow"),
      skillId: "growth-rate",
      level,
      prompt:
        level <= 2
          ? `Revenue grew from $${old}M to $${next}M. What was the growth rate?`
          : `${client}'s revenue increased from $${old}M to $${next}M over the past year. What was the year-over-year growth rate?`,
      answer: actualPct,
      unit: "%",
      hints: ["Growth = (New - Old) / Old.", `(${next} - ${old}) / ${old} = ?`],
      explanationSteps: [
        `Change = ${next} - ${old} = ${next - old}`,
        `Growth rate = ${next - old} / ${old} = ${actualPct}%`,
      ],
      commonTrap: "Dividing by the new value instead of the original value.",
    });
  },
};

export const businessMathGenerators = [
  revenueGenerator,
  profitGenerator,
  marginGenerator,
  marketShareGenerator,
  growthRateGenerator,
];
