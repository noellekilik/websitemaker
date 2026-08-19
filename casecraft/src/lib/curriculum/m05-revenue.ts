import { Skill } from "../types";
import { sq, opts } from "./qHelpers";

const M = "m5";

export const M5_SKILLS: Skill[] = [
  {
    id: "revenue-growth-levers",
    code: "F.1",
    name: "Revenue Growth Levers",
    moduleId: M,
    categoryId: "m5-levers",
    summary: "The full menu of ways a company can grow revenue: more customers, more frequency, more per purchase, higher prices, and more.",
    lesson: {
      whatIsIt: "Since Revenue = Price × Volume, and Volume itself breaks into (# customers × purchase frequency × units per purchase), every revenue growth idea is really a lever on one of these underlying components.",
      whyItMatters: "Growth cases ask you to brainstorm ideas — having a mental checklist of levers ensures you're MECE instead of listing random ideas.",
      formula: "Revenue Levers: ↑customers, ↑frequency, ↑units/purchase, ↑price, ↑retention, cross-sell, upsell, ↑conversion, new segments, new geographies, new channels",
      workedExample: {
        setup: "A coffee shop wants to grow revenue. List 3 levers and one idea for each.",
        steps: [
          "More customers: run a local marketing campaign",
          "More frequency: launch a loyalty punch-card program",
          "Higher price/unit: introduce a premium seasonal drink line",
        ],
        answer: "Ideas mapped cleanly to distinct levers avoid overlap and show structured thinking.",
      },
      commonTrap: "Listing 5 ideas that are all really the same lever (e.g., five different 'get more customers' ideas) instead of covering distinct levers.",
      yourTurn: {
        prompt: "Which lever does 'upsell existing customers to a premium tier' primarily target: number of customers, or units/value per purchase?",
        kind: "short-answer",
        answer: "units/value per purchase",
        explanation: "Upselling increases the value captured per existing customer, not the number of customers.",
      },
    },
    questions: [
      sq({
        skillId: "revenue-growth-levers",
        level: 2,
        kind: "matching",
        prompt: "Match each growth idea to its primary lever.",
        matchPairs: [
          { left: "Referral discount program", right: "More customers" },
          { left: "Weekly email reminding customers to reorder", right: "More frequency" },
          { left: "Bundle deal encouraging a bigger cart", right: "Units per purchase" },
          { left: "Premium price tier launch", right: "Higher price" },
        ],
        answer: {
          "Referral discount program": "More customers",
          "Weekly email reminding customers to reorder": "More frequency",
          "Bundle deal encouraging a bigger cart": "Units per purchase",
          "Premium price tier launch": "Higher price",
        },
        steps: ["Each classic growth tactic maps cleanly to one of the underlying revenue components."],
        mistakeType: "Structure",
      }),
      sq({
        skillId: "revenue-growth-levers",
        level: 3,
        kind: "select-all",
        prompt: "A subscription box company wants to grow revenue. Which of these are DISTINCT levers (i.e., not duplicates of each other)? Select all that apply.",
        options: opts("Reduce churn to increase average customer lifetime", "Launch a referral program to add new customers", "Enter a new international market", "Run a slightly different version of the same discount promo"),
        answer: ["a", "b", "c"],
        steps: ["Reducing churn, adding new customers, and entering a new market are three genuinely distinct levers.", "Running a 'slightly different' version of the same promo is really just a variation of the same underlying idea, not a new lever."],
        mistakeType: "Structure",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "traffic-conversion-basket",
    code: "F.2",
    name: "Traffic × Conversion × Basket Size",
    moduleId: M,
    categoryId: "m5-levers",
    summary: "The classic retail/e-commerce revenue decomposition.",
    lesson: {
      whatIsIt: "For a store or website, Revenue can be broken into: (# visitors) × (% who buy, i.e. conversion rate) × (average amount spent per purchase, i.e. basket size).",
      whyItMatters: "This decomposition instantly tells you WHERE a revenue problem lives — is it a traffic problem, a conversion problem, or a basket-size problem?",
      formula: "Revenue = Traffic × Conversion Rate × Average Basket Size",
      workedExample: {
        setup: "A website gets 100,000 visitors/month, converts 2% of them, with an average order of $50. What is monthly revenue?",
        steps: ["Buyers = 100,000 × 2% = 2,000", "Revenue = 2,000 × $50"],
        answer: "$100,000",
      },
      commonTrap: "Recommending 'drive more traffic' when the real problem is a low conversion rate — more traffic won't fix a broken checkout flow.",
      yourTurn: {
        prompt: "A store gets 5,000 visitors, converts at 4%, with a $40 average basket. What is revenue?",
        kind: "dollar",
        answer: 8000,
        explanation: "5,000 × 4% = 200 buyers; 200 × $40 = $8,000.",
      },
    },
    questions: [
      sq({
        skillId: "traffic-conversion-basket",
        level: 3,
        kind: "multiple-choice",
        prompt: "An e-commerce site's revenue fell even though traffic rose 20%. Which of these is the most useful next question?",
        options: opts(
          "Did conversion rate or average basket size fall enough to offset the traffic gain?",
          "How many employees does the marketing team have?",
          "What is the company's stock price?",
          "How old is the CEO?"
        ),
        answer: "a",
        steps: ["Since Revenue = Traffic × Conversion × Basket Size, if traffic rose but revenue fell, one or both of the other two factors must have fallen even more."],
        mistakeType: "Structure",
      }),
      sq({
        skillId: "traffic-conversion-basket",
        level: 4,
        kind: "numeric",
        prompt: "A site had 200,000 visitors, 3% conversion, and $60 basket size last month, generating revenue. This month, traffic rose to 220,000 but conversion fell to 2.5%, with basket size unchanged. What is this month's revenue?",
        answer: 330000,
        steps: ["Buyers = 220,000 × 2.5% = 5,500.", "Revenue = 5,500 × $60 = $330,000.", "(Last month's revenue was 200,000×3%×$60 = $360,000 — revenue fell despite higher traffic.)"],
        trap: "Assuming rising traffic automatically means rising revenue without checking the other two factors.",
        mistakeType: "Interpretation",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "channel-distribution-expansion",
    code: "F.3",
    name: "Channel & Distribution Expansion",
    moduleId: M,
    categoryId: "m5-levers",
    summary: "Growing revenue by reaching customers through new places they can buy.",
    lesson: {
      whatIsIt: "Distribution/channel expansion means making a product available through new sales channels — e.g., moving from direct-only sales to also selling through retailers, marketplaces, or wholesalers.",
      whyItMatters: "Adding channels can unlock entirely new customer segments without needing to invent a new product.",
      formula: "New Channel Revenue Potential ≈ Channel Reach × Applicable Conversion × Price (net of channel margin/fees)",
      workedExample: {
        setup: "A DTC (direct-to-consumer) skincare brand is considering also selling through a major retailer. What must it weigh?",
        steps: [
          "Upside: access to the retailer's much larger existing customer base",
          "Cost: retailer typically takes a margin (e.g., 30-50%), reducing per-unit profit",
          "Risk: potential cannibalization of higher-margin DTC sales",
        ],
        answer: "Channel expansion can grow revenue but usually reduces margin per unit and risks some cannibalization of existing channels.",
      },
      commonTrap: "Treating new-channel revenue as pure incremental upside without netting out channel margin costs or cannibalization of existing sales.",
      yourTurn: {
        prompt: "True or false: revenue from a new distribution channel is always 100% incremental to the business.",
        kind: "short-answer",
        answer: "false",
        explanation: "Some of the new channel's sales may cannibalize existing channels rather than being fully incremental.",
      },
    },
    questions: [
      sq({
        skillId: "channel-distribution-expansion",
        level: 3,
        kind: "multiple-choice",
        prompt: "A brand currently sells only online. It's considering adding retail stores. What is the MOST important first question?",
        options: opts(
          "How much of the new retail revenue would simply cannibalize existing online sales, versus being truly incremental?",
          "What color should the store signage be?",
          "How many employees work at headquarters?",
          "What is the company's founding year?"
        ),
        answer: "a",
        steps: ["Before valuing a new channel, you must estimate the net INCREMENTAL revenue, not the gross revenue the channel could generate — cannibalization matters enormously."],
        mistakeType: "Structure",
      }),
    ],
    generatorIds: [],
  },
];
