import { Skill } from "../types";
import { sq, opts } from "./qHelpers";

const M = "m9";

export const M9_SKILLS: Skill[] = [
  {
    id: "four-questions-framework",
    code: "J.1",
    name: "The Four Market Entry Questions",
    moduleId: M,
    categoryId: "m9-entry",
    summary: "Is the market attractive? Can we win? Will the economics work? Can we execute? The core structure for any entry or expansion case.",
    lesson: {
      whatIsIt: "Every market entry case can be organized around four questions: (1) Is the market attractive (size, growth, competitive intensity)? (2) Can we win (right to win, capabilities, differentiation)? (3) Will the economics work (entry costs, ongoing economics, payback)? (4) Can we execute (operational, regulatory, timeline feasibility)?",
      whyItMatters: "This structure is MECE and lets you organize a huge amount of case information without getting lost.",
      formula: "Attractive? → Can We Win? → Economics Work? → Can We Execute?",
      workedExample: {
        setup: "A US retailer is considering entering the Brazilian market. Sketch one question under each of the four buckets.",
        steps: [
          "Attractive: How big and how fast-growing is the Brazilian market for this category?",
          "Can we win: Does the retailer have a differentiated value proposition versus local players?",
          "Economics: What are the upfront investment and expected payback period?",
          "Execute: Are there regulatory, logistical, or talent barriers to entry?",
        ],
        answer: "One clear, distinct question under each of the four pillars.",
      },
      commonTrap: "Only evaluating market attractiveness (size/growth) and skipping the 'can we win' and 'can we execute' questions entirely.",
      yourTurn: {
        prompt: "Assessing whether a company has the right brand, capabilities, and differentiation to succeed against local competitors falls under which of the four questions?",
        kind: "short-answer",
        answer: "can we win",
        explanation: "This is the 'right to win' question — do we have what it takes to compete successfully.",
      },
    },
    questions: [
      sq({
        skillId: "four-questions-framework",
        level: 2,
        kind: "matching",
        prompt: "Match each sub-question to its pillar of the four-question framework.",
        matchPairs: [
          { left: "How large and fast-growing is the target market?", right: "Is it attractive?" },
          { left: "Do we have a differentiated advantage over local incumbents?", right: "Can we win?" },
          { left: "What's the payback period on entry investment?", right: "Will the economics work?" },
          { left: "Do we have the regulatory approvals and supply chain needed?", right: "Can we execute?" },
        ],
        answer: {
          "How large and fast-growing is the target market?": "Is it attractive?",
          "Do we have a differentiated advantage over local incumbents?": "Can we win?",
          "What's the payback period on entry investment?": "Will the economics work?",
          "Do we have the regulatory approvals and supply chain needed?": "Can we execute?",
        },
        steps: ["Each question maps to exactly one of the four pillars."],
        mistakeType: "Structure",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "entry-mode-options",
    code: "J.2",
    name: "Entry Mode Options",
    moduleId: M,
    categoryId: "m9-entry",
    summary: "The menu of HOW to enter a new market: build, buy, partner, joint venture, or pilot.",
    lesson: {
      whatIsIt: "Once a company decides to enter a market, it must choose HOW: build from scratch (organic), acquire a local player, form a joint venture, license/franchise, or run a small pilot first.",
      whyItMatters: "The right entry mode depends on speed needs, risk tolerance, capital availability, and local regulatory requirements.",
      formula: "Build vs. Buy vs. Joint Venture vs. Licensing/Franchise vs. Pilot",
      workedExample: {
        setup: "A company wants to enter a market with strict foreign-ownership regulations. What entry mode is likely required?",
        steps: [
          "If regulation caps or restricts full foreign ownership, a wholly-owned build or acquisition may be legally infeasible.",
          "A joint venture with a local partner is often the required (or most practical) entry mode in such cases.",
        ],
        answer: "A joint venture is likely the most viable option given the regulatory constraint.",
      },
      commonTrap: "Recommending a full acquisition without checking whether local foreign-ownership regulations even permit it.",
      yourTurn: {
        prompt: "Which entry mode involves testing a market with minimal upfront commitment before a larger rollout: joint venture, or pilot entry?",
        kind: "short-answer",
        answer: "pilot entry",
        explanation: "A pilot is specifically a small-scale test before committing to a larger investment.",
      },
    },
    questions: [
      sq({
        skillId: "entry-mode-options",
        level: 3,
        kind: "multiple-choice",
        prompt: "A company has strong capital but limited local market knowledge and wants speed. What entry mode best balances these factors?",
        options: opts(
          "Acquiring an established local player",
          "Building entirely from scratch with no local hires",
          "Doing nothing and waiting",
          "A 1-year pilot with no local partner"
        ),
        answer: "a",
        steps: ["Acquisition provides instant local market knowledge, existing infrastructure, and speed — well matched to a capital-rich, knowledge-poor, speed-focused entrant."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "regulation-localization",
    code: "J.3",
    name: "Regulation & Localization",
    moduleId: M,
    categoryId: "m9-entry",
    summary: "How local rules, culture, and preferences shape whether and how a company can enter a market.",
    lesson: {
      whatIsIt: "Regulation covers legal/compliance requirements (licensing, foreign ownership caps, tariffs, data rules). Localization covers adapting the product, pricing, or marketing to fit local culture, language, and preferences.",
      whyItMatters: "Ignoring either can sink an otherwise financially attractive entry — many market entry failures are regulatory or cultural, not economic.",
      formula: "Regulation: licensing, ownership caps, tariffs, data/privacy law. Localization: product fit, pricing, marketing, language.",
      workedExample: {
        setup: "A US fast-food chain enters a new country where beef is culturally avoided by a large share of the population. What must it do?",
        steps: [
          "Localize the menu significantly (e.g., offer chicken, plant-based, or regionally preferred proteins as the primary options).",
          "A menu that ignores local dietary norms will likely underperform regardless of brand strength.",
        ],
        answer: "Significant menu localization is required for the entry to succeed.",
      },
      commonTrap: "Assuming a product that works in the home market will work identically abroad without any localization.",
      yourTurn: {
        prompt: "A tariff on imported goods is a regulatory or localization consideration?",
        kind: "short-answer",
        answer: "regulatory",
        explanation: "Tariffs are a government-imposed legal/trade cost — a regulatory consideration.",
      },
    },
    questions: [
      sq({
        skillId: "regulation-localization",
        level: 2,
        kind: "select-all",
        prompt: "Which of these are regulatory (not localization) considerations for market entry? Select all that apply.",
        options: opts("Foreign ownership caps", "Import tariffs", "Local language marketing", "Data privacy law compliance"),
        answer: ["a", "b", "d"],
        steps: ["Ownership caps, tariffs, and data privacy law are all legal/regulatory matters.", "Local language marketing is a localization matter, not regulation."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "currency-and-supply-chain-risk",
    code: "J.4",
    name: "Currency Risk & Supply Chain Considerations",
    moduleId: M,
    categoryId: "m9-entry",
    summary: "How exchange rate exposure and supply chain distance affect the economics of international expansion.",
    lesson: {
      whatIsIt: "Currency risk is the exposure a company has to exchange rate fluctuations when costs and revenues are in different currencies. Supply chain considerations cover how goods get produced and delivered across borders — distance, lead time, and tariff exposure.",
      whyItMatters: "A profitable-looking deal in local currency can become unprofitable after currency conversion, and a long supply chain can add cost, delay, and risk.",
      formula: "Local Currency Profit × Exchange Rate = Home Currency Profit (which moves with FX rates)",
      workedExample: {
        setup: "A US company earns 100M in local currency profit in a country where 1 USD = 20 local currency units. If the local currency weakens to 1 USD = 25 units, what happens to USD profit?",
        steps: ["At 20:1 → $5M USD profit (100M / 20)", "At 25:1 → $4M USD profit (100M / 25)"],
        answer: "USD profit falls from $5M to $4M — a 20% decline purely from currency movement, with no change in local operations.",
      },
      commonTrap: "Evaluating an international opportunity purely in local currency terms without considering how FX movements affect the home-currency return.",
      yourTurn: {
        prompt: "If the local currency weakens against the home currency, does home-currency profit from local operations rise or fall (all else equal)?",
        kind: "short-answer",
        answer: "fall",
        explanation: "A weaker local currency converts to fewer units of the home currency.",
      },
    },
    questions: [
      sq({
        skillId: "currency-and-supply-chain-risk",
        level: 3,
        kind: "multiple-choice",
        prompt: "A company is deciding between sourcing from a nearby supplier at a higher price or a distant overseas supplier at a lower price. What's the most important additional factor to weigh?",
        options: opts(
          "Total landed cost including shipping, tariffs, lead time risk, and currency exposure — not just the unit price",
          "Only the sticker price per unit",
          "The supplier's company logo",
          "The distance in miles alone"
        ),
        answer: "a",
        steps: ["A lower unit price can be offset or reversed by shipping cost, tariffs, longer lead times (inventory risk), and currency exposure — always compare total landed cost."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
];
