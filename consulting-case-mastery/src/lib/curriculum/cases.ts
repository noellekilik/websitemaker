import type { MiniCase } from "@/lib/types";

export const MINI_CASES: MiniCase[] = [
  // ---------------- 1. Profitability ----------------
  {
    id: "case-freshfork-profitability",
    title: "FreshFork Restaurant Group",
    category: "profitability",
    difficulty: 3,
    clientBrief:
      "FreshFork is a 50-location fast-casual restaurant chain. Revenue per restaurant has been flat for two years, but operating margin fell from 13% to 2%. The CEO wants to know what's happening and what to do about it.",
    startStageId: "s1",
    stages: [
      {
        id: "s1",
        interviewerText: "Before we dive into data - what would you investigate first, and why?",
        freeResponsePrompt: "Type your opening structure/approach (2-4 sentences).",
        freeResponseSample:
          "Since revenue per restaurant is flat, the issue is on the cost side. I'd break costs into fixed (rent, corporate overhead) and variable (food cost, labor), and check whether the increase is company-wide or concentrated in specific stores or regions - then look for one-time vs. structural drivers.",
        nextStageId: "s2",
      },
      {
        id: "s2",
        interviewerText:
          "Good instinct. Since revenue per restaurant is flat, we agree the story is on the cost side. Here's the cost breakdown as a % of revenue:",
        exhibit: {
          kind: "table",
          title: "Cost Structure (% of Revenue)",
          columns: ["Cost Category", "2 Years Ago", "Today"],
          rows: [
            ["Food cost (COGS)", "30%", "38%"],
            ["Labor", "28%", "29%"],
            ["Rent & Occupancy", "16%", "17%"],
            ["Other Operating", "13%", "14%"],
          ],
        },
        choices: [
          { id: "c1", label: "Focus on food cost - it jumped the most (30% → 38%)", feedback: "Correct focus. Food cost grew 8 percentage points, by far the largest mover - that's where the story is.", isRecommended: true, nextStageId: "s3" },
          { id: "c2", label: "Focus on labor - people costs are always the biggest issue", feedback: "Labor barely moved (28% → 29%). The data doesn't support this being the primary driver - always let the data, not assumptions, guide your focus.", nextStageId: "s3" },
          { id: "c3", label: "Focus on rent - it's the most predictable cost", feedback: "Rent moved only 1 point, similar to labor. It's the least likely primary driver here given the food cost move is so much larger.", nextStageId: "s3" },
        ],
      },
      {
        id: "s3",
        interviewerText:
          "You're right to focus on food cost. Digging in, you learn: (1) a key produce supplier raised prices 15% eighteen months ago, and (2) store-level waste/spoilage has also crept up. Which would you investigate further first?",
        choices: [
          { id: "c1", label: "The supplier price increase - it's the bigger, more certain number", feedback: "Reasonable, but a 15% price hike on a subset of ingredients likely doesn't fully explain an 8-point swing in TOTAL food cost - waste could be compounding it.", nextStageId: "s4" },
          { id: "c2", label: "Both - quantify how much each contributes to the 8-point increase", feedback: "Best approach - you shouldn't assume it's only one driver. Segmenting the 8-point increase into 'price effect' vs. 'waste effect' gives a much sharper diagnosis.", isRecommended: true, nextStageId: "s4" },
        ],
      },
      {
        id: "s4",
        interviewerText:
          "Smart. Analysis shows the supplier price increase explains about 5 of the 8 points; rising waste explains the other 3. What would you recommend?",
        freeResponsePrompt: "Give your recommendation (answer first, 2-3 supporting points, one risk, one next step).",
        freeResponseSample:
          "I recommend FreshFork pursue two parallel tracks: (1) renegotiate or diversify the produce supplier relationship, since a 15% single-supplier increase is a concentration risk, and (2) implement waste-tracking and portion-control training at the store level, targeting the 3-point waste increase. This could recover most of the lost margin. Risk: renegotiating supplier terms takes time and may strain the relationship. Next step: pilot a waste-reduction program at 5 stores before rolling out chain-wide.",
        nextStageId: "s5",
      },
      {
        id: "s5",
        interviewerText:
          "Great structure. In a real interview, this is exactly the shape of a strong close: diagnose the split cause, propose targeted fixes for each, name a risk, and propose a low-risk next step (a pilot). Case complete.",
      },
    ],
  },

  // ---------------- 2. Market Sizing ----------------
  {
    id: "case-brewhub-sizing",
    title: "BrewHub Market Sizing",
    category: "market-sizing",
    difficulty: 3,
    clientBrief:
      "Your client, a beverage company, wants to know: what is the annual market size for premium cold-brew coffee sold in cans, in the United States?",
    startStageId: "s1",
    stages: [
      {
        id: "s1",
        interviewerText: "How would you approach sizing this market? Walk me through your structure before using any numbers.",
        freeResponsePrompt: "Describe your approach.",
        freeResponseSample:
          "I'd use a bottom-up approach: start with the U.S. population, narrow to the relevant demographic (regular coffee drinkers open to premium/canned formats), estimate what fraction actually buy canned cold brew, then multiply by purchase frequency and average price to get annual revenue.",
        nextStageId: "s2",
      },
      {
        id: "s2",
        interviewerText: "Good. Let's build the chain. What's a reasonable starting population assumption?",
        choices: [
          { id: "c1", label: "U.S. population ≈ 340 million", feedback: "Correct - this is the standard rounded case assumption for U.S. population.", isRecommended: true, nextStageId: "s3" },
          { id: "c2", label: "U.S. population ≈ 1 billion", feedback: "That overstates U.S. population by roughly 3x. The standard rounded assumption is about 340 million.", nextStageId: "s3" },
        ],
      },
      {
        id: "s3",
        interviewerText:
          "Right, ≈340M. Let's say 55% of adults regularly drink coffee, and of those, 20% would consider a PREMIUM canned option. Of that group, assume they buy 2 cans per week at $4 each.",
        choices: [
          { id: "c1", label: "Estimated annual market ≈ $5.4B", feedback: "Let's check: 340M × 60% adults ≈ 204M adults × 55% coffee drinkers ≈ 112M × 20% premium-open ≈ 22.4M buyers × 2 cans/week × 52 weeks × $4 ≈ $9.3B. This estimate is too low - it's missing the 'adults' filter or a step in the chain.", nextStageId: "s4" },
          { id: "c2", label: "Estimated annual market ≈ $9B", feedback: "Close to the full chain calculation (≈$9.3B) - nice estimate. Let's walk the exact math next.", isRecommended: true, nextStageId: "s4" },
        ],
      },
      {
        id: "s4",
        interviewerText:
          "Let's verify precisely. Assume ~75% of the 340M population are adults (≈255M).",
        exhibit: {
          kind: "table",
          title: "Bottom-Up Chain",
          columns: ["Step", "Calculation", "Result"],
          rows: [
            ["Adults", "340M × 75%", "≈255M"],
            ["Coffee drinkers", "255M × 55%", "≈140M"],
            ["Premium-open buyers", "140M × 20%", "≈28M"],
            ["Annual cans", "28M × 2/week × 52 weeks", "≈2.9B cans"],
            ["Annual revenue", "2.9B cans × $4", "≈$11.6B"],
          ],
        },
        choices: [
          { id: "c1", label: "This ≈$11.6B feels plausible - proceed to sanity check it", feedback: "Good instinct - always sanity check even a carefully built number before presenting it.", isRecommended: true, nextStageId: "s5" },
        ],
      },
      {
        id: "s5",
        interviewerText:
          "For a sanity check: total U.S. coffee market (all formats) is roughly $45-50B/year. Does $11.6B for premium CANNED cold brew specifically seem reasonable as a fraction of that?",
        freeResponsePrompt: "Give your sanity-check conclusion and final recommendation to the client.",
        freeResponseSample:
          "$11.6B would be about 25% of the entire U.S. coffee market for a specific premium, canned sub-format - that seems too high; canned cold brew is a growing but still niche format. I'd revisit my 20%-premium-open assumption, which is likely too generous, and probably tighten it to 5-8%, bringing the estimate down to roughly $3-5B, which better triangulates against the total coffee market. I'd present this as a range with the assumption clearly labeled, and recommend the client validate the premium-adoption assumption with primary research (e.g., a customer survey) before finalizing an investment decision.",
        nextStageId: "s6",
      },
      {
        id: "s6",
        interviewerText:
          "Exactly the right instinct - a strong candidate uses the total market as an outside check and isn't afraid to revise an assumption that produces an implausible result. Case complete.",
      },
    ],
  },

  // ---------------- 3. Growth ----------------
  {
    id: "case-pulsefit-growth",
    title: "PulseFit Growth Strategy",
    category: "growth",
    difficulty: 3,
    clientBrief:
      "PulseFit, a mid-sized gym chain with 80 locations, wants to double revenue in 5 years. They've asked you to identify the best path to get there.",
    startStageId: "s1",
    stages: [
      {
        id: "s1",
        interviewerText: "What growth levers would you consider for PulseFit? Give me a structured list.",
        freeResponsePrompt: "List your growth levers, organized into categories.",
        freeResponseSample:
          "Organic growth: (1) more members at existing locations - better marketing, referral programs; (2) higher revenue per member - premium tiers, personal training upsells, retail/merchandise; (3) new locations in existing or new geographies. Inorganic growth: acquiring smaller regional gym chains, or partnering with corporate wellness programs.",
        nextStageId: "s2",
      },
      {
        id: "s2",
        interviewerText: "Good structure. Data shows existing locations are at 85% membership capacity already. What does that imply?",
        choices: [
          { id: "c1", label: "Existing locations have limited room for more members - growth likely needs to come from new locations, price/mix, or upsells rather than just 'add more members'", feedback: "Exactly right - 85% capacity means the 'more members at existing gyms' lever is nearly exhausted.", isRecommended: true, nextStageId: "s3" },
          { id: "c2", label: "It implies nothing significant - keep pushing member acquisition at existing gyms", feedback: "At 85% capacity, existing locations have little room left - this lever is nearly maxed out and shouldn't be the primary growth strategy.", nextStageId: "s3" },
        ],
      },
      {
        id: "s3",
        interviewerText:
          "Right. Membership churn is currently 40%/year (very high for this industry), and PulseFit spends heavily on acquiring NEW members to offset it. What would you prioritize?",
        choices: [
          { id: "c1", label: "Investigate and reduce churn first - retention is usually cheaper than acquisition, and 40% is very high", feedback: "Strong answer - at 40% annual churn, PulseFit is essentially replacing much of its membership base every ~2.5 years. Fixing retention often has outsized leverage before investing more in acquisition or new locations.", isRecommended: true, nextStageId: "s4" },
          { id: "c2", label: "Ignore churn and focus purely on opening new locations", feedback: "Opening new locations while churn stays at 40% means new locations will ALSO leak members quickly - fixing the underlying retention problem first protects the value of any growth investment.", nextStageId: "s4" },
        ],
      },
      {
        id: "s4",
        interviewerText:
          "Good call. Exit interviews show the top two reasons members leave are: (1) perceived lack of value/variety in classes, and (2) inconvenient location/hours. What would you recommend?",
        freeResponsePrompt: "Give your final recommendation.",
        freeResponseSample:
          "I recommend PulseFit prioritize a retention-first growth strategy: (1) expand class variety and instructor quality at existing locations to address the top churn driver, and (2) extend hours or add smaller satellite locations near existing members' commutes to address convenience. Once churn falls meaningfully (e.g., from 40% toward an industry-typical 25-30%), the same acquisition spend will compound into faster net membership growth, and new location investment will be safer. Risk: class/hours investment raises costs before the retention benefit shows up. Next step: pilot the class-variety change at 10 locations and measure churn impact before rolling out chain-wide.",
        nextStageId: "s5",
      },
      {
        id: "s5",
        interviewerText:
          "Strong close - you correctly recognized that fixing the leaky bucket (retention) usually has to come before pouring more water in (acquisition/new locations). Case complete.",
      },
    ],
  },

  // ---------------- 4. Market Entry ----------------
  {
    id: "case-northline-entry",
    title: "Northline Apparel Market Entry",
    category: "market-entry",
    difficulty: 4,
    clientBrief:
      "Northline, a U.S. outdoor apparel brand, is considering entering the German market. They want your recommendation on whether and how to enter.",
    startStageId: "s1",
    stages: [
      {
        id: "s1",
        interviewerText: "What framework would you use to evaluate this decision?",
        freeResponsePrompt: "Describe your structure.",
        freeResponseSample:
          "I'd use the four core market entry questions: (1) Is the German outdoor apparel market attractive - size, growth, competition? (2) Can Northline win there - brand recognition, product fit, right to win? (3) Will the entry economics work - costs vs. expected returns? (4) Can Northline execute - regulatory, logistics, staffing?",
        nextStageId: "s2",
      },
      {
        id: "s2",
        interviewerText: "Let's start with attractiveness. The German outdoor apparel market is €2.1B and growing 6%/year, with 3 established local competitors holding 55% combined share.",
        choices: [
          { id: "c1", label: "The market looks reasonably attractive in size/growth, but competitive intensity is a real concern worth digging into", feedback: "Balanced read - large and growing is attractive, but 55% share held by just 3 entrenched local players is a meaningful headwind to investigate further.", isRecommended: true, nextStageId: "s3" },
          { id: "c2", label: "The market is clearly unattractive because of the competitors - recommend against entry immediately", feedback: "Too hasty - size and growth are genuinely attractive; competitive intensity is a factor to weigh, not an automatic disqualifier. Continue the analysis before concluding.", nextStageId: "s3" },
        ],
      },
      {
        id: "s3",
        interviewerText:
          "Agreed - worth continuing. On 'can we win': Northline has no brand recognition in Germany, but has a genuinely differentiated product (recycled materials, lifetime warranty) that resonates with a growing sustainability-focused segment there.",
        choices: [
          { id: "c1", label: "This suggests a focused entry targeting the sustainability-conscious segment specifically, rather than competing head-on across the whole market", feedback: "Smart - given zero brand recognition, a focused beachhead strategy in an underserved segment is much more winnable than a broad frontal assault on entrenched incumbents.", isRecommended: true, nextStageId: "s4" },
          { id: "c2", label: "Northline should launch broadly across all customer segments immediately to maximize reach", feedback: "Risky - with no brand recognition against entrenched local competitors, a broad launch spreads thin marketing dollars across a market where Northline has no existing pull. A focused segment is safer.", nextStageId: "s4" },
        ],
      },
      {
        id: "s4",
        interviewerText:
          "Good. Now, entry mode: build a wholly-owned German subsidiary from scratch, or partner with an established German outdoor retailer to distribute Northline product?",
        freeResponsePrompt: "Recommend an entry mode and justify it.",
        freeResponseSample:
          "Given Northline has zero brand presence and limited knowledge of German retail/regulatory norms, I'd recommend partnering with an established German outdoor retailer initially - this reduces upfront investment and execution risk while Northline builds brand awareness in the sustainability segment. If the partnership proves the demand thesis (e.g., strong sell-through within 18-24 months), Northline could then consider building a direct presence for more control and margin capture.",
        nextStageId: "s5",
      },
      {
        id: "s5",
        interviewerText:
          "Well reasoned - starting with a lower-risk, capital-light entry mode (partnership) and reserving full organic build for after the demand thesis is validated is exactly the kind of staged, risk-aware recommendation interviewers want to see. Case complete.",
      },
    ],
  },

  // ---------------- 5. Pricing ----------------
  {
    id: "case-cloudbeam-pricing",
    title: "CloudBeam SaaS Pricing",
    category: "pricing",
    difficulty: 4,
    clientBrief:
      "CloudBeam, a project-management SaaS company, currently charges a flat $20/user/month. They're considering a price increase to $25/user/month and want your recommendation.",
    startStageId: "s1",
    stages: [
      {
        id: "s1",
        interviewerText: "What would you want to know before evaluating this price increase?",
        freeResponsePrompt: "List your key questions.",
        freeResponseSample:
          "I'd want to know: (1) current customer count and revenue, (2) price elasticity - how much would a 25% price increase reduce volume/retention, (3) competitor pricing for similar products, (4) the variable cost per user (to understand the margin impact), and (5) whether the increase would apply to new customers only or existing ones too.",
        nextStageId: "s2",
      },
      {
        id: "s2",
        interviewerText:
          "Good list. CloudBeam has 50,000 paying users today. Variable cost (hosting/support) is about $4/user/month. Competitors charge between $22-30/user/month for similar products.",
        exhibit: {
          kind: "table",
          title: "Current State",
          columns: ["Metric", "Value"],
          rows: [
            ["Users", "50,000"],
            ["Price", "$20/user/month"],
            ["Variable cost", "$4/user/month"],
            ["Competitor range", "$22-30/user/month"],
          ],
        },
        choices: [
          { id: "c1", label: "Since $20 is below the competitor range, there's likely room to raise price without losing much volume", feedback: "Good read - CloudBeam is currently priced BELOW competitors, which suggests real room to move price up before hitting resistance.", isRecommended: true, nextStageId: "s3" },
          { id: "c2", label: "The competitor range is irrelevant to this decision", feedback: "Competitor pricing is a key reference point (the 'competitive anchor') - it's very relevant here, since CloudBeam is currently underpriced relative to the market.", nextStageId: "s3" },
        ],
      },
      {
        id: "s3",
        interviewerText:
          "Market research suggests the price increase to $25 (a 25% increase) would cause about 8% of users to churn.",
        choices: [
          { id: "c1", label: "Calculate the profit impact before concluding either way", feedback: "Exactly the right move - don't rely on intuition about a price change; run the numbers.", isRecommended: true, nextStageId: "s4" },
        ],
      },
      {
        id: "s4",
        interviewerText: "Let's run it. Current profit vs. proposed profit:",
        exhibit: {
          kind: "table",
          title: "Profit Comparison",
          columns: ["Scenario", "Users", "Price", "Contribution/User", "Total Monthly Contribution"],
          rows: [
            ["Current", "50,000", "$20", "$16", "$800,000"],
            ["Proposed", "46,000", "$25", "$21", "$966,000"],
          ],
        },
        choices: [
          { id: "c1", label: "The price increase raises total monthly contribution by ≈$166,000 (≈21%) despite losing users - recommend proceeding", feedback: "Correct - even after losing 8% of users, contribution rises substantially because contribution PER user grew much faster than volume fell.", isRecommended: true, nextStageId: "s5" },
          { id: "c2", label: "The price increase should be rejected because it loses 4,000 customers", feedback: "Losing customers alone isn't the right lens - the total CONTRIBUTION actually rose by ≈21% despite the customer loss, which is the more important number for this decision.", nextStageId: "s5" },
        ],
      },
      {
        id: "s5",
        interviewerText:
          "Right conclusion. What's one risk you'd flag to the client before they pull the trigger?",
        freeResponsePrompt: "Name a risk and a next step.",
        freeResponseSample:
          "Risk: the 8% churn estimate is a research projection, not observed behavior - real churn could be higher, especially if competitors respond with their own pricing moves or CloudBeam's highest-value customers are disproportionately price-sensitive. Next step: test the increase on new customers first, or a subset of existing customers via an A/B test, before rolling it out to the full base.",
        nextStageId: "s6",
      },
      {
        id: "s6",
        interviewerText: "Excellent - flagging estimation uncertainty and proposing a staged rollout (test before full commitment) is exactly the kind of risk-aware close that separates strong candidates. Case complete.",
      },
    ],
  },

  // ---------------- 6. Operations ----------------
  {
    id: "case-summit-operations",
    title: "Summit Auto Parts Plant",
    category: "operations",
    difficulty: 4,
    clientBrief:
      "Summit Auto Parts runs a manufacturing plant that has failed to meet output targets for 3 consecutive months, despite no reported equipment failures. They want to know why, and what to do.",
    startStageId: "s1",
    stages: [
      {
        id: "s1",
        interviewerText: "What would you want to look at first to diagnose a shortfall in plant output?",
        freeResponsePrompt: "Describe your approach.",
        freeResponseSample:
          "I'd map the production process into its stages and look at the capacity (units/hour) of each one, since output is capped by whichever stage is the bottleneck. I'd also check utilization/downtime and yield (defect rate) at each stage, since those affect effective throughput even if rated capacity looks fine.",
        nextStageId: "s2",
      },
      {
        id: "s2",
        interviewerText: "Good instinct. Here's the rated capacity of each stage in the process:",
        exhibit: {
          kind: "table",
          title: "Stage Capacity",
          columns: ["Stage", "Rated Capacity (units/hr)"],
          rows: [
            ["Stamping", "120"],
            ["Welding", "95"],
            ["Painting", "110"],
            ["Assembly", "100"],
            ["Quality Check", "105"],
          ],
        },
        choices: [
          { id: "c1", label: "Rated throughput should be capped at Welding, 95 units/hour", feedback: "Correct - Welding is the slowest rated stage, so it should be the theoretical bottleneck.", isRecommended: true, nextStageId: "s3" },
        ],
      },
      {
        id: "s3",
        interviewerText:
          "Right - 95/hr should be the theoretical max. But actual output has been running at just 68 units/hour. What would you investigate next?",
        choices: [
          { id: "c1", label: "Check for unplanned downtime or a hidden yield/defect problem somewhere in the line - the rated capacity isn't being achieved", feedback: "Exactly right - when actual output falls well below the theoretical bottleneck, something beyond rated capacity (downtime, defects/rework, staffing gaps) is likely the real story.", isRecommended: true, nextStageId: "s4" },
          { id: "c2", label: "Assume the 95/hr rated capacity number must be wrong and re-measure it", feedback: "Possible, but a large 27-unit gap between rated (95) and actual (68) more often points to downtime or quality issues than a measurement error - investigate those first.", nextStageId: "s4" },
        ],
      },
      {
        id: "s4",
        interviewerText:
          "Good call. Investigation reveals Welding has been experiencing frequent short stoppages - about 12 minutes of unplanned downtime per hour - due to an aging machine needing manual recalibration.",
        choices: [
          { id: "c1", label: "12 minutes/hour of downtime = 20% of the hour lost, which roughly explains the output gap (95 × 80% ≈ 76, close to the observed 68 with some further yield loss)", feedback: "Correct - that downtime largely explains the shortfall, with the remaining small gap likely attributable to rework/yield loss during recalibration cycles.", isRecommended: true, nextStageId: "s5" },
        ],
      },
      {
        id: "s5",
        interviewerText: "What would you recommend?",
        freeResponsePrompt: "Give your recommendation.",
        freeResponseSample:
          "I recommend Summit prioritize fixing or replacing the aging Welding machine causing the recalibration stoppages, since Welding is both the rated bottleneck AND the source of the extra downtime - this is the highest-leverage fix in the entire plant. Supporting facts: Welding's rated capacity (95/hr) already caps the line, and its 20% downtime is explaining most of the current 68/hr shortfall. Risk: replacing/upgrading the machine requires capital investment and downtime during installation. Next step: get a cost/timeline estimate for machine replacement vs. a cheaper preventive-maintenance program, and compare each option's payback against the value of recovered output.",
        nextStageId: "s6",
      },
      {
        id: "s6",
        interviewerText:
          "Strong close - you correctly identified that the fix has to target the bottleneck stage specifically, not just 'improve the plant' generally, and you weighed a capital fix against a cheaper alternative. Case complete.",
      },
    ],
  },

  // ---------------- 7. M&A ----------------
  {
    id: "case-vertex-acquisition",
    title: "Vertex Software Acquisition",
    category: "ma",
    difficulty: 5,
    clientBrief:
      "Vertex, a mid-sized enterprise software company, is considering acquiring a smaller competitor, DataLoop, for $400M. The board wants your recommendation.",
    startStageId: "s1",
    stages: [
      {
        id: "s1",
        interviewerText: "How would you structure your evaluation of this potential acquisition?",
        freeResponsePrompt: "Describe your approach.",
        freeResponseSample:
          "I'd use the M&A value equation: DataLoop's standalone value, plus realistic synergies (cost and revenue), minus integration costs and risk, compared against the $400M asking price. I'd also want to check strategic fit and diligence items like customer overlap/retention risk and cultural fit.",
        nextStageId: "s2",
      },
      {
        id: "s2",
        interviewerText: "Good. DataLoop's standalone value (based on its own cash flows) is estimated at $320M. What does that imply about the $400M price?",
        choices: [
          { id: "c1", label: "Vertex is paying an $80M premium over standalone value, which must be justified by synergies", feedback: "Correct - any price above standalone value has to be earned back through real, credible synergies, or the deal destroys value.", isRecommended: true, nextStageId: "s3" },
          { id: "c2", label: "The premium doesn't matter as long as Vertex can afford it", feedback: "Affordability isn't the same as value creation - paying above standalone value without sufficient synergies destroys shareholder value regardless of whether Vertex can afford the check." , nextStageId: "s3" },
        ],
      },
      {
        id: "s3",
        interviewerText:
          "Right. The deal team estimates $50M in cost synergies (eliminating duplicate infrastructure/teams) and $40M in revenue synergies (cross-selling DataLoop's product to Vertex's larger customer base), with $25M in one-time integration costs.",
        exhibit: {
          kind: "table",
          title: "Value Bridge",
          columns: ["Component", "Value"],
          rows: [
            ["Standalone value", "$320M"],
            ["Cost synergies", "+$50M"],
            ["Revenue synergies", "+$40M"],
            ["Integration costs", "−$25M"],
          ],
        },
        choices: [
          { id: "c1", label: "Total value ≈ $385M, which is still BELOW the $400M asking price", feedback: "Correct: $320M + $50M + $40M − $25M = $385M, which is $15M below the $400M price - on this math, Vertex would be overpaying.", isRecommended: true, nextStageId: "s4" },
        ],
      },
      {
        id: "s4",
        interviewerText:
          "Good catch - on paper, this deal slightly overpays. Which of the two synergy estimates would you scrutinize more heavily, and why?",
        choices: [
          { id: "c1", label: "Revenue synergies ($40M) - they depend on customer behavior and cross-sell execution, which is inherently less certain than eliminating duplicate cost", feedback: "Correct - revenue synergies are typically the less reliable of the two categories; discounting them appropriately often reveals deals are even further underwater than the headline math suggests.", isRecommended: true, nextStageId: "s5" },
          { id: "c2", label: "Cost synergies ($50M) - eliminating overlapping infrastructure is highly uncertain", feedback: "Cost synergies (eliminating known duplicate costs) are typically MORE reliable, not less, than revenue synergies which depend on uncertain customer behavior." , nextStageId: "s5" },
        ],
      },
      {
        id: "s5",
        interviewerText: "What is your final recommendation to the board?",
        freeResponsePrompt: "Give your recommendation.",
        freeResponseSample:
          "I recommend Vertex NOT proceed at the current $400M price. Supporting facts: (1) total estimated value is ≈$385M, already $15M below the asking price on the base case; (2) $40M of that value depends on revenue synergies, which are inherently less certain than cost synergies and could easily come in lower, widening the gap further. Risk: walking away could let a competitor acquire DataLoop instead. Next step: I'd recommend Vertex counter with a price closer to $350-370M, or negotiate an earn-out structure where part of the price is contingent on the revenue synergies actually materializing.",
        nextStageId: "s6",
      },
      {
        id: "s6",
        interviewerText:
          "Excellent close - discounting uncertain revenue synergies, comparing total value against price rigorously, and proposing a creative structure (earn-out) to bridge the gap is exactly the kind of sophisticated M&A judgment interviewers are listening for. Case complete.",
      },
    ],
  },
];

export function getCase(caseId: string): MiniCase | undefined {
  return MINI_CASES.find((c) => c.id === caseId);
}
