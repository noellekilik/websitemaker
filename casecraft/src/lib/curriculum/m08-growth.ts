import { Skill } from "../types";
import { sq, opts } from "./qHelpers";

const M = "m8";

export const M8_SKILLS: Skill[] = [
  {
    id: "growth-matrix",
    code: "I.1",
    name: "The Growth Matrix: Current/New Customers × Current/New Products",
    moduleId: M,
    categoryId: "m8-growth",
    summary: "A 2x2 framework for organizing every growth strategy: existing vs. new customers, existing vs. new products.",
    lesson: {
      whatIsIt: "Growth strategies can be organized into four quadrants: (1) existing customers + existing products = penetration, (2) existing customers + new products = product development, (3) new customers + existing products = market development, (4) new customers + new products = diversification.",
      whyItMatters: "This matrix ensures a growth brainstorm is MECE across the two most fundamental growth questions: WHO are we selling to, and WHAT are we selling.",
      formula: "Penetration | Product Development | Market Development | Diversification",
      workedExample: {
        setup: "A meal-kit company wants to grow. Give one idea per quadrant.",
        steps: [
          "Penetration: increase order frequency among current subscribers",
          "Product development: launch a new premium meal line for current subscribers",
          "Market development: expand into a new geographic region with the same meal kits",
          "Diversification: launch a completely new product (e.g., kitchen equipment) for new customer segments",
        ],
        answer: "Four distinct strategies, one per quadrant, ensuring full MECE coverage of the growth space.",
      },
      commonTrap: "Generating several ideas that all fall into the same quadrant (e.g., all 'new products') while ignoring the other three.",
      yourTurn: {
        prompt: "Selling an existing product to a brand-new customer segment is which quadrant: penetration, or market development?",
        kind: "short-answer",
        answer: "market development",
        explanation: "Existing product + new customers = market development.",
      },
    },
    questions: [
      sq({
        skillId: "growth-matrix",
        level: 2,
        kind: "matching",
        prompt: "Match each growth idea to its quadrant.",
        matchPairs: [
          { left: "Increase usage frequency among existing customers", right: "Penetration" },
          { left: "Launch a new SKU for existing customers", right: "Product Development" },
          { left: "Expand the same product into a new country", right: "Market Development" },
          { left: "Acquire an unrelated business in a new category and customer base", right: "Diversification" },
        ],
        answer: {
          "Increase usage frequency among existing customers": "Penetration",
          "Launch a new SKU for existing customers": "Product Development",
          "Expand the same product into a new country": "Market Development",
          "Acquire an unrelated business in a new category and customer base": "Diversification",
        },
        steps: ["Each idea maps to exactly one quadrant based on whether it targets new/existing customers and new/existing products."],
        mistakeType: "Structure",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "growth-levers-detailed",
    code: "I.2",
    name: "Growth Levers: Retention, Frequency, Pricing, Cross-Sell, Channels & More",
    moduleId: M,
    categoryId: "m8-growth",
    summary: "A detailed inventory of growth levers to draw on when structuring a growth case.",
    lesson: {
      whatIsIt: "Beyond the 2x2 matrix, growth levers include: retention, purchase frequency, pricing, cross-sell, upsell, new channels, new segments, new geography, new products, and partnerships.",
      whyItMatters: "Having this list memorized lets you generate a comprehensive, structured brainstorm quickly under time pressure.",
      formula: "Retention • Frequency • Pricing • Cross-sell • Upsell • New Channels • New Segments • New Geography • New Products • Partnerships",
      workedExample: {
        setup: "A bank wants to grow revenue from existing checking account customers. Which 2 levers are most directly relevant?",
        steps: [
          "Cross-sell: offer these customers a credit card or savings product",
          "Upsell: move them to a premium account tier with more features/fees",
        ],
        answer: "Cross-sell and upsell are the most direct levers for growing revenue from an existing customer base.",
      },
      commonTrap: "Confusing cross-sell (selling a DIFFERENT product) with upsell (selling a BETTER version of the SAME product).",
      yourTurn: {
        prompt: "Selling a customer who bought a laptop an extended warranty is cross-sell or upsell?",
        kind: "short-answer",
        answer: "cross-sell",
        explanation: "A warranty is a different, complementary product — that's cross-selling. Upselling would be moving them to a pricier laptop model.",
      },
    },
    questions: [
      sq({
        skillId: "growth-levers-detailed",
        level: 2,
        kind: "multiple-choice",
        prompt: "A streaming service convinces a Basic-tier subscriber to switch to Premium. Is this cross-sell or upsell?",
        options: opts("Upsell", "Cross-sell", "Neither", "Both equally"),
        answer: "a",
        steps: ["Moving a customer to a higher tier of the SAME product line is the definition of upsell."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "cannibalization",
    code: "I.3",
    name: "Cannibalization",
    moduleId: M,
    categoryId: "m8-growth",
    summary: "When a new product, channel, or market steals sales from a company's own existing offerings.",
    lesson: {
      whatIsIt: "Cannibalization occurs when a new offering (product, channel, or store) takes sales away from the company's OWN existing offerings, rather than generating fully new revenue.",
      whyItMatters: "Ignoring cannibalization causes you to overstate the true incremental benefit of a growth initiative.",
      formula: "Net Incremental Revenue = New Revenue − Cannibalized Revenue from existing offerings",
      workedExample: {
        setup: "A retailer opens a new store 2 miles from an existing one. New store generates $3M/year, but the existing store's sales fall $1M/year. What is the true incremental revenue?",
        steps: ["Net Incremental = $3M − $1M"],
        answer: "$2M — not the full $3M",
      },
      commonTrap: "Reporting the gross revenue of a new initiative as if it were all incremental, without netting out cannibalization of existing offerings.",
      yourTurn: {
        prompt: "A new product generates $5M but takes $2M from an existing product. What is net incremental revenue?",
        kind: "dollar",
        answer: 3000000,
        explanation: "$5M - $2M = $3M net incremental.",
      },
    },
    questions: [
      sq({
        skillId: "cannibalization",
        level: 3,
        kind: "multiple-choice",
        prompt: "A grocery chain wants to launch an online delivery option. What's the key cannibalization question to ask?",
        options: opts(
          "How much of the online delivery revenue will come from customers who would have shopped in-store anyway, versus truly new demand?",
          "How many delivery drivers will be needed?",
          "What color should the delivery vans be?",
          "How fast can deliveries be made?"
        ),
        answer: "a",
        steps: ["The core cannibalization question is always: how much of this 'new' revenue is actually just shifted from an existing channel?"],
        mistakeType: "Structure",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "organic-vs-inorganic",
    code: "I.4",
    name: "Organic vs. Inorganic Growth",
    moduleId: M,
    categoryId: "m8-growth",
    summary: "Growing by building internally (organic) versus growing by buying or partnering externally (inorganic).",
    lesson: {
      whatIsIt: "Organic growth comes from a company's own internal operations (more sales, new internally-developed products). Inorganic growth comes from external transactions — acquisitions, mergers, or partnerships.",
      whyItMatters: "The two paths differ enormously in speed, risk, cost, and control — a case's recommendation should weigh these tradeoffs explicitly.",
      formula: "Organic: slower, lower risk, full control, cheaper. Inorganic: faster, higher risk (integration), less control, requires capital.",
      workedExample: {
        setup: "A company wants to enter a new country within 6 months. Is organic or inorganic growth more feasible?",
        steps: [
          "Building local operations, hiring, and building brand awareness organically typically takes years.",
          "Acquiring an existing local player provides an instant local presence, customer base, and operational infrastructure.",
        ],
        answer: "Inorganic growth (acquisition) is far more feasible on a 6-month timeline.",
      },
      commonTrap: "Recommending organic growth for a time-constrained situation without acknowledging the speed tradeoff versus M&A or partnerships.",
      yourTurn: {
        prompt: "Building a new factory from scratch is organic or inorganic growth?",
        kind: "short-answer",
        answer: "organic",
        explanation: "Building internal capacity from scratch is organic growth; acquiring an existing factory would be inorganic.",
      },
    },
    questions: [
      sq({
        skillId: "organic-vs-inorganic",
        level: 2,
        kind: "select-all",
        prompt: "Which of these are examples of inorganic growth? Select all that apply.",
        options: opts("Acquiring a competitor", "Forming a joint venture with a local partner", "Hiring an internal sales team to grow revenue", "Merging with another company"),
        answer: ["a", "b", "d"],
        steps: ["Acquisitions, joint ventures, and mergers are all inorganic (external transaction-based) growth.", "Hiring an internal sales team is organic growth."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "partnerships-and-acquisitions",
    code: "I.5",
    name: "Partnerships & Acquisitions as Growth Tools",
    moduleId: M,
    categoryId: "m8-growth",
    summary: "When a partnership is a better growth tool than an outright acquisition, and vice versa.",
    lesson: {
      whatIsIt: "A partnership shares resources or access with another company while both remain independent. An acquisition means buying full (or majority) ownership and control of another company.",
      whyItMatters: "Partnerships are faster, cheaper, and reversible; acquisitions are slower, more expensive, but provide full control and integration.",
      formula: "Partnership: low cost, low control, reversible. Acquisition: high cost, full control, hard to reverse.",
      workedExample: {
        setup: "A US retailer wants to test a new market in Southeast Asia before committing significant capital. Partnership or acquisition?",
        steps: [
          "A local partnership (e.g., distribution agreement) lets the retailer test demand with minimal upfront investment.",
          "If successful, it could later consider a full acquisition or deeper investment.",
        ],
        answer: "Partnership is the lower-risk way to test the market first.",
      },
      commonTrap: "Recommending a full acquisition for a low-confidence, exploratory move when a partnership would achieve the learning objective at much lower risk.",
      yourTurn: {
        prompt: "Which offers more control over operations: a partnership, or a full acquisition?",
        kind: "short-answer",
        answer: "acquisition",
        explanation: "Full ownership through acquisition provides much greater operational control than a partnership.",
      },
    },
    questions: [
      sq({
        skillId: "partnerships-and-acquisitions",
        level: 3,
        kind: "multiple-choice",
        prompt: "A company is confident about a new market and wants full control plus long-term integration. Which is more appropriate?",
        options: opts("Acquisition", "Partnership", "Neither — organic only", "It doesn't matter"),
        answer: "a",
        steps: ["High confidence plus a desire for full control and integration favors acquisition over a partnership."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
];
