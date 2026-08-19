import { Skill } from "../types";
import { sq, opts } from "./qHelpers";

const M = "m4";

export const M4_SKILLS: Skill[] = [
  {
    id: "segmentation-dimensions",
    code: "E.1",
    name: "Customer Segmentation Dimensions",
    moduleId: M,
    categoryId: "m4-dimensions",
    summary: "The full toolkit of ways to slice a customer base: type, age, income, geography, product, channel, use case, frequency, profitability, price sensitivity, behavior, needs, B2B vs B2C.",
    lesson: {
      whatIsIt: "Segmentation means splitting a total customer base into meaningful subgroups so you can analyze or target them differently, instead of treating 'the customer' as one monolithic block.",
      whyItMatters: "A blended, company-wide average almost always hides the real story — segmentation is how you find it.",
      formula: "Common dimensions: demographic (age, income), geographic, behavioral (frequency, usage), needs-based, value-based (profitability), channel, B2B vs B2C.",
      workedExample: {
        setup: "A retailer's overall customer satisfaction is flat at 75%. How would you segment to investigate further?",
        steps: [
          "By geography: are certain regions dragging the average down?",
          "By channel: is online satisfaction different from in-store?",
          "By frequency: are first-time customers less satisfied than repeat customers?",
        ],
        answer: "Segmenting along geography, channel, and frequency reveals which subgroup is actually driving the flat overall score.",
      },
      commonTrap: "Picking a segmentation dimension at random instead of choosing the one most likely to explain the specific business question.",
      yourTurn: {
        prompt: "A subscription business wants to know why churn is rising. Which segmentation dimension is most directly useful: customer age, or tenure (how long they've been a customer)?",
        kind: "short-answer",
        answer: "tenure",
        explanation: "Churn is fundamentally about the customer relationship lifecycle, so tenure segments (new vs. long-standing customers) are usually more directly diagnostic than age.",
      },
    },
    questions: [
      sq({
        skillId: "segmentation-dimensions",
        level: 2,
        kind: "select-all",
        prompt: "A grocery chain wants to understand why average basket size varies. Which of these are valid segmentation dimensions to investigate? Select all that apply.",
        options: opts("Store geography (urban vs. suburban)", "Day of week", "Customer income bracket", "The CEO's tenure"),
        answer: ["a", "b", "c"],
        steps: ["Geography, day of week, and income are all plausible drivers of basket size variation.", "CEO tenure has no direct link to individual purchase behavior."],
        mistakeType: "Structure",
      }),
      sq({
        skillId: "segmentation-dimensions",
        level: 3,
        kind: "multiple-choice",
        prompt: "A B2B software company wants to segment customers by how likely they are to churn. Which dimension is most useful?",
        options: opts("Usage frequency / product engagement", "Company logo color", "Founding year of the client company", "Office building square footage"),
        answer: "a",
        steps: ["Behavioral data (usage/engagement) is the strongest predictor of churn risk in most B2B SaaS contexts — disengaged users churn."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "customer-product-channel-mix",
    code: "E.2",
    name: "Customer, Product, Channel & Payer Mix",
    moduleId: M,
    categoryId: "m4-mix",
    summary: "How the COMPOSITION of sales across customers, products, channels, or payers shifts blended results.",
    lesson: {
      whatIsIt: "'Mix' refers to the relative proportions of different customers, products, channels, or payers that make up a company's total sales. A shift in mix changes blended averages even if nothing about the individual pieces changed.",
      whyItMatters: "Diagnosing 'why did average X change' often comes down to 'did the MIX change' rather than any individual price, cost, or behavior.",
      formula: "Blended Metric = Σ(segment weight × segment value)",
      workedExample: {
        setup: "A hospital's average revenue per patient rose even though prices didn't change. What's a mix-based explanation?",
        steps: [
          "Check the payer mix: did the share of higher-reimbursing insurance patients increase relative to lower-reimbursing ones?",
          "If so, the blended average rises purely from a shift toward higher-value payers, not from any price change.",
        ],
        answer: "A shift toward a higher-paying payer mix, with no underlying price change, can fully explain the rise.",
      },
      commonTrap: "Assuming a change in a blended average must reflect a change in the underlying prices or costs, rather than checking mix first.",
      yourTurn: {
        prompt: "If a retailer starts selling relatively more premium (higher-margin) products without changing any individual product's margin, what happens to the company's overall blended margin?",
        kind: "multiple-choice",
        options: [
          { id: "a", label: "It rises" },
          { id: "b", label: "It falls" },
          { id: "c", label: "It's unchanged" },
        ],
        answer: "a",
        explanation: "Selling relatively more of the higher-margin product pulls the blended average margin upward, purely from mix.",
      },
    },
    questions: [
      sq({
        skillId: "customer-product-channel-mix",
        level: 3,
        kind: "multiple-choice",
        prompt: "An airline's average fare per passenger rose 8%, but no individual ticket price changed. What's the most likely explanation?",
        options: opts(
          "The mix of passengers shifted toward higher-fare classes (e.g., more business class bookings)",
          "The airline added more routes",
          "Fuel costs increased",
          "Customer satisfaction improved"
        ),
        answer: "a",
        steps: ["With no individual price changes, a blended average can only move due to a shift in MIX — here, more passengers in higher fare classes."],
        mistakeType: "Interpretation",
      }),
      sq({
        skillId: "customer-product-channel-mix",
        level: 3,
        kind: "short-answer",
        prompt: "Define 'payer mix' in the context of a healthcare business.",
        answer: ["mix of insurance types", "proportion of patients by payer type", "distribution across medicare/medicaid/private insurance"],
        steps: ["Payer mix refers to the proportion of a healthcare provider's revenue or patients that come from each type of payer — e.g., Medicare, Medicaid, private insurance, self-pay — since reimbursement rates differ widely by payer."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "mix-effect-on-averages",
    code: "E.3",
    name: "Diagnosing Mix Effects in Case Data",
    moduleId: M,
    categoryId: "m4-mix",
    summary: "A structured method to test whether a change in an average metric is a real change or a mix illusion.",
    lesson: {
      whatIsIt: "When a blended metric changes, you should test whether it's driven by (1) a genuine change within segments, or (2) a shift in the WEIGHT of each segment (mix), before drawing conclusions.",
      whyItMatters: "Recommending a fix for a 'real' problem that's actually just a mix shift wastes the client's time and money.",
      formula: "Compare segment-level values across two periods AND segment weights across two periods, separately.",
      workedExample: {
        setup: "A retailer's average order value fell from $60 to $54. In-store AOV stayed at $70 both periods; online AOV stayed at $40 both periods. What changed?",
        steps: [
          "Since neither segment's own AOV changed, the drop must be a mix effect.",
          "The share of online orders (lower AOV) must have increased relative to in-store.",
        ],
        answer: "The blended AOV fell purely because a larger share of orders shifted to the lower-AOV online channel — not because either channel got worse.",
      },
      commonTrap: "Recommending 'increase order value' initiatives within each channel, when the real driver is a channel-mix shift that needs a different response.",
      yourTurn: {
        prompt: "If a company's blended metric changes but every individual segment's value is unchanged, what must have changed?",
        kind: "short-answer",
        answer: "the mix / segment weights",
        explanation: "If no segment's own value changed, the only remaining explanation is a shift in the relative weight (mix) of the segments.",
      },
    },
    questions: [
      sq({
        skillId: "mix-effect-on-averages",
        level: 4,
        kind: "table-interpretation",
        prompt: "Using the table, is the falling blended margin driven by a real margin decline within segments, a mix shift, or both?",
        table: {
          columns: ["Segment", "2023 Margin", "2024 Margin", "2023 Share of Revenue", "2024 Share of Revenue"],
          rows: [
            ["Premium", "35%", "35%", "50%", "30%"],
            ["Value", "15%", "15%", "50%", "70%"],
          ],
        },
        options: opts("Pure mix shift — no segment margin changed", "Pure margin decline — mix is unchanged", "Both mix shift and margin decline", "Neither — data is inconclusive"),
        answer: "a",
        steps: ["Each segment's own margin (35% and 15%) is identical across both years.", "Only the REVENUE SHARE shifted — Value grew from 50% to 70% of revenue, pulling the blended average down.", "This is a pure mix effect."],
        mistakeType: "Interpretation",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "b2b-vs-b2c",
    code: "E.4",
    name: "B2B vs. B2C Business Dynamics",
    moduleId: M,
    categoryId: "m4-dimensions",
    summary: "How selling to businesses differs structurally from selling to consumers.",
    lesson: {
      whatIsIt: "B2B (business-to-business) companies sell to other organizations, typically with fewer, larger, more complex deals. B2C (business-to-consumer) companies sell to individual consumers, typically with many small, simpler transactions.",
      whyItMatters: "Sales cycles, decision-makers, pricing, and growth levers are fundamentally different — a case's recommendations should reflect which model applies.",
      formula: "B2B: fewer/larger deals, longer sales cycles, relationship-driven. B2C: high volume, shorter cycles, brand/marketing-driven.",
      workedExample: {
        setup: "A company is deciding how to grow revenue. It sells enterprise software to Fortune 500 companies. Is a mass-market TV ad campaign or a dedicated enterprise sales team more likely to work?",
        steps: [
          "Fortune 500 clients represent a small number of high-value accounts with complex, multi-stakeholder buying decisions.",
          "A dedicated enterprise sales team can navigate that complexity; a TV ad campaign is built for high-volume consumer awareness, not enterprise deal-closing.",
        ],
        answer: "A dedicated enterprise sales team is far more appropriate for this B2B context.",
      },
      commonTrap: "Applying B2C growth playbooks (mass advertising, low prices, impulse purchase tactics) to a B2B business, or vice versa.",
      yourTurn: {
        prompt: "Which is more typical of a B2C business: a 12-month multi-stakeholder sales cycle, or an impulse purchase decided in minutes?",
        kind: "short-answer",
        answer: "impulse purchase",
        explanation: "B2C purchases are typically fast, individual decisions; long multi-stakeholder cycles are characteristic of B2B.",
      },
    },
    questions: [
      sq({
        skillId: "b2b-vs-b2c",
        level: 2,
        kind: "multiple-choice",
        prompt: "Which growth lever is typically MORE effective for a B2B company than a mass-market B2C company?",
        options: opts("Dedicated account management and relationship-based upselling", "National television advertising", "Impulse-buy checkout displays", "Influencer marketing"),
        answer: "a",
        steps: ["B2B relationships are typically concentrated among fewer, higher-value accounts, making dedicated account management far more efficient than mass marketing tactics designed for high-volume consumer audiences."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
];
