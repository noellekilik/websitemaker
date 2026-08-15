import type { LessonSection } from "@/lib/types";
import { buildQuestion } from "./generators/helpers";
import { ordering as buildOrdering } from "./static/helpers";
import * as percent from "./generators/percent";
import * as mentalMath from "./generators/mentalMath";
import * as caseMath from "./generators/caseMath";
import * as marketSizing from "./generators/marketSizing";
import * as pricing from "./generators/pricing";
import * as marketingEconomics from "./generators/marketingEconomics";
import * as operations from "./generators/operations";
import * as maInvestment from "./generators/maInvestment";

/** Lesson content for the "anchor" skill in each module (plus a few extras),
 * following the required six-part format: What Is It / Why It Matters /
 * Formula / Worked Example / Common Trap / Your Turn. */
export const LESSONS: Record<string, LessonSection> = {
  "mm-percent-increase": {
    whatIsIt: "Percent increase measures how much a value grew, expressed as a percentage of its ORIGINAL value.",
    whyItMatters: "Almost every exhibit and every case prompt describes some change over time - you'll calculate this dozens of times per case.",
    formula: "Percent Increase = (New − Old) / Old",
    workedExample: [
      { label: "Example", detail: "Revenue grew from $80M to $100M." },
      { label: "Step 1", detail: "Find the change: $100M − $80M = $20M." },
      { label: "Step 2", detail: "Divide by the ORIGINAL value: $20M / $80M = 0.25." },
      { label: "Step 3", detail: "Convert to a percent: 25%." },
    ],
    commonTrap: "Dividing the change by the NEW value ($20M / $100M = 20%) instead of the original value - this is the single most common mental math slip in case interviews.",
    yourTurnQuestion: percent.percentIncrease(1, { beginnerMode: true }),
  },

  "mm-mental-multiplication": {
    whatIsIt: "A technique for multiplying two-digit (or larger) numbers quickly in your head by breaking them into simpler pieces.",
    whyItMatters: "You need to keep talking through your logic WHILE calculating in a live interview - slow, halting arithmetic breaks the flow of a good case conversation.",
    formula: "a × b = a × (tens of b) + a × (ones of b)",
    workedExample: [
      { label: "Example", detail: "23 × 14" },
      { label: "Step 1", detail: "Break 14 into 10 + 4." },
      { label: "Step 2", detail: "23 × 10 = 230, and 23 × 4 = 92." },
      { label: "Step 3", detail: "230 + 92 = 322." },
    ],
    commonTrap: "Losing track of place value (tens vs. ones) when adding the two partial products back together.",
    yourTurnQuestion: mentalMath.mentalMultiplication(1, { beginnerMode: true }),
  },

  "cm-market-share": {
    whatIsIt: "Market share is the portion of total market sales that a specific company captures.",
    whyItMatters: "It's a direct measure of competitive position, and interviewers use it constantly - both as a raw calculation and as a lens for interpreting other numbers.",
    formula: "Market Share = Company Sales / Total Market Sales",
    workedExample: [
      { label: "Example", detail: "A company earns $40M in a $200M market." },
      { label: "Step 1", detail: "Market Share = $40M / $200M" },
      { label: "Step 2", detail: "= 0.20 = 20%" },
    ],
    commonTrap: "Flipping the fraction (market sales over company sales), which gives a number bigger than 1 - always sanity check that share is between 0% and 100%.",
    yourTurnQuestion: caseMath.marketShareGen(1),
  },

  "cm-breakeven-units": {
    whatIsIt: "Break-even units is the number of units a business must sell to exactly cover its fixed costs - the point where profit is zero.",
    whyItMatters: "Break-even is the anchor question in nearly every new-product or new-launch case: 'how many units do we need to sell to make this worthwhile?'",
    formula: "Break-even Units = Fixed Cost / Contribution per Unit",
    workedExample: [
      { label: "Example", detail: "Fixed costs = $100,000/year. Price = $50, Variable Cost = $30." },
      { label: "Step 1", detail: "Contribution per unit = $50 − $30 = $20" },
      { label: "Step 2", detail: "Break-even = $100,000 / $20 = 5,000 units" },
    ],
    commonTrap: "Dividing fixed cost by PRICE instead of by CONTRIBUTION per unit - this understates how many units are actually needed.",
    yourTurnQuestion: caseMath.breakEvenGen(1, { beginnerMode: true }),
  },

  "bf-revenue-cost-profit": {
    whatIsIt: "Revenue is everything a business collects from customers. Cost is everything it spends to generate that revenue. Profit is what's left over.",
    whyItMatters: "These three words are used constantly in every case - and case interviewers can tell immediately if a candidate is shaky on the basics.",
    formula: "Profit = Revenue − Cost",
    workedExample: [
      { label: "Example", detail: "A company has $12M in revenue and $9M in costs." },
      { label: "Step 1", detail: "Profit = $12M − $9M = $3M" },
    ],
    commonTrap: "Assuming positive revenue automatically means positive profit - a business can have plenty of revenue and still lose money if costs are higher.",
    yourTurnQuestion: buildQuestion({
      skillId: "bf-revenue-cost-profit",
      difficulty: 1,
      prompt: "A company has $50,000 in revenue and $35,000 in costs. What is its profit?",
      correctValue: 15000,
      tolerance: 100,
      unit: "$",
      explanationSteps: [{ label: "Step 1", detail: "Profit = Revenue − Cost = $50,000 − $35,000 = $15,000" }],
      hints: ["Profit = Revenue − Cost.", "$50,000 − $35,000"],
      mistakeType: "formula-selection",
    }),
  },

  "bf-cost-structure": {
    whatIsIt: "Costs behave differently as production or sales volume changes. Fixed costs stay the same; variable costs scale with volume; semi-variable costs do a bit of both.",
    whyItMatters: "Understanding cost behavior is essential for break-even analysis, pricing decisions, and diagnosing WHY a company's profit changed.",
    formula: "Total Cost = Fixed Cost + (Variable Cost per Unit × Volume)",
    workedExample: [
      { label: "Example", detail: "A factory has $200,000 in fixed costs and $15 variable cost per unit." },
      { label: "Step 1", detail: "At 10,000 units: Total Cost = $200,000 + ($15 × 10,000) = $350,000" },
      { label: "Step 2", detail: "At 20,000 units: Total Cost = $200,000 + ($15 × 20,000) = $500,000 - note fixed costs did NOT double, even though volume did." },
    ],
    commonTrap: "Assuming all costs scale proportionally with volume - fixed costs by definition do not.",
    yourTurnQuestion: buildQuestion({
      skillId: "bf-cost-structure",
      difficulty: 1,
      type: "multiple-choice",
      prompt: "Which of these is the best example of a FIXED cost?",
      choices: ["Monthly office rent", "Raw materials per unit produced", "Sales commissions per sale", "Shipping cost per order"],
      correctChoiceIndexes: [0],
      explanationSteps: [{ label: "Why", detail: "Rent doesn't change with how much is produced or sold - the other three all scale with volume." }],
      hints: ["Which of these stays the same no matter how much is produced?"],
      mistakeType: "business-judgment",
    }),
  },

  "seg-mix-effects": {
    whatIsIt: "A mix effect happens when an AVERAGE changes not because any individual component changed, but because the proportions (the 'mix') between components shifted.",
    whyItMatters: "Mix effects are one of the most common hidden explanations behind a changing average - and one of the easiest things to miss.",
    formula: "Weighted Average = (Σ weight × value) / Σ weight",
    workedExample: [
      { label: "Example", detail: "100 units at $10 + 100 units at $30 → average price = $20." },
      { label: "Shift", detail: "Next month: 150 units at $10 + 50 units at $30 (same prices!)" },
      { label: "Step 1", detail: "New average = (150×$10 + 50×$30) / 200 = $3,000 / 200 = $15" },
      { label: "Insight", detail: "Average price fell from $20 to $15 even though neither individual price changed - only the MIX shifted." },
    ],
    commonTrap: "Assuming a falling average price must mean prices were cut, without checking whether the underlying mix shifted instead.",
    yourTurnQuestion: buildQuestion({
      skillId: "seg-mix-effects",
      difficulty: 1,
      type: "multiple-choice",
      prompt: "A store's average transaction value fell, but no item's price changed. What's the most likely explanation?",
      choices: ["A mix shift - customers are buying relatively more of the cheaper items", "This is mathematically impossible", "The store must have made an accounting error", "Costs increased"],
      correctChoiceIndexes: [0],
      explanationSteps: [{ label: "Why", detail: "If no individual price changed, a shift in what's being bought (the mix) is the most direct explanation for a changed average." }],
      hints: ["Think about what else besides price could move an average."],
      mistakeType: "interpretation",
    }),
  },

  "rg-levers": {
    whatIsIt: "Revenue growth levers are the specific, distinct ways a business can increase its revenue.",
    whyItMatters: "When a case asks 'how can this company grow revenue,' having the full menu memorized lets you generate a structured, comprehensive answer instantly.",
    formula: "Revenue = Customers × Frequency × Units per Purchase × Price",
    workedExample: [
      { label: "Decompose", detail: "Revenue can be broken into: more customers, more frequency, bigger baskets, or higher prices." },
      { label: "Apply", detail: "For an e-commerce site: more traffic (customers), more repeat visits (frequency), upsells (units/basket), or price increases." },
    ],
    commonTrap: "Naming only ONE lever (usually 'get more customers') instead of the full structured set.",
    yourTurnQuestion: buildQuestion({
      skillId: "rg-levers",
      difficulty: 1,
      type: "select-all",
      prompt: "Which of these are valid revenue growth levers?",
      choices: ["Increase price", "Increase purchase frequency", "Reduce office rent", "Acquire more customers"],
      correctChoiceIndexes: [0, 1, 3],
      explanationSteps: [{ label: "Why", detail: "Reducing office rent is a cost lever, not a revenue lever." }],
      hints: ["Revenue levers directly increase what customers pay or how often/much they buy."],
      mistakeType: "business-judgment",
    }),
  },

  "prof-diagnose-framework": {
    whatIsIt: "A disciplined, top-down approach to figuring out WHY a company's profit changed, before jumping to any recommendation.",
    whyItMatters: "Interviewers actively penalize candidates who propose solutions before diagnosing the actual root cause - this is one of the most heavily-graded habits in casing.",
    formula: "Profit = Revenue − Cost → (Price × Volume × Mix) − (Fixed + Variable)",
    workedExample: [
      { label: "Step 1", detail: "Confirm: is the issue on the revenue side, cost side, or both?" },
      { label: "Step 2", detail: "Break the affected side into its drivers (price/volume/mix, or fixed/variable)." },
      { label: "Step 3", detail: "Segment further (by customer, product, geography, time) to isolate WHERE the problem concentrates." },
      { label: "Step 4", detail: "Only THEN propose recommendations, grounded in the diagnosis." },
    ],
    commonTrap: "Jumping straight to a recommendation ('they should cut costs') before confirming where the problem actually is.",
    yourTurnQuestion: buildQuestion({
      skillId: "prof-diagnose-framework",
      difficulty: 1,
      type: "multiple-choice",
      prompt: "A case says 'client profit fell 20% - what's happening?' What's the right first move?",
      choices: ["Lay out a structure (revenue vs. cost) before diving into any specific cause", "Immediately recommend cutting costs", "Ask the interviewer to just tell you the answer", "Assume it's a pricing problem without checking"],
      correctChoiceIndexes: [0],
      explanationSteps: [{ label: "Why", detail: "Structure before diagnosis, diagnosis before recommendation - always in that order." }],
      hints: ["Don't guess a specific cause before you've structured the problem."],
      mistakeType: "structure",
    }),
  },

  "ms-bottom-up": {
    whatIsIt: "Bottom-up market sizing builds an estimate from the ground up by chaining together a population, filtering it down, and multiplying by frequency and price.",
    whyItMatters: "This is THE standard approach whenever a case asks you to size a market with no given total to start from.",
    formula: "Population → Relevant Population → Users → Frequency → Units → Revenue",
    workedExample: [
      { label: "Step 1", detail: "Start with a population (e.g., 1,000,000 people in a city)." },
      { label: "Step 2", detail: "Apply a relevant % (e.g., 50% are in the target demographic) → 500,000" },
      { label: "Step 3", detail: "Apply a usage % (e.g., 20% would buy) → 100,000 buyers" },
      { label: "Step 4", detail: "Apply frequency (e.g., 12x/year) and price (e.g., $10) → 100,000 × 12 × $10 = $12M/year" },
    ],
    commonTrap: "Skipping the frequency step and assuming each buyer only purchases once per year.",
    yourTurnQuestion: marketSizing.bottomUpSizing(1, { beginnerMode: true }),
  },

  "gs-ansoff-matrix": {
    whatIsIt: "The Ansoff Matrix is a simple 2x2 framework that categorizes growth strategies by whether they involve current or new products, and current or new markets.",
    whyItMatters: "It gives you an instant, structured menu of four growth strategy types whenever a case asks how a company should grow.",
    formula: "Market Penetration | Product Development | Market Development | Diversification",
    workedExample: [
      { label: "Current products, current markets", detail: "Market Penetration - sell more of what you have to who you already serve." },
      { label: "New products, current markets", detail: "Product Development - launch something new for existing customers." },
      { label: "Current products, new markets", detail: "Market Development - take what you have to new customers/geographies." },
      { label: "New products, new markets", detail: "Diversification - the highest-risk quadrant." },
    ],
    commonTrap: "Treating diversification as a 'safe' default option - it's actually the riskiest quadrant since the company has no existing expertise in either dimension.",
    yourTurnQuestion: buildQuestion({
      skillId: "gs-ansoff-matrix",
      difficulty: 1,
      type: "multiple-choice",
      prompt: "A company sells more of its existing product to its existing customers through a loyalty promotion. Which Ansoff quadrant is this?",
      choices: ["Market Penetration", "Product Development", "Market Development", "Diversification"],
      correctChoiceIndexes: [0],
      explanationSteps: [{ label: "Why", detail: "Same product, same market = Market Penetration." }],
      hints: ["Nothing changed about the product or the market - only more of the same to the same."],
      mistakeType: "business-judgment",
    }),
  },

  "me-four-questions": {
    whatIsIt: "A four-question structure for evaluating any market entry decision, moving from broad market attractiveness down to execution feasibility.",
    whyItMatters: "This structure is the backbone of nearly every market entry / new-market case you'll encounter.",
    formula: "1) Is the market attractive? 2) Can we win? 3) Will the economics work? 4) Can we execute?",
    workedExample: [
      { label: "1) Attractive?", detail: "Is the market large, growing, and not overly crowded with competitors?" },
      { label: "2) Can we win?", detail: "Does the client have a distinctive capability or right to win here?" },
      { label: "3) Economics?", detail: "Do entry costs, expected revenue, and payback period make sense?" },
      { label: "4) Execute?", detail: "Can the client actually pull this off operationally, legally, and organizationally?" },
    ],
    commonTrap: "Concluding a market is worth entering just because it's large and growing (attractive), without separately checking whether the CLIENT specifically can win there.",
    yourTurnQuestion: buildQuestion({
      skillId: "me-four-questions",
      difficulty: 1,
      type: "multiple-choice",
      prompt: "\"Does the client have the operational capacity and regulatory approval to actually launch in this market?\" maps to which of the four questions?",
      choices: ["Can we execute?", "Is the market attractive?", "Can we win?", "Will the economics work?"],
      correctChoiceIndexes: [0],
      explanationSteps: [{ label: "Why", detail: "Operational and regulatory feasibility is squarely an execution question." }],
      hints: ["Think about which question is about actually DOING it, versus whether it's a good idea."],
      mistakeType: "business-judgment",
    }),
  },

  "pr-pricing-profit-calc": {
    whatIsIt: "The pricing profit equation ties together price, variable cost, volume, and fixed cost into a single profit calculation.",
    whyItMatters: "Nearly every pricing case eventually reduces to this one equation - master it and pricing cases become mostly mechanical.",
    formula: "Profit = (Price − Variable Cost) × Volume − Fixed Cost",
    workedExample: [
      { label: "Example", detail: "Price = $50, Variable Cost = $30, Volume = 10,000 units, Fixed Costs = $150,000." },
      { label: "Step 1", detail: "Contribution per unit = $50 − $30 = $20" },
      { label: "Step 2", detail: "Total contribution = $20 × 10,000 = $200,000" },
      { label: "Step 3", detail: "Profit = $200,000 − $150,000 = $50,000" },
    ],
    commonTrap: "Subtracting fixed costs per unit instead of once, at the end, against total contribution.",
    yourTurnQuestion: pricing.pricingProfitGen(1, { beginnerMode: true }),
  },

  "mktg-ltv-cac-ratio": {
    whatIsIt: "LTV:CAC compares how much a customer is worth over their lifetime (LTV) to how much it costs to acquire them (CAC).",
    whyItMatters: "This is one of THE key health metrics for evaluating whether a business's growth engine is efficient or is quietly burning money.",
    formula: "LTV:CAC Ratio = LTV / CAC",
    workedExample: [
      { label: "Example", detail: "LTV = $600, CAC = $150" },
      { label: "Step 1", detail: "$600 / $150 = 4.0" },
      { label: "Interpretation", detail: "A ratio around 3:1 or higher is generally considered healthy - 4:1 here suggests efficient acquisition." },
    ],
    commonTrap: "Forgetting that a HIGHER ratio is better, or mixing up which number belongs in the numerator.",
    yourTurnQuestion: marketingEconomics.ltvCacRatioGen(1, { beginnerMode: true }),
  },

  "ops-bottleneck": {
    whatIsIt: "A bottleneck is the slowest stage in a multi-step process - and it caps the maximum output of the ENTIRE process, no matter how fast other stages run.",
    whyItMatters: "Bottleneck identification is the single most important operations concept - it tells you exactly where to invest to improve output, and where NOT to.",
    formula: "Throughput = MIN(capacity of each stage)",
    workedExample: [
      { label: "Example", detail: "Cutting: 100/hr, Assembly: 80/hr, Inspection: 60/hr, Packaging: 90/hr" },
      { label: "Step 1", detail: "The slowest stage is Inspection at 60/hr." },
      { label: "Conclusion", detail: "The line can only produce 60 units/hour, no matter how fast the other stages are." },
    ],
    commonTrap: "Improving a non-bottleneck stage (like Cutting) and expecting overall throughput to increase - it won't, until the bottleneck itself is addressed.",
    yourTurnQuestion: operations.bottleneckGen(1),
  },

  "ma-value-equation": {
    whatIsIt: "The M&A value equation captures what an acquisition target is really worth to the specific acquirer - not just what the target is worth standalone.",
    whyItMatters: "This equation is the backbone of every M&A valuation case, and forces a clean separation between standalone value and deal-specific value.",
    formula: "Value = Standalone Value + Synergies − Integration Costs (− Risk)",
    workedExample: [
      { label: "Example", detail: "Standalone value: $500M. Cost synergies: $40M. Revenue synergies: $20M. Integration costs: $30M." },
      { label: "Step 1", detail: "Total synergies = $40M + $20M = $60M" },
      { label: "Step 2", detail: "Value = $500M + $60M − $30M = $530M" },
    ],
    commonTrap: "Forgetting to subtract integration costs, which can meaningfully erode the value created by synergies.",
    yourTurnQuestion: maInvestment.maValueGen(1, { beginnerMode: true }),
  },

  "ex-four-step-method": {
    whatIsIt: "A disciplined four-step method for reading any chart, table, or exhibit quickly and accurately: Orient, Scan, Calculate, Synthesize.",
    whyItMatters: "The single most common exhibit mistake is misreading an axis or unit - this method builds in a check against exactly that.",
    formula: "Orient → Scan → Calculate → Synthesize",
    workedExample: [
      { label: "Orient", detail: "Read the title, axis labels, and units FIRST, before looking at the data itself." },
      { label: "Scan", detail: "Look for the overall shape: trends, outliers, the biggest bars or lines." },
      { label: "Calculate", detail: "Do the specific math the question requires." },
      { label: "Synthesize", detail: "Translate the number into a business implication - the 'so what.'" },
    ],
    commonTrap: "Jumping straight to calculation before orienting - a common way candidates misread a % axis as raw dollars, or vice versa.",
    yourTurnQuestion: buildQuestion({
      skillId: "ex-four-step-method",
      difficulty: 1,
      type: "multiple-choice",
      prompt: "Before calculating anything from a new exhibit, what should you do first?",
      choices: ["Read the title, axes, and units", "Immediately start computing", "Skip straight to the biggest number", "Ask to see a different exhibit"],
      correctChoiceIndexes: [0],
      explanationSteps: [{ label: "Why", detail: "Orienting first prevents misreading the exhibit's units or scale." }],
      hints: ["What could go wrong if you calculate before understanding what the axes represent?"],
      mistakeType: "interpretation",
    }),
  },

  "st-mece": {
    whatIsIt: "MECE (Mutually Exclusive, Collectively Exhaustive) describes a structure whose categories don't overlap, and together cover the entire problem.",
    whyItMatters: "MECE is the most repeated principle in case prep because overlapping or incomplete structures are the clearest signal of disorganized thinking.",
    formula: "Mutually Exclusive (no overlap) + Collectively Exhaustive (nothing missing) = MECE",
    workedExample: [
      { label: "Example question", detail: "Why did profit fall?" },
      { label: "MECE structure", detail: "Revenue drivers (price, volume, mix) vs. Cost drivers (fixed, variable) - no overlap, and together they cover 100% of what determines profit." },
      { label: "Non-MECE structure", detail: "'Marketing problems' and 'Revenue problems' - these overlap heavily, since marketing issues ARE revenue issues." },
    ],
    commonTrap: "Building a structure that sounds organized but actually has overlapping or missing categories.",
    yourTurnQuestion: buildQuestion({
      skillId: "st-mece",
      difficulty: 1,
      type: "multiple-choice",
      prompt: "Which split of 'reasons a company's costs rose' is MECE?",
      choices: ["Fixed costs vs. Variable costs", "Costs related to problems, and costs related to bad luck", "Big costs and important costs", "Costs from Monday-Friday and costs in general"],
      correctChoiceIndexes: [0],
      explanationSteps: [{ label: "Why", detail: "Fixed vs. variable cleanly and completely partitions all costs, with no overlap." }],
      hints: ["Look for the option where the two categories don't overlap and cover everything."],
      mistakeType: "structure",
    }),
  },

  "bs-category-first": {
    whatIsIt: "A brainstorming technique where you generate CATEGORIES (buckets) first, then fill in specific ideas within each category - rather than listing ideas randomly.",
    whyItMatters: "This is the single technique that most improves brainstorm QUALITY (not just quantity) under time pressure.",
    formula: "Categories first → Ideas second → Prioritize third",
    workedExample: [
      { label: "Prompt", detail: "How could an airline increase profit?" },
      { label: "Categories", detail: "Increase revenue / Reduce costs / Improve utilization" },
      { label: "Ideas within categories", detail: "Revenue: add routes, raise fares, sell ancillary services. Costs: fuel efficiency, crew scheduling. Utilization: increase load factor, reduce turnaround time." },
      { label: "Prioritize", detail: "Identify which 2-3 ideas are most promising and explain why." },
    ],
    commonTrap: "Rattling off a disorganized list of ideas with no categorization - it signals unstructured thinking even if the ideas themselves are decent.",
    yourTurnQuestion: buildQuestion({
      skillId: "bs-category-first",
      difficulty: 1,
      type: "multiple-choice",
      prompt: "What should you do FIRST when brainstorming in a case?",
      choices: ["Generate a few broad categories (buckets)", "List every single idea with no organization", "Pick your favorite idea immediately and stop", "Ask the interviewer for the answer"],
      correctChoiceIndexes: [0],
      explanationSteps: [{ label: "Why", detail: "Categories first keeps the brainstorm organized and demonstrates structured thinking." }],
      hints: ["Structure before specifics."],
      mistakeType: "structure",
    }),
  },

  "syn-so-what": {
    whatIsIt: "'So what' thinking means always following a calculation or data point with its business IMPLICATION, not just restating the number.",
    whyItMatters: "Interviewers explicitly listen for 'so what' - it's one of the most commonly cited differentiators between an average and an excellent candidate.",
    formula: "Observation → \"So what?\" → Implication → Next step",
    workedExample: [
      { label: "Observation", detail: "Market share fell from 22% to 18%." },
      { label: "Weak response", detail: "\"So share is now 18%.\" (just restates the number)" },
      { label: "Strong response (so what)", detail: "\"This means we're losing ground to competitors even as the market grows - I'd want to investigate whether this is a pricing, product, or distribution issue next.\"" },
    ],
    commonTrap: "Reporting a calculated number and immediately moving to the next question, without ever stating what it MEANS for the client.",
    yourTurnQuestion: buildQuestion({
      skillId: "syn-so-what",
      difficulty: 1,
      type: "multiple-choice",
      prompt: "After calculating a number, what should you always do next?",
      choices: ["State what the number implies for the business (the 'so what')", "Move immediately to an unrelated topic", "Just repeat the number a second time", "Nothing further is needed"],
      correctChoiceIndexes: [0],
      explanationSteps: [{ label: "Why", detail: "A number alone isn't insight - the implication is what interviewers are grading." }],
      hints: ["A calculation is only half the job."],
      mistakeType: "communication",
    }),
  },

  "rec-answer-first": {
    whatIsIt: "A structure for delivering a final case recommendation: lead with the answer, then support it, then acknowledge risk, then propose a next step.",
    whyItMatters: "This structure is one of the most heavily graded elements of the case closing - it mirrors how real executives want to receive advice.",
    formula: "Answer → 2-3 Supporting Facts → Key Risk → Next Step",
    workedExample: [
      { label: "Answer", detail: "\"I recommend the client proceed with the expansion.\"" },
      { label: "Support", detail: "\"This is supported by: a growing, underserved market; a 14-month payback; and transferable distribution capabilities.\"" },
      { label: "Risk", detail: "\"The key risk is currency exposure, which I'd recommend partially hedging.\"" },
      { label: "Next step", detail: "\"Next, I'd recommend a focused regional pilot before full rollout.\"" },
    ],
    commonTrap: "Building up to the answer slowly through a chronological retelling of the analysis, instead of leading with the recommendation itself.",
    yourTurnQuestion: buildQuestion({
      skillId: "rec-answer-first",
      difficulty: 1,
      type: "multiple-choice",
      prompt: "What should the very FIRST sentence of a final recommendation contain?",
      choices: ["The recommendation/answer itself, stated directly", "A recap of every calculation performed", "A disclaimer about uncertainty", "A question back to the interviewer"],
      correctChoiceIndexes: [0],
      explanationSteps: [{ label: "Why", detail: "Leading with the answer respects the client's time and is the expected structure." }],
      hints: ["Answer first, always."],
      mistakeType: "communication",
    }),
  },

  "ind-retail": {
    whatIsIt: "A quick primer on how retail businesses make money and what drives their performance.",
    whyItMatters: "Industry intuition lets you ask sharper questions and sanity-check numbers immediately, instead of treating every case like a blank slate.",
    formula: "Revenue = Traffic × Conversion Rate × Average Basket Size (often normalized per square foot)",
    workedExample: [
      { label: "Revenue drivers", detail: "Foot traffic, conversion rate, and average basket size." },
      { label: "Major costs", detail: "COGS (merchandise), rent, labor, and inventory shrinkage." },
      { label: "Key KPI", detail: "Same-store sales growth (comp sales) - isolates organic growth from growth due to new store openings." },
    ],
    commonTrap: "Evaluating total revenue growth without checking same-store sales - total growth can mask declining performance at existing stores if new stores are opening.",
    yourTurnQuestion: buildQuestion({
      skillId: "ind-retail",
      difficulty: 1,
      type: "multiple-choice",
      prompt: "What does 'same-store sales' (comp sales) measure?",
      choices: ["Revenue growth at stores open in both periods, excluding new store openings", "Total company revenue including all new stores", "The number of stores opened this year", "Average employee salary per store"],
      correctChoiceIndexes: [0],
      explanationSteps: [{ label: "Why", detail: "Comp sales isolates organic performance from growth driven purely by opening more locations." }],
      hints: ["Think about what would make growth 'comparable' across periods."],
      mistakeType: "business-judgment",
    }),
  },

  "beh-star-method": {
    whatIsIt: "STAR+ is a structure for answering behavioral interview questions concisely and completely: Situation, Task, Action, Result, Reflection.",
    whyItMatters: "Every behavioral question - leadership, conflict, failure, teamwork - can be answered using this same reliable structure.",
    formula: "Situation → Task → Action → Result → Reflection",
    workedExample: [
      { label: "Situation", detail: "Brief context - where and when this happened." },
      { label: "Task", detail: "What you specifically needed to accomplish." },
      { label: "Action", detail: "The SPECIFIC steps YOU took (this should be the longest part of your answer)." },
      { label: "Result", detail: "The measurable outcome." },
      { label: "Reflection", detail: "What you learned or would do differently - shows self-awareness." },
    ],
    commonTrap: "Spending too much time on Situation/Task (context) and too little on Action and Result (what you actually did and achieved).",
    yourTurnQuestion: buildOrdering(
      "beh-star-method",
      1,
      "Put the STAR+ components in order.",
      ["Situation", "Task", "Action", "Result", "Reflection"],
      [0, 1, 2, 3, 4],
      { explanation: "Situation, Task, Action, Result, Reflection - always in that order.", hints: ["Context comes first, reflection comes last."] }
    ),
  },
};

export function getLessonForSkill(skillId: string): LessonSection | undefined {
  return LESSONS[skillId];
}
