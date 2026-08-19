import { QuestionGenerator } from "../types";
import { buildQuestion, choice, CLIENT_NAMES, genId, randInt } from "./helpers";

// ---------------------------------------------------------------------------
// Weighted average (e.g., blended margin/price across segments)
// ---------------------------------------------------------------------------
export const weightedAverageGenerator: QuestionGenerator = {
  id: "gen-weighted-average",
  skillId: "weighted-averages",
  levels: [3, 4, 5],
  generate(level) {
    const client = choice(CLIENT_NAMES);
    const nSegments = level === 5 ? 3 : 2;
    const segments = Array.from({ length: nSegments }, () => {
      const volume = randInt(10, 90) * 10;
      const price = choice([15, 20, 25, 30, 40, 50, 60, 80]);
      return { volume, price };
    });
    const totalVolume = segments.reduce((a, s) => a + s.volume, 0);
    const totalRevenue = segments.reduce((a, s) => a + s.volume * s.price, 0);
    const weightedAvgPrice = Math.round((totalRevenue / totalVolume) * 100) / 100;

    const lines = segments
      .map((s, i) => `Segment ${String.fromCharCode(65 + i)}: ${s.volume.toLocaleString()} units at $${s.price}/unit`)
      .join("; ");

    return buildQuestion({
      id: genId("wavg"),
      skillId: "weighted-averages",
      level,
      context: `${client} sells through ${nSegments} channels: ${lines}.`,
      prompt: "What is the weighted-average price across all channels combined?",
      answer: weightedAvgPrice,
      unit: "$",
      tolerance: 0.5,
      hints: [
        "Do NOT simply average the prices — weight each price by its volume.",
        "Weighted average = Total Revenue / Total Volume.",
        `Total revenue = sum of (volume × price) for each segment; total volume = sum of volumes.`,
      ],
      explanationSteps: [
        ...segments.map(
          (s, i) => `Segment ${String.fromCharCode(65 + i)} revenue = ${s.volume.toLocaleString()} × $${s.price} = $${(s.volume * s.price).toLocaleString()}`
        ),
        `Total revenue = $${totalRevenue.toLocaleString()}; Total volume = ${totalVolume.toLocaleString()}`,
        `Weighted average price = $${totalRevenue.toLocaleString()} / ${totalVolume.toLocaleString()} = $${weightedAvgPrice}`,
      ],
      commonTrap: "Averaging the raw prices (e.g., simple mean) instead of weighting each by its volume — this overstates the influence of low-volume segments.",
      mistakeType: "Formula Selection",
    });
  },
};

// ---------------------------------------------------------------------------
// Market sizing chain: Population -> Relevant population -> Users -> Frequency
// -> Units per use -> Annual units (optionally x Price for revenue sizing)
// ---------------------------------------------------------------------------
const SIZING_SCENARIOS = [
  {
    subject: "Umbrellas",
    population: 340_000_000,
    relevantPct: 0.9,
    userPct: 0.6,
    freqPerYear: 0.3,
    unitsPerUse: 1,
    price: 15,
    unitLabel: "umbrellas",
  },
  {
    subject: "Gym memberships",
    population: 340_000_000,
    relevantPct: 0.75,
    userPct: 0.18,
    freqPerYear: 1,
    unitsPerUse: 1,
    price: 480,
    unitLabel: "memberships",
  },
  {
    subject: "Pizza deliveries",
    population: 340_000_000,
    relevantPct: 0.85,
    userPct: 0.5,
    freqPerYear: 12,
    unitsPerUse: 1,
    price: 22,
    unitLabel: "deliveries",
  },
  {
    subject: "Car washes",
    population: 280_000_000, // US vehicles anchor
    relevantPct: 1,
    userPct: 0.4,
    freqPerYear: 6,
    unitsPerUse: 1,
    price: 20,
    unitLabel: "car washes",
  },
];

export const marketSizingGenerator: QuestionGenerator = {
  id: "gen-market-sizing",
  skillId: "market-sizing-chain",
  levels: [3, 4, 5],
  generate(level) {
    const s = choice(SIZING_SCENARIOS);
    const relevant = s.population * s.relevantPct;
    const users = relevant * s.userPct;
    const annualUnits = users * s.freqPerYear * s.unitsPerUse;
    const annualRevenue = annualUnits * s.price;

    const askRevenue = level >= 4;

    return buildQuestion({
      id: genId("sizing"),
      skillId: "market-sizing-chain",
      level,
      context: `Rounded case assumptions: US population ≈ 340M. Assume ${Math.round(
        s.relevantPct * 100
      )}% of the population is a relevant candidate for ${s.subject.toLowerCase()}, ${Math.round(
        s.userPct * 100
      )}% of those are actual users, and each user does this ${s.freqPerYear >= 1 ? `${s.freqPerYear}x/year` : `once every ${Math.round(1 / s.freqPerYear)} years`}${
        askRevenue ? `, spending about $${s.price} per instance` : ""
      }.`,
      prompt: askRevenue
        ? `Size the ANNUAL MARKET REVENUE (in $, rounded) for ${s.subject.toLowerCase()} using this chain: Population → Relevant population → Users → Frequency → Annual units → × Price.`
        : `Size the number of ANNUAL ${s.unitLabel} (units, rounded) using this chain: Population → Relevant population → Users → Frequency → Annual units.`,
      answer: askRevenue ? Math.round(annualRevenue) : Math.round(annualUnits),
      unit: askRevenue ? "$" : "units",
      tolerance: askRevenue ? annualRevenue * 0.15 : annualUnits * 0.15,
      hints: [
        "Work top-down: start from the full population and narrow with one multiplier at a time.",
        `Relevant population = Population × relevant %`,
        `Users = Relevant population × user %; Annual units = Users × frequency${askRevenue ? "; Revenue = Annual units × price" : ""}`,
      ],
      explanationSteps: [
        `Population ≈ ${(s.population / 1_000_000).toFixed(0)}M (rounded case assumption)`,
        `Relevant population = ${(s.population / 1_000_000).toFixed(0)}M × ${Math.round(s.relevantPct * 100)}% ≈ ${(relevant / 1_000_000).toFixed(0)}M`,
        `Users = ${(relevant / 1_000_000).toFixed(0)}M × ${Math.round(s.userPct * 100)}% ≈ ${(users / 1_000_000).toFixed(1)}M`,
        `Annual units = Users × frequency ≈ ${(annualUnits / 1_000_000).toFixed(1)}M ${s.unitLabel}`,
        askRevenue ? `Revenue = Annual units × price ≈ ${(annualUnits / 1_000_000).toFixed(1)}M × $${s.price} ≈ $${(annualRevenue / 1_000_000_000).toFixed(1)}B` : "",
      ].filter(Boolean),
      whyItMatters: "This is the core top-down market sizing chain used in nearly every case interview sizing question.",
      commonTrap: "Skipping the 'relevant population' filter and applying the user % directly to the full population — always narrow in stages.",
      mistakeType: "Assumption",
    });
  },
};

export const weightedAndSizingGenerators = [weightedAverageGenerator, marketSizingGenerator];
