import type { QuestionGenerator, QuestionExhibit } from "@/lib/types";
import { makeRng, randInt, randChoice } from "@/lib/random";
import { buildQuestion } from "./helpers";

const STAGE_NAMES = ["Cutting", "Assembly", "Inspection", "Packaging", "Sorting", "Welding", "Painting", "Curing"];

export const bottleneckGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "ops-bottleneck";
  const numStages = difficulty <= 2 ? 3 : 4;
  const names = [...STAGE_NAMES].sort(() => rng() - 0.5).slice(0, numStages);
  const rates = names.map(() => randInt(rng, 40, 120));
  const throughput = Math.min(...rates);
  const bottleneckIndex = rates.indexOf(throughput);

  const exhibit: QuestionExhibit = {
    kind: "table",
    title: "Production Line - Stage Capacity",
    columns: ["Stage", "Capacity (units/hour)"],
    rows: names.map((n, i) => [n, rates[i]]),
  };

  if (difficulty <= 3) {
    return buildQuestion({
      skillId,
      difficulty,
      exhibit,
      prompt: "What is the maximum throughput of the entire production line (units/hour)?",
      correctValue: throughput,
      tolerance: 0,
      unit: "units/hour",
      explanationSteps: [
        { label: "Key concept", detail: "A production line's throughput is capped by its SLOWEST stage (the bottleneck) - later or earlier stages can't produce faster than the line allows." },
        { label: "Step 1", detail: `The slowest stage is ${names[bottleneckIndex]} at ${throughput} units/hour.` },
        { label: "Conclusion", detail: `Line throughput = ${throughput} units/hour, regardless of how fast the other stages could run.` },
      ],
      whyItMatters: "Bottleneck identification is the single most important operations concept - it tells you exactly where to invest to improve output.",
      commonTrap: "Averaging the stage capacities instead of taking the minimum.",
      mentalShortcut: "Throughput = MIN(all stage capacities). Never average.",
      hints: ["Throughput is capped by the SLOWEST stage.", "Find the minimum value in the table, not the average."],
      mistakeType: "formula-selection",
    });
  }

  const improvedStage = names[rates.indexOf(Math.max(...rates))];
  return buildQuestion({
    skillId,
    difficulty,
    type: "multiple-choice",
    exhibit,
    context: `Management proposes upgrading equipment at ${improvedStage} (currently the FASTEST stage) to increase its capacity by 50%.`,
    prompt: "What would happen to overall line throughput?",
    choices: [
      "Throughput would NOT increase - the bottleneck stage still caps output",
      `Throughput would increase by 50%, matching the ${improvedStage} improvement`,
      "Throughput would decrease",
      "Throughput would double",
    ],
    correctChoiceIndexes: [0],
    explanationSteps: [
      { label: "Step 1", detail: `The current bottleneck is ${names[bottleneckIndex]} at ${throughput} units/hour - it is NOT the stage being upgraded.` },
      { label: "Step 2", detail: "Improving a non-bottleneck stage doesn't raise overall throughput, because the bottleneck stage still limits the whole line." },
      { label: "What WOULD help", detail: `To raise throughput, you'd need to increase capacity at ${names[bottleneckIndex]} specifically (or reduce load on it).` },
    ],
    whyItMatters: "This is one of the most important - and most tested - operations insights: improving the WRONG stage wastes investment.",
    commonTrap: "Assuming any capacity improvement anywhere in the line helps overall throughput.",
    mentalShortcut: "Always improve the CURRENT bottleneck. Improving anything else is wasted investment until the bottleneck shifts.",
    hints: ["Identify which stage is the current bottleneck.", "Is the stage being improved the SAME as the bottleneck stage?", "Only improving the bottleneck stage raises overall throughput."],
    mistakeType: "interpretation",
  });
};

export const capacityUtilizationConceptGen: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "ops-capacity-vocab";
  const scenarios = [
    { term: "Downtime", def: "Time when equipment or a process is not running (maintenance, breakdowns, changeovers)" },
    { term: "Cycle time", def: "The time it takes to complete one full unit of production or one full process cycle" },
    { term: "Scrap", def: "Material or output that is defective and discarded, representing a total loss" },
    { term: "Rework", def: "Defective output that is fixed and made sellable, at additional cost/time" },
  ];
  const t = randChoice(rng, scenarios.slice(0, 4));
  const distractors = scenarios.filter((s) => s.term !== t.term).slice(0, 3).map((s) => s.def);
  const choices = [t.def, ...distractors].sort(() => rng() - 0.5);

  return buildQuestion({
    skillId,
    difficulty,
    type: "multiple-choice",
    prompt: `What does "${t.term}" mean in an operations context?`,
    choices,
    correctChoiceIndexes: [choices.indexOf(t.def)],
    explanationSteps: [{ label: "Definition", detail: `${t.term}: ${t.def}` }],
    whyItMatters: "Fluency in operations vocabulary lets you follow (and lead) a manufacturing or process-improvement case without getting lost in jargon.",
    hints: ["Think about where in the production process this term would apply."],
    mistakeType: "business-judgment",
  });
};
