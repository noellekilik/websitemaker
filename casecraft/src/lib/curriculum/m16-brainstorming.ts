import { Skill } from "../types";
import { opts, sq } from "./qHelpers";

const M = "m16";

export const M16_SKILLS: Skill[] = [
  {
    id: "category-first-brainstorming",
    code: "Q.1",
    name: "Category-First Brainstorming",
    moduleId: M,
    categoryId: "m16-brainstorm",
    summary: "Generating categories before ideas keeps a timed brainstorm structured instead of a random idea dump.",
    lesson: {
      whatIsIt: "Category-first brainstorming means first naming 3-5 distinct CATEGORIES of ideas (e.g., pricing, product, marketing, operations), and only then generating specific ideas within each category.",
      whyItMatters: "This is dramatically more MECE and impressive than free-associating a list of random unstructured ideas, and it's easy to do quickly under time pressure.",
      formula: "Categories first → then 2-3 ideas per category → then prioritize the strongest ideas",
      workedExample: {
        setup: "Brainstorm: 'How could an airline increase profit?' using category-first.",
        steps: [
          "Category 1 (Revenue - Pricing): dynamic pricing, ancillary fees for bags/seats",
          "Category 2 (Revenue - Network): add routes with high demand, cut unprofitable routes",
          "Category 3 (Cost - Operations): improve fuel efficiency, optimize crew scheduling",
          "Category 4 (Cost - Fleet): renegotiate aircraft leases, right-size fleet to demand",
        ],
        answer: "Four clear categories, each with concrete ideas — far stronger than a flat list of 8 random ideas.",
      },
      commonTrap: "Jumping straight into listing ideas without first establishing categories, resulting in ideas that cluster unevenly and miss whole areas of the problem.",
      yourTurn: {
        prompt: "Should you name your idea CATEGORIES before or after generating specific ideas?",
        kind: "short-answer",
        answer: "before",
        explanation: "Category-first brainstorming establishes structure before diving into specifics.",
      },
    },
    questions: [
      sq({
        skillId: "category-first-brainstorming",
        level: 2,
        kind: "select-all",
        prompt: "For 'How could Starbucks increase revenue?', which of these are usable top-level CATEGORIES (not specific ideas)? Select all that apply.",
        options: opts("Pricing strategy", "New products", "Add oat milk as a free option", "Store footprint / new locations"),
        answer: ["a", "b", "d"],
        steps: ["Pricing, new products, and store footprint are categories.", "'Add oat milk as a free option' is a SPECIFIC idea, not a category — it belongs inside the 'new products' or 'customer experience' category."],
        mistakeType: "Structure",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "idea-quality-vs-quantity",
    code: "Q.2",
    name: "Idea Quality vs. Quantity — and Prioritizing After Brainstorming",
    moduleId: M,
    categoryId: "m16-brainstorm",
    summary: "Generating many ideas is only half the task — the other half is identifying which 2-3 are actually worth pursuing.",
    lesson: {
      whatIsIt: "After brainstorming broadly, the final step is prioritizing: selecting the strongest few ideas based on estimated impact and feasibility, and explaining why.",
      whyItMatters: "A candidate who generates 10 ideas but can't say which matter most looks less sharp than one who generates 6 ideas and clearly ranks the top 2.",
      formula: "Brainstorm broadly (categories → ideas) → then prioritize by Impact × Feasibility",
      workedExample: {
        setup: "Of these 3 ideas to reduce hospital wait times — (1) hire more triage nurses, (2) redesign the waiting room furniture, (3) implement a digital pre-check-in system — which would you prioritize?",
        steps: [
          "Hiring more triage nurses: high impact, but slow and costly to implement.",
          "Redesigning furniture: low impact on actual wait time, mostly cosmetic.",
          "Digital pre-check-in: high impact (removes real bottleneck time) and relatively fast/cheap to implement.",
        ],
        answer: "Prioritize digital pre-check-in first — strong impact-to-effort ratio — while noting hiring more nurses as a longer-term complement.",
      },
      commonTrap: "Treating all brainstormed ideas as equally worth pursuing instead of ranking them by impact and feasibility.",
      yourTurn: {
        prompt: "Should every brainstormed idea receive equal priority in your final recommendation?",
        kind: "short-answer",
        answer: "no",
        explanation: "The strongest answers explicitly rank ideas by impact and feasibility rather than treating them all equally.",
      },
    },
    questions: [
      sq({
        skillId: "idea-quality-vs-quantity",
        level: 3,
        kind: "multiple-choice",
        prompt: "Which pair of criteria is most standard for prioritizing brainstormed ideas?",
        options: opts("Impact and feasibility", "Alphabetical order and length", "Which idea was thought of first", "Which idea sounds the most impressive"),
        answer: "a",
        steps: ["Impact (how much would this move the needle) and feasibility (how realistic/fast to implement) is the standard prioritization lens."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
];
