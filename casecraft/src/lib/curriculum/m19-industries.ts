import { Skill } from "../types";
import { opts, sq } from "./qHelpers";

const M = "m19";

function industrySkill(args: {
  id: string;
  code: string;
  name: string;
  summary: string;
  makesMoney: string;
  drivers: string;
  costs: string;
  kpis: string;
  commonQuestions: string;
  quizPrompt: string;
  quizOptions: string[];
  quizAnswerIdx: number;
  quizSteps: string;
}): Skill {
  return {
    id: args.id,
    code: args.code,
    name: args.name,
    moduleId: M,
    categoryId: "m19-industries",
    summary: args.summary,
    lesson: {
      whatIsIt: `How ${args.name} makes money: ${args.makesMoney}`,
      whyItMatters: `Key revenue drivers: ${args.drivers}. Major costs: ${args.costs}.`,
      formula: `Important KPIs: ${args.kpis}`,
      workedExample: {
        setup: `Common case questions in ${args.name}:`,
        steps: [args.commonQuestions],
        answer: "Use this context to generate relevant hypotheses fast when a case is set in this industry.",
      },
      commonTrap: "Applying generic frameworks without adapting them to this industry's actual economics and KPIs.",
      yourTurn: {
        prompt: args.quizPrompt,
        kind: "multiple-choice",
        options: args.quizOptions.map((label, i) => ({ id: String.fromCharCode(97 + i), label })),
        answer: String.fromCharCode(97 + args.quizAnswerIdx),
        explanation: args.quizSteps,
      },
    },
    questions: [
      sq({
        skillId: args.id,
        level: 2,
        kind: "multiple-choice",
        prompt: `Which of these is a defining KPI for ${args.name}?`,
        options: opts(...args.quizOptions),
        answer: String.fromCharCode(97 + args.quizAnswerIdx),
        steps: [args.quizSteps],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  };
}

export const M19_SKILLS: Skill[] = [
  industrySkill({
    id: "industry-retail",
    code: "U.1",
    name: "Retail",
    summary: "Physical and online stores selling goods directly to consumers.",
    makesMoney: "Buying goods at wholesale and selling at a retail markup, or manufacturing private-label goods sold directly.",
    drivers: "Traffic, conversion rate, average basket size, store count, same-store sales growth",
    costs: "COGS/inventory, real estate/rent, labor, logistics/distribution",
    kpis: "Same-store sales growth, sales per square foot, inventory turnover, gross margin",
    commonQuestions: "Why are same-store sales declining? Should we open new stores or close underperforming ones? How do we improve inventory turnover?",
    quizPrompt: "What is 'same-store sales growth' primarily used to measure?",
    quizOptions: [
      "Organic growth from existing stores, excluding the effect of opening new stores",
      "Total company revenue growth including new stores",
      "Employee headcount growth",
      "Store square footage growth",
    ],
    quizAnswerIdx: 0,
    quizSteps: "Same-store sales isolates organic performance by excluding new store openings, which would otherwise inflate total growth misleadingly.",
  }),
  industrySkill({
    id: "industry-consumer-products",
    code: "U.2",
    name: "Consumer Products",
    summary: "Branded physical goods sold through retailers to end consumers.",
    makesMoney: "Manufacturing and selling branded products (often through retailers, sometimes direct) at a margin over production cost.",
    drivers: "Distribution breadth (# of retail doors), brand strength/loyalty, new product launches, price/promotion strategy",
    costs: "Raw materials/manufacturing (COGS), marketing/brand spend, trade promotion/retailer fees, distribution/logistics",
    kpis: "Market share, distribution points (ACV), brand awareness, price realization, trade spend as % of revenue",
    commonQuestions: "Should we launch a new product line? How should we respond to a competitor's price cut? Should we expand distribution to a new retailer?",
    quizPrompt: "In consumer products, 'trade spend' most directly refers to what?",
    quizOptions: [
      "Payments/promotions given to retailers to secure shelf space and support sales",
      "Money spent trading company stock",
      "Employee salaries",
      "Factory equipment purchases",
    ],
    quizAnswerIdx: 0,
    quizSteps: "Trade spend covers retailer-facing promotional payments (discounts, slotting fees, co-op marketing) — a major cost line for CPG companies.",
  }),
  industrySkill({
    id: "industry-restaurants",
    code: "U.3",
    name: "Restaurants",
    summary: "Food service businesses, from quick-service to fine dining, and franchised chains.",
    makesMoney: "Selling prepared food and beverages directly to diners, in-store or via delivery/takeout.",
    drivers: "Traffic (covers), average check size, table turns, franchise expansion, delivery/digital ordering",
    costs: "Food cost (COGS), labor, rent, franchise royalties (if applicable)",
    kpis: "Same-store sales, average check, table turn rate, food cost %, labor cost %",
    commonQuestions: "Why is operating margin falling despite flat revenue? Should we franchise or keep operating company-owned locations? Should we add a delivery channel?",
    quizPrompt: "'Food cost %' in a restaurant is typically calculated as:",
    quizOptions: ["Cost of food and beverage ingredients ÷ Revenue", "Total labor cost ÷ Revenue", "Rent ÷ Revenue", "Marketing spend ÷ Revenue"],
    quizAnswerIdx: 0,
    quizSteps: "Food cost % isolates ingredient/COGS costs as a share of revenue — one of the two largest restaurant cost levers alongside labor.",
  }),
  industrySkill({
    id: "industry-airlines",
    code: "U.4",
    name: "Airlines",
    summary: "High fixed-cost, capacity-constrained businesses selling seats on scheduled flights.",
    makesMoney: "Selling seats (economy, premium, business/first) and ancillary fees (bags, seat selection) on scheduled routes.",
    drivers: "Load factor (seats filled), yield/fare per passenger, route network, ancillary revenue",
    costs: "Fuel, aircraft leasing/ownership, labor (pilots/crew), airport/landing fees, maintenance — heavily FIXED cost structure",
    kpis: "Load factor, RASM (revenue per available seat mile), CASM (cost per available seat mile), on-time performance",
    commonQuestions: "Should we add or cut a route? How do we improve profitability on a route with low load factor? Should we invest in more premium seating?",
    quizPrompt: "Why is 'load factor' such a critical airline metric?",
    quizOptions: [
      "Because airline costs are largely fixed regardless of how many seats are filled, so filling more seats drives profit disproportionately",
      "Because it measures how heavy the aircraft cargo is",
      "Because it has no impact on profitability",
      "Because it only affects pilot pay",
    ],
    quizAnswerIdx: 0,
    quizSteps: "With mostly fixed costs per flight, each additional seat filled contributes almost pure margin — making load factor a huge profitability lever.",
  }),
  industrySkill({
    id: "industry-saas",
    code: "U.5",
    name: "SaaS / Software",
    summary: "Subscription-based software businesses with high fixed development cost and low marginal delivery cost.",
    makesMoney: "Recurring subscription fees (often per-seat or usage-based) for access to software.",
    drivers: "New customer acquisition, expansion revenue (upsell/cross-sell), retention/churn, pricing tier mix",
    costs: "R&D/engineering (largely fixed), cloud hosting infrastructure (variable but small), sales & marketing (often the largest cost)",
    kpis: "MRR/ARR (monthly/annual recurring revenue), churn rate, net revenue retention, CAC, LTV:CAC, rule of 40",
    commonQuestions: "Why is churn rising? Should we change from per-seat to usage-based pricing? Is the CAC payback period sustainable?",
    quizPrompt: "What does 'net revenue retention' above 100% indicate for a SaaS company?",
    quizOptions: [
      "Expansion revenue (upsell/cross-sell) from existing customers exceeds revenue lost to churn and downgrades",
      "The company has zero churn",
      "New customer acquisition is the only source of growth",
      "The company is unprofitable",
    ],
    quizAnswerIdx: 0,
    quizSteps: "Net revenue retention above 100% means the existing customer base alone is GROWING in revenue terms, even before counting any new customers — a strong health signal.",
  }),
  industrySkill({
    id: "industry-healthcare",
    code: "U.6",
    name: "Healthcare",
    summary: "Providers, payers, and pharma businesses operating in a highly regulated, complex-reimbursement environment.",
    makesMoney: "Providers: fees for services rendered, reimbursed by insurers/government. Payers: premiums. Pharma: drug sales.",
    drivers: "Patient volume, payer mix, reimbursement rates, procedure/service mix",
    costs: "Clinical labor (largest cost for providers), supplies/pharmaceuticals, facility costs, regulatory compliance",
    kpis: "Patient volume, average reimbursement per visit, payer mix %, bed/room utilization (for hospitals), readmission rates",
    commonQuestions: "How do we reduce patient wait times without increasing cost? Why is margin declining despite rising patient volume? Should we expand into a new specialty service line?",
    quizPrompt: "Why does 'payer mix' matter so much to a hospital's financial performance?",
    quizOptions: [
      "Because reimbursement rates vary widely by payer type (Medicare, Medicaid, private insurance), so mix directly affects blended revenue per patient",
      "Because it determines the hospital's building size",
      "Because it has no effect on revenue",
      "Because it only affects marketing spend",
    ],
    quizAnswerIdx: 0,
    quizSteps: "Different payers reimburse very differently for the same service — a shift in payer mix can move blended revenue significantly with no change in patient volume.",
  }),
  industrySkill({
    id: "industry-manufacturing",
    code: "U.7",
    name: "Manufacturing",
    summary: "Businesses that produce physical goods at scale, often with significant fixed capital investment.",
    makesMoney: "Producing and selling physical goods, often B2B (to distributors/retailers/other manufacturers) or B2C.",
    drivers: "Volume/capacity utilization, product mix, contract/customer wins, input cost management",
    costs: "Raw materials, direct labor, factory overhead (largely fixed), equipment/capex, energy",
    kpis: "Capacity utilization, yield rate, cost per unit, on-time delivery, defect rate",
    commonQuestions: "Should we invest in automating this production line? Why did margins fall despite stable volume? Should we build a second factory or expand the existing one?",
    quizPrompt: "Why does capacity utilization matter so much to manufacturing profitability?",
    quizOptions: [
      "Because fixed costs are spread over more units as utilization rises, lowering cost per unit",
      "Because it has no relationship to cost per unit",
      "Because higher utilization always means lower quality",
      "Because it only affects employee morale",
    ],
    quizAnswerIdx: 0,
    quizSteps: "With significant fixed costs (factory, equipment), higher utilization spreads those costs over more units — directly lowering cost per unit and raising margin.",
  }),
  industrySkill({
    id: "industry-banking",
    code: "U.8",
    name: "Banking & Financial Services",
    summary: "Businesses that make money on the spread between what they pay for money and what they charge for it, plus fees.",
    makesMoney: "Net interest income (spread between rates paid on deposits and rates earned on loans) plus fee income (accounts, transactions, advisory).",
    drivers: "Loan/deposit volume, net interest margin, fee-based product attach rate, credit quality",
    costs: "Cost of funds (interest paid to depositors), credit losses (loan defaults), branch/operations, compliance/regulatory",
    kpis: "Net interest margin (NIM), return on assets/equity, loan-to-deposit ratio, non-performing loan rate",
    commonQuestions: "How do we grow younger/digital-first customers? Why is net interest margin compressing? Should we close underperforming branches in favor of digital?",
    quizPrompt: "'Net interest margin' most directly measures:",
    quizOptions: [
      "The spread between interest earned on assets (loans) and interest paid on liabilities (deposits)",
      "Total bank branch count",
      "Total marketing spend",
      "The bank's stock price"
    ],
    quizAnswerIdx: 0,
    quizSteps: "NIM is the core profitability engine of traditional banking — the wider the spread between lending and deposit rates, the more profitable the core business.",
  }),
  industrySkill({
    id: "industry-ecommerce-marketplaces",
    code: "U.9",
    name: "E-commerce & Marketplaces",
    summary: "Online retailers (1st-party) and platforms connecting buyers and sellers (marketplaces, taking a commission).",
    makesMoney: "E-commerce: selling goods directly online. Marketplaces: taking a commission/fee on transactions between independent buyers and sellers.",
    drivers: "Traffic/site visits, conversion rate, average order value, repeat purchase rate, seller/listing growth (for marketplaces)",
    costs: "Fulfillment/shipping/logistics, payment processing, customer acquisition (digital marketing), platform/tech infrastructure",
    kpis: "GMV (gross merchandise value), take rate (marketplace commission %), conversion rate, customer acquisition cost, repeat purchase rate",
    commonQuestions: "Should we lower our marketplace take rate to attract more sellers? Why is customer acquisition cost rising? Should we invest in same-day delivery?",
    quizPrompt: "In a marketplace business, 'take rate' refers to:",
    quizOptions: [
      "The percentage commission the platform keeps from each transaction between buyer and seller",
      "The percentage of visitors who make a purchase",
      "The rate at which customers churn",
      "The interest rate on seller loans"
    ],
    quizAnswerIdx: 0,
    quizSteps: "Take rate is the marketplace's core monetization lever — the commission percentage it keeps on gross merchandise value (GMV) transacted through the platform.",
  }),
  industrySkill({
    id: "industry-cpg",
    code: "U.10",
    name: "CPG (Consumer Packaged Goods)",
    summary: "Fast-moving, frequently-repurchased branded goods sold primarily through retail distribution.",
    makesMoney: "Manufacturing and selling branded, frequently-repurchased goods (food, beverage, household, personal care) mainly through retail partners.",
    drivers: "Distribution (# of doors carrying the product), velocity (units sold per store per week), brand loyalty/repeat purchase, innovation/new SKUs",
    costs: "Raw materials/COGS, trade promotion spend, advertising/brand-building, logistics/distribution",
    kpis: "Market share, distribution (ACV %), velocity, brand health/awareness metrics, price/promotion elasticity",
    commonQuestions: "Should we launch a value-tier product to compete with private label? Why is velocity declining in a key retailer? How should we respond to a competitor's promotion?",
    quizPrompt: "In CPG, 'velocity' most directly measures:",
    quizOptions: [
      "Units of the product sold per store per week (or similar unit of time)",
      "How fast delivery trucks drive",
      "Stock price change per day",
      "Employee turnover rate"
    ],
    quizAnswerIdx: 0,
    quizSteps: "Velocity measures sell-through rate at retail — critical because retailers use it to decide whether to keep stocking a product (low velocity risks delisting).",
  }),
  industrySkill({
    id: "industry-private-equity",
    code: "U.11",
    name: "Private Equity",
    summary: "Firms that acquire companies (often with leverage), improve them operationally, and sell for a return.",
    makesMoney: "Buying companies (often using debt/leverage), improving their operations and financial performance, then selling (exiting) at a higher valuation than the purchase price.",
    drivers: "Deal sourcing, operational improvement (revenue growth + margin expansion) during hold period, multiple expansion, leverage",
    costs: "Purchase price/deal cost, interest on acquisition debt, management fees, due diligence/advisory costs",
    kpis: "IRR (internal rate of return), MOIC (multiple on invested capital), EBITDA growth during hold period, leverage ratio (debt/EBITDA)",
    commonQuestions: "Is this an attractive acquisition target? What operational improvements could increase EBITDA before exit? What's a reasonable exit multiple and timeline?",
    quizPrompt: "A PE firm's investment return generally comes from which combination of levers?",
    quizOptions: [
      "EBITDA growth, margin improvement, and multiple expansion (or a combination), often amplified by leverage",
      "Only from collecting management fees",
      "Only from holding the company forever without selling",
      "Only from cutting the workforce to zero"
    ],
    quizAnswerIdx: 0,
    quizSteps: "PE returns classically come from growing EBITDA (via revenue growth and margin improvement), potentially selling at a higher valuation multiple, with leverage amplifying the equity return.",
  }),
];
