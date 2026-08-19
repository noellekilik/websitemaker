import { Skill } from "../types";
import { sq, opts } from "./qHelpers";

const M = "m12";

export const M12_SKILLS: Skill[] = [
  {
    id: "bottleneck-analysis",
    code: "M.1",
    name: "Bottleneck Analysis",
    moduleId: M,
    categoryId: "m12-ops",
    summary: "Why a production line's total throughput is capped by its SLOWEST step, not its average or fastest step.",
    lesson: {
      whatIsIt: "In a multi-step process, the bottleneck is the step with the lowest capacity. The entire process can only run as fast as its slowest step, no matter how fast the other steps are.",
      whyItMatters: "Improving a NON-bottleneck step wastes investment — throughput won't improve until the bottleneck itself is addressed.",
      formula: "Process Throughput = MIN(capacity of each step)",
      workedExample: {
        setup: "A plant has these steps: Cutting = 100 units/hour, Assembly = 80/hour, Inspection = 60/hour, Packaging = 90/hour. What is the plant's throughput?",
        steps: [
          "Throughput is capped by the slowest step: Inspection at 60 units/hour.",
          "Even though Cutting can do 100/hour, units pile up waiting at Inspection.",
        ],
        answer: "60 units/hour — the plant cannot exceed the bottleneck's capacity",
      },
      commonTrap: "Recommending an investment to speed up Cutting (the fastest step) when Inspection (the bottleneck) is what's actually capping output — this wastes money with zero throughput gain.",
      yourTurn: {
        prompt: "If a process has steps with capacities 50, 70, 40, and 90 units/hour, what is the process throughput?",
        kind: "numeric",
        answer: 40,
        explanation: "Throughput = the minimum capacity among all steps = 40 units/hour.",
      },
    },
    questions: [
      sq({
        skillId: "bottleneck-analysis",
        level: 3,
        kind: "multiple-choice",
        prompt: "Using the worked example (Cutting 100, Assembly 80, Inspection 60, Packaging 90), why does improving Cutting's speed to 150/hour NOT increase plant throughput?",
        options: opts(
          "Inspection (60/hour) remains the bottleneck — Cutting was never the constraint",
          "Cutting was already the bottleneck, so this should help",
          "Plant throughput is unrelated to individual step speeds",
          "It would actually decrease throughput"
        ),
        answer: "a",
        steps: ["Since Inspection at 60/hour was already the slowest step (bottleneck) even before the change, speeding up a non-bottleneck step (Cutting) doesn't change overall throughput at all."],
        mistakeType: "Interpretation",
      }),
      sq({
        skillId: "bottleneck-analysis",
        level: 4,
        kind: "numeric",
        prompt: "A process has steps at 120, 95, 110, and 100 units/hour. If you invest to raise the bottleneck step's capacity to 115 units/hour, what is the new plant throughput?",
        answer: 100,
        steps: ["Original bottleneck is 95/hour.", "Raising it to 115/hour means the NEW slowest step becomes 100/hour.", "New throughput = 100 units/hour (the next-lowest step now becomes the constraint)."],
        trap: "Assuming throughput jumps all the way to 115 once you fix the original bottleneck — you're capped by whatever is now the SECOND-slowest step.",
        mistakeType: "Formula Selection",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "cycle-time-downtime-inventory",
    code: "M.2",
    name: "Cycle Time, Downtime & Inventory",
    moduleId: M,
    categoryId: "m12-ops",
    summary: "Core operational metrics measuring how long things take, how often equipment isn't running, and how much stock sits idle.",
    lesson: {
      whatIsIt: "Cycle time is how long it takes to complete one unit of work from start to finish. Downtime is time equipment isn't running (planned or unplanned). Inventory is stock sitting in the system (raw materials, work-in-progress, or finished goods) not yet sold.",
      whyItMatters: "Reducing cycle time speeds delivery; reducing downtime raises effective capacity; reducing excess inventory frees up cash and reduces waste/obsolescence risk.",
      formula: "Effective Capacity = Rated Capacity × (1 − Downtime %).  Cycle Time = Total production time / Units produced",
      workedExample: {
        setup: "A machine is rated for 1,000 units/day but experiences 15% downtime. What is its effective daily capacity?",
        steps: ["Effective Capacity = 1,000 × (1 − 0.15) = 1,000 × 0.85"],
        answer: "850 units/day",
      },
      commonTrap: "Using rated (theoretical) capacity in calculations without adjusting for real-world downtime.",
      yourTurn: {
        prompt: "A line is rated for 500 units/hour with 10% downtime. What is effective capacity?",
        kind: "numeric",
        answer: 450,
        explanation: "500 × (1 - 0.10) = 450 units/hour.",
      },
    },
    questions: [
      sq({
        skillId: "cycle-time-downtime-inventory",
        level: 3,
        kind: "numeric",
        prompt: "A machine rated at 2,000 units/day experiences 20% downtime. What is its effective daily output?",
        answer: 1600,
        steps: ["2,000 × (1 - 0.20) = 1,600 units/day."],
        mistakeType: "Arithmetic",
      }),
      sq({
        skillId: "cycle-time-downtime-inventory",
        level: 3,
        kind: "multiple-choice",
        prompt: "A company holds large amounts of finished-goods inventory 'just in case' of demand spikes. What's a key downside?",
        options: opts(
          "Cash is tied up in unsold stock, and there's risk of obsolescence or spoilage",
          "There is no downside to holding extra inventory",
          "It always improves customer satisfaction with zero cost",
          "It reduces cycle time automatically"
        ),
        answer: "a",
        steps: ["Excess inventory ties up working capital and carries obsolescence/spoilage/storage risk — it's a real cost, not a free safety net."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "labor-productivity-automation",
    code: "M.3",
    name: "Labor Productivity & Automation Tradeoffs",
    moduleId: M,
    categoryId: "m12-ops",
    summary: "Measuring output per worker and weighing automation's upfront cost against its ongoing labor savings.",
    lesson: {
      whatIsIt: "Labor productivity measures output per worker (or per labor-hour). Automation replaces manual labor with machines/software, typically requiring upfront investment in exchange for lower ongoing variable (labor) cost.",
      whyItMatters: "Automation decisions are a classic payback-period case: is the upfront capex worth the ongoing labor savings, and how does that interact with service levels and flexibility?",
      formula: "Labor Productivity = Output / Labor Hours (or / # workers). Automation Payback = Automation Investment / Annual Labor Savings",
      workedExample: {
        setup: "A warehouse currently uses 20 workers producing 4,000 units/day. Automating a key step would cost $600,000 and eliminate 8 of those workers (saving $480,000/year in fully-loaded labor cost). What's the payback period?",
        steps: ["Payback = $600,000 / $480,000"],
        answer: "1.25 years",
      },
      commonTrap: "Evaluating automation purely on payback period without considering flexibility loss, quality impact, or workforce/morale implications.",
      yourTurn: {
        prompt: "Automation costs $300,000 and saves $100,000/year in labor. What is the payback period?",
        kind: "numeric",
        answer: 3,
        explanation: "$300,000 / $100,000 = 3 years.",
      },
    },
    questions: [
      sq({
        skillId: "labor-productivity-automation",
        level: 3,
        kind: "numeric",
        prompt: "A team of 15 workers produces 3,000 units/day. What is labor productivity in units per worker per day?",
        answer: 200,
        steps: ["3,000 / 15 = 200 units per worker per day."],
        mistakeType: "Arithmetic",
      }),
      sq({
        skillId: "labor-productivity-automation",
        level: 4,
        kind: "multiple-choice",
        prompt: "An automation investment has an attractive 1-year payback, but would eliminate the company's ability to quickly change production volume with demand. What should the recommendation weigh?",
        options: opts(
          "Both the financial payback AND the strategic cost of reduced flexibility in a volatile demand environment",
          "Only the payback period — 1 year is always a clear yes",
          "Automation should never be considered regardless of payback",
          "Flexibility is irrelevant to operations decisions"
        ),
        answer: "a",
        steps: ["A strong payback period is a good signal, but operations decisions with strategic tradeoffs (like flexibility) need to weigh both the quantitative and qualitative dimensions before recommending."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
];
