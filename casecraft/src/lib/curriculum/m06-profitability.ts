import { Skill } from "../types";
import { sq, opts } from "./qHelpers";

const M = "m6";

export const M6_SKILLS: Skill[] = [
  {
    id: "profit-driver-tree",
    code: "G.1",
    name: "Building a Profit Driver Tree",
    moduleId: M,
    categoryId: "m6-diagnosis",
    summary: "Breaking 'why did profit fall' into a MECE tree of Revenue and Cost branches, each split further.",
    lesson: {
      whatIsIt: "A profit driver tree starts with Profit = Revenue − Cost, then splits Revenue into Price × Volume, and Cost into Fixed + Variable — each of which can be split again by segment (customer, product, geography, channel).",
      whyItMatters: "This tree is the single most reusable structure in case interviews — almost any profitability case can be attacked with it.",
      formula: "Profit = (Price × Volume) − (Fixed Cost + Variable Cost), each further split by Customer / Product / Geography / Channel / Time",
      workedExample: {
        setup: "A restaurant chain's profit fell. Sketch the first two levels of a profit driver tree.",
        steps: [
          "Level 1: Profit = Revenue − Cost",
          "Level 2 (Revenue): Price per meal × Number of meals sold",
          "Level 2 (Cost): Fixed costs (rent, salaries) + Variable costs (food, hourly labor)",
        ],
        answer: "A two-level tree separating revenue drivers (price, volume) from cost drivers (fixed, variable).",
      },
      commonTrap: "Jumping straight to a hypothesis (e.g., 'costs must have risen') before laying out the full tree — this causes you to miss branches.",
      yourTurn: {
        prompt: "In a profit driver tree, does 'volume' belong under Revenue or Cost?",
        kind: "short-answer",
        answer: "revenue",
        explanation: "Volume is a component of Revenue (Price × Volume), not Cost.",
      },
    },
    questions: [
      sq({
        skillId: "profit-driver-tree",
        level: 2,
        kind: "ordering",
        prompt: "Put these profit tree levels in the correct order, from top (most aggregated) to bottom (most granular).",
        orderItems: [
          "Profit = Revenue − Cost",
          "Revenue = Price × Volume; Cost = Fixed + Variable",
          "Volume by customer segment; Variable cost by product line",
        ],
        answer: [
          "Profit = Revenue − Cost",
          "Revenue = Price × Volume; Cost = Fixed + Variable",
          "Volume by customer segment; Variable cost by product line",
        ],
        steps: ["A driver tree moves from the most aggregated statement (Profit) down through successive, more granular splits."],
        mistakeType: "Structure",
      }),
      sq({
        skillId: "profit-driver-tree",
        level: 3,
        kind: "structure-building",
        prompt: "A B2B software company's profit fell 15% year-over-year. Write a brief MECE breakdown (3-5 branches) of where you'd look first.",
        answer: [
          "revenue: price changes, volume/customer count, retention/churn",
          "cost: cost of goods/hosting, sales & marketing spend, G&A/overhead",
        ],
        steps: [
          "A strong answer separates Revenue drivers (price per seat, number of customers, churn) from Cost drivers (hosting/infrastructure, sales & marketing, G&A), without overlap.",
        ],
        mistakeType: "Structure",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "diagnose-before-recommend",
    code: "G.2",
    name: "Diagnose Before You Recommend",
    moduleId: M,
    categoryId: "m6-diagnosis",
    summary: "Why jumping to a fix before confirming the root cause is the single most common case interview mistake.",
    lesson: {
      whatIsIt: "Diagnosing means using data to confirm WHERE and WHY a problem is occurring before proposing a solution — rather than pattern-matching to a generic fix.",
      whyItMatters: "Two profit declines that look identical on the surface (e.g., -20% profit) can have completely opposite root causes (price cut vs. cost spike) requiring opposite solutions.",
      formula: "Diagnose: isolate the driver (revenue or cost, then narrow further) → confirm with data → THEN recommend.",
      workedExample: {
        setup: "A client's profit fell 20%. A candidate immediately recommends cutting costs. Why is this risky?",
        steps: [
          "If the real driver was a price cut or volume drop (revenue-side), cutting costs further won't fix the core issue and could damage quality/service.",
          "Only after confirming costs actually rose (or revenue fell for a cost-unrelated reason) should cost-cutting be recommended.",
        ],
        answer: "Recommending a fix before diagnosing the actual driver risks solving the wrong problem entirely.",
      },
      commonTrap: "Pattern-matching to a familiar 'textbook' solution before the data actually supports it.",
      yourTurn: {
        prompt: "True or false: it's fine to recommend a solution before checking whether revenue or cost is the primary driver of a profit decline.",
        kind: "short-answer",
        answer: "false",
        explanation: "You should always isolate the actual driver with data before recommending a fix.",
      },
    },
    questions: [
      sq({
        skillId: "diagnose-before-recommend",
        level: 3,
        kind: "multiple-choice",
        prompt: "A candidate is told 'operating margin fell from 15% to 8%.' What should they do FIRST?",
        options: opts(
          "Ask for revenue and cost data broken down by driver to isolate what actually changed",
          "Immediately recommend a cost-cutting program",
          "Immediately recommend a price increase",
          "Recommend the company exit the business"
        ),
        answer: "a",
        steps: ["Before recommending anything, gather the data needed to isolate whether revenue, cost, or both are driving the margin decline."],
        mistakeType: "Structure",
      }),
      sq({
        skillId: "diagnose-before-recommend",
        level: 4,
        kind: "error-identification",
        prompt: "A candidate's case answer: 'Profit fell, so I recommend the client raise prices by 10% to restore margin.' What is the flaw in this reasoning?",
        options: opts(
          "It skips diagnosis entirely — raising price could worsen the problem if volume is highly price-sensitive or if the real driver was rising costs",
          "10% is mathematically impossible",
          "Prices can never be raised in a profitability case",
          "There is no flaw — this is a valid first recommendation"
        ),
        answer: "a",
        steps: ["Without knowing WHY profit fell, a price increase could backfire (e.g., if demand is elastic, volume could collapse) — diagnosis must come first."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "profitability-segmentation",
    code: "G.3",
    name: "Segmenting a Profitability Problem",
    moduleId: M,
    categoryId: "m6-diagnosis",
    summary: "Narrowing a profit decline to the specific customer, product, geography, channel, or time period responsible.",
    lesson: {
      whatIsIt: "Once you've split profit into revenue/cost drivers, the next step is checking whether the problem is company-wide or concentrated in a specific segment (one region, one product line, one channel, one time period).",
      whyItMatters: "A company-wide decline needs a different response than a decline concentrated in one struggling segment.",
      formula: "Compare the metric (e.g., margin) across Customer / Product / Geography / Channel / Time segments to isolate where the problem is concentrated.",
      workedExample: {
        setup: "A retailer's overall margin fell 5 points. Margin in the East region fell 15 points; the West region's margin was flat. What does this tell you?",
        steps: [
          "The problem is concentrated in the East region, not company-wide.",
          "Investigation and any fix should focus specifically on what changed in the East.",
        ],
        answer: "This is a localized (East-region-specific) problem, not a company-wide one — investigate East region drivers specifically.",
      },
      commonTrap: "Proposing a company-wide fix for a problem that's actually concentrated in one segment, wasting resources on unaffected segments.",
      yourTurn: {
        prompt: "If margin fell company-wide but fell much MORE in one product line, is the problem likely company-wide, segment-specific, or both?",
        kind: "short-answer",
        answer: "both",
        explanation: "A broad company-wide factor may exist, but there's also a segment-specific factor amplifying the decline in that product line — worth investigating both.",
      },
    },
    questions: [
      sq({
        skillId: "profitability-segmentation",
        level: 4,
        kind: "table-interpretation",
        prompt: "Using the table, where should the team focus its investigation first?",
        table: {
          columns: ["Region", "2023 Margin", "2024 Margin", "Δ"],
          rows: [
            ["North", "18%", "17%", "-1pt"],
            ["South", "19%", "18%", "-1pt"],
            ["East", "20%", "5%", "-15pt"],
            ["West", "18%", "17%", "-1pt"],
          ],
        },
        options: opts("East region — its decline is far larger than the others", "North region", "South region", "All regions equally"),
        answer: "a",
        steps: ["Three regions show a similar, modest ~1 point decline (likely a broad, minor company-wide factor), while East shows a dramatically larger 15-point decline — that's where segment-specific investigation should focus."],
        mistakeType: "Interpretation",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "cost-structure-diagnosis",
    code: "G.4",
    name: "Diagnosing a Cost-Side Problem",
    moduleId: M,
    categoryId: "m6-diagnosis",
    summary: "Isolating whether a cost problem is a fixed-cost, variable-cost, or one-time/unusual item issue.",
    lesson: {
      whatIsIt: "When a profit decline is cost-driven, the next split is: did FIXED costs rise (e.g., new lease, headcount), did VARIABLE cost per unit rise (e.g., input price inflation), or was there a one-time/unusual charge?",
      whyItMatters: "Each has a different fix: fixed cost growth needs a scale or headcount review; variable cost growth needs a supplier/input review; a one-time charge may not need any operational fix at all.",
      formula: "Total Cost Change = ΔFixed Cost + (ΔVariable Cost per Unit × Volume) + One-time items",
      workedExample: {
        setup: "A manufacturer's costs rose $2M. $1.5M came from a new warehouse lease; $0.5M came from higher raw material prices. What does this tell you?",
        steps: [
          "$1.5M is a FIXED cost increase (recurring, doesn't scale with volume).",
          "$0.5M is a VARIABLE cost increase (tied to input pricing, scales with volume).",
          "These need different responses: renegotiate/right-size the lease vs. hedge or re-source raw materials.",
        ],
        answer: "Two distinct cost problems requiring two distinct solutions — don't treat them as one 'costs are up' issue.",
      },
      commonTrap: "Recommending a single blanket 'cut costs 10% across the board' fix without distinguishing fixed vs. variable vs. one-time cost drivers.",
      yourTurn: {
        prompt: "A one-time legal settlement cost is included in this year's costs. Should a client restructure operations to 'fix' this cost going forward?",
        kind: "short-answer",
        answer: "no",
        explanation: "A one-time item isn't a recurring operational problem, so it doesn't need (or benefit from) an operational fix.",
      },
    },
    questions: [
      sq({
        skillId: "cost-structure-diagnosis",
        level: 3,
        kind: "multiple-choice",
        prompt: "A company's costs rose because raw material prices increased industry-wide. What's the most appropriate response category?",
        options: opts("Procurement strategy (hedging, supplier renegotiation, alternate sourcing)", "Firing headquarters staff", "Closing a profitable store", "Raising executive salaries"),
        answer: "a",
        steps: ["A variable-cost, input-price-driven issue calls for a procurement-side response, not a fixed-cost or headcount response."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
];
