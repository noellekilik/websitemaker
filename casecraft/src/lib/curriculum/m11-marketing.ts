import { Skill } from "../types";
import { sq, opts } from "./qHelpers";

const M = "m11";

export const M11_SKILLS: Skill[] = [
  {
    id: "cac-ltv-payback",
    code: "L.1",
    name: "CAC, LTV & CAC Payback",
    moduleId: M,
    categoryId: "m11-marketing",
    summary: "The three core marketing economics metrics: what it costs to get a customer, what they're worth, and how long it takes to earn that cost back.",
    lesson: {
      whatIsIt: "CAC (Customer Acquisition Cost) is the average cost to acquire one new customer. LTV (Lifetime Value) is the total profit a customer generates over their entire relationship with the company. CAC Payback is how long it takes for a customer's profit to repay their acquisition cost.",
      whyItMatters: "The LTV:CAC ratio is one of the most-watched health metrics in growth and marketing cases — it tells you whether marketing spend is actually value-creating.",
      formula: "CAC = Total Acquisition Spend / New Customers Acquired.  LTV = Avg. Annual Profit per Customer × Avg. Customer Lifetime (years).  CAC Payback = CAC / Annual Profit per Customer",
      workedExample: {
        setup: "A company spends $500,000 on marketing and acquires 5,000 new customers. Each customer generates $40/year in profit and stays 3 years on average. Find CAC, LTV, and the LTV:CAC ratio.",
        steps: [
          "CAC = $500,000 / 5,000 = $100",
          "LTV = $40/year × 3 years = $120",
          "LTV:CAC = $120 / $100 = 1.2",
        ],
        answer: "CAC = $100, LTV = $120, LTV:CAC = 1.2x (generally considered weak — healthy SaaS businesses target 3x or higher)",
      },
      commonTrap: "Computing LTV using REVENUE per customer instead of PROFIT per customer, which overstates true value creation.",
      yourTurn: {
        prompt: "A company spends $200,000 to acquire 1,000 customers. What is CAC?",
        kind: "dollar",
        answer: 200,
        explanation: "$200,000 / 1,000 = $200 CAC.",
      },
    },
    questions: [
      sq({
        skillId: "cac-ltv-payback",
        level: 3,
        kind: "numeric",
        prompt: "CAC is $150. A customer generates $25/month in profit. What is the CAC payback period, in months?",
        answer: 6,
        steps: ["CAC Payback = CAC / monthly profit = $150 / $25 = 6 months."],
        mistakeType: "Formula Selection",
      }),
      sq({
        skillId: "cac-ltv-payback",
        level: 4,
        kind: "multiple-choice",
        prompt: "A company has an LTV:CAC ratio of 1.5x. What does this suggest?",
        options: opts(
          "Marketing spend is barely value-creating and leaves little margin for other costs — likely needs improvement",
          "The business is extremely healthy and should scale marketing spend aggressively",
          "The company is losing money on every customer",
          "This ratio is meaningless without more context"
        ),
        answer: "a",
        steps: ["A 1.5x ratio means lifetime value only modestly exceeds acquisition cost — after accounting for other operating costs, there's little room for profit.", "Healthy consumer/SaaS businesses typically target 3x or higher."],
        mistakeType: "Interpretation",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "marketing-channel-metrics",
    code: "L.2",
    name: "CPA, CPL, Conversion Rate & ROAS",
    moduleId: M,
    categoryId: "m11-marketing",
    summary: "The channel-level metrics used to compare marketing channel performance.",
    lesson: {
      whatIsIt: "CPA (Cost Per Acquisition) is spend per converted customer. CPL (Cost Per Lead) is spend per lead generated (before conversion). Conversion Rate is the % of leads that become customers. ROAS (Return on Ad Spend) is revenue generated per dollar of ad spend.",
      whyItMatters: "These metrics let you compare very different marketing channels (search, social, TV) on a common, apples-to-apples basis.",
      formula: "CPA = Spend / Acquisitions.  CPL = Spend / Leads.  Conversion Rate = Acquisitions / Leads.  ROAS = Revenue / Ad Spend",
      workedExample: {
        setup: "A campaign spends $10,000, generates 2,000 leads, and converts 100 of them into customers who generate $50,000 in revenue. Find CPL, conversion rate, CPA, and ROAS.",
        steps: [
          "CPL = $10,000 / 2,000 = $5",
          "Conversion Rate = 100 / 2,000 = 5%",
          "CPA = $10,000 / 100 = $100",
          "ROAS = $50,000 / $10,000 = 5x",
        ],
        answer: "CPL $5, Conversion 5%, CPA $100, ROAS 5x",
      },
      commonTrap: "Confusing CPL (cost per lead) with CPA (cost per acquisition/customer) — a lead hasn't purchased yet.",
      yourTurn: {
        prompt: "A campaign spends $8,000 and generates $32,000 in revenue. What is ROAS?",
        kind: "numeric",
        answer: 4,
        explanation: "$32,000 / $8,000 = 4x ROAS.",
      },
    },
    questions: [
      sq({
        skillId: "marketing-channel-metrics",
        level: 3,
        kind: "numeric",
        prompt: "A channel generates 5,000 leads for $15,000 in spend, with a 4% conversion rate. What is the CPA?",
        answer: 75,
        steps: ["Acquisitions = 5,000 × 4% = 200.", "CPA = $15,000 / 200 = $75."],
        mistakeType: "Formula Selection",
      }),
      sq({
        skillId: "marketing-channel-metrics",
        level: 4,
        kind: "multiple-choice",
        prompt: "Channel A has ROAS of 6x but small volume (500 leads). Channel B has ROAS of 3x with large volume (20,000 leads). Which is more useful for deciding where to invest MORE marginal budget?",
        options: opts(
          "Depends on which channel has room to scale further at similar efficiency — pure ROAS alone doesn't tell you that",
          "Always Channel A because ROAS is higher",
          "Always Channel B because volume is higher",
          "ROAS and volume are irrelevant to this decision"
        ),
        answer: "a",
        steps: ["A higher ROAS channel that's already saturated may not absorb much more budget efficiently, while a lower-ROAS channel with more room to scale could be the better marginal investment — you need both efficiency AND scalability data."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "incrementality-cannibalization-marketing",
    code: "L.3",
    name: "Incrementality in Marketing",
    moduleId: M,
    categoryId: "m11-marketing",
    summary: "Whether marketing spend is driving genuinely NEW sales, or just capturing sales that would have happened anyway.",
    lesson: {
      whatIsIt: "Incrementality asks: of the sales attributed to a marketing channel, how many would NOT have happened without that spend? Non-incremental spend (e.g., targeting customers who would have bought anyway) is wasted budget.",
      whyItMatters: "Attribution models often overstate a channel's true impact — a rigorous marketing case questions whether attributed sales are truly incremental.",
      formula: "Incremental Sales = Sales with marketing − Sales that would have occurred without marketing (estimated via holdout tests)",
      workedExample: {
        setup: "A brand campaign is 'attributed' with $2M in sales. A holdout test (no ads shown to a similar group) shows that group still generated $1.7M in sales. What does this suggest?",
        steps: [
          "True incremental impact ≈ $2M − $1.7M = $0.3M",
          "Most of the attributed $2M would have happened anyway — the campaign's real incremental contribution is much smaller than the attribution model suggests.",
        ],
        answer: "Only about $0.3M of the $2M attributed sales was truly incremental.",
      },
      commonTrap: "Treating 100% of attributed sales as a marketing campaign's true impact without testing what would have happened anyway.",
      yourTurn: {
        prompt: "If a holdout (no-ad) group generates almost the same sales as the group shown ads, is the campaign highly incremental or not very incremental?",
        kind: "short-answer",
        answer: "not very incremental",
        explanation: "Little difference between the groups means the ads aren't driving much additional (incremental) sales.",
      },
    },
    questions: [
      sq({
        skillId: "incrementality-cannibalization-marketing",
        level: 4,
        kind: "multiple-choice",
        prompt: "A retargeting campaign shows ads only to people who already have items in their cart. Why might its 'attributed' sales overstate its true incremental impact?",
        options: opts(
          "Many of these customers likely would have completed the purchase anyway, without seeing the ad",
          "Retargeting never works",
          "The ad platform always undercounts sales",
          "Cart abandonment is unrelated to purchase intent"
        ),
        answer: "a",
        steps: ["Retargeting targets high-intent users who already showed strong purchase intent (an item in cart) — many would convert regardless, so attributed sales likely overstate the ad's true incremental effect."],
        mistakeType: "Interpretation",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "channel-mix-allocation",
    code: "L.4",
    name: "Allocating Budget Across Marketing Channels",
    moduleId: M,
    categoryId: "m11-marketing",
    summary: "Deciding which channel deserves more investment using efficiency, scale, and incrementality together.",
    lesson: {
      whatIsIt: "Optimal marketing budget allocation weighs each channel's efficiency (CPA/ROAS), scalability (how much more volume it can absorb before efficiency degrades), and incrementality (how much of its impact is genuinely new).",
      whyItMatters: "This is a classic case prompt: 'Given data on channels X, Y, Z, where should the client invest an incremental $1M?' — a structured, data-driven answer beats a gut call.",
      formula: "Prioritize channels with: strong efficiency (low CPA / high ROAS) + room to scale + high incrementality",
      workedExample: {
        setup: "Paid Search: CPA $40, near capacity. Social: CPA $60, lots of room to scale, largely incremental. TV: CPA $90, hard to measure incrementality. Where should the next $500K go?",
        steps: [
          "Search is efficient but saturated — more spend there likely has diminishing returns.",
          "Social has a higher CPA than Search but real room to scale and appears genuinely incremental.",
          "TV is the least efficient AND hardest to verify as incremental.",
        ],
        answer: "Social is the strongest candidate for the next marginal dollar, despite a higher CPA than Search, because of its scalability and incrementality.",
      },
      commonTrap: "Allocating all new budget to the channel with the best CURRENT efficiency metric, ignoring that it may already be near-saturated (diminishing returns).",
      yourTurn: {
        prompt: "Should new marketing budget always go to the channel with the lowest current CPA?",
        kind: "short-answer",
        answer: "no",
        explanation: "You also need to consider scalability (room to grow before efficiency drops) and incrementality, not just current CPA.",
      },
    },
    questions: [
      sq({
        skillId: "channel-mix-allocation",
        level: 4,
        kind: "case-prompt",
        prompt: "A retailer has flat marketing ROI despite increasing spend on its best-performing channel every quarter. What's the most likely explanation, and what should they do?",
        options: opts(
          "The channel has hit diminishing returns / saturation — additional budget should be diversified into other channels with more headroom",
          "The channel simply needs even more budget indefinitely",
          "Marketing doesn't work for this business at all",
          "The finance team miscalculated ROI"
        ),
        answer: "a",
        steps: ["Pouring ever more spend into one channel typically hits diminishing marginal returns as the best-fit audience is exhausted — diversifying into channels with more headroom usually restores efficiency."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
];
