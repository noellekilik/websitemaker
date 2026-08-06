/* ==========================================================================
   CaseCracked practice chatbot
   Rule-based interview simulator (no external API / no real AI backend).
   Everything below runs entirely in the browser.
   ========================================================================== */

const FIRMS = [
  { id: "mckinsey", name: "McKinsey & Company", group: "MBB" },
  { id: "bcg", name: "Boston Consulting Group (BCG)", group: "MBB" },
  { id: "bain", name: "Bain & Company", group: "MBB" },
  { id: "deloitte", name: "Deloitte Consulting", group: "Big Four" },
  { id: "pwc", name: "PwC", group: "Big Four" },
  { id: "ey", name: "EY-Parthenon", group: "Big Four" },
  { id: "kpmg", name: "KPMG", group: "Big Four" },
  { id: "oliverwyman", name: "Oliver Wyman", group: "Boutique" },
  { id: "marsh", name: "Marsh McLennan", group: "Boutique" },
  { id: "spencerstuart", name: "Spencer Stuart", group: "Boutique" },
  { id: "lek", name: "L.E.K. Consulting", group: "Boutique" },
  { id: "atkearney", name: "A.T. Kearney", group: "Boutique" },
  { id: "rolandberger", name: "Roland Berger", group: "Boutique" },
];

const FIRM_NAME = Object.fromEntries(FIRMS.map(f => [f.id, f.name]));

/* -------------------------------------------------------------------------
   Case bank
   Each "case" type case walks: clarify -> framework -> exhibit -> quant -> recommend -> done
   Each "behavioral" type case walks a fixed list of questions -> done
   ------------------------------------------------------------------------- */

const CASES = [
  {
    id: "apparel-entry",
    type: "case",
    firms: ["mckinsey", "oliverwyman", "atkearney"],
    industry: "Retail / Market Entry",
    title: "Athletic Apparel — Southeast Asia Market Entry",
    persona: "Priya, Senior Manager",
    prompt:
      "Our client is a mid-sized U.S. athletic apparel brand with $400M in annual revenue. They're considering entering the Southeast Asian market over the next 3 years and want our recommendation on whether to enter and, if so, how. Where would you like to start?",
    clarify: [
      { kws: ["goal", "objective", "why"], a: "The client's primary goal is long-term revenue growth — U.S. growth has flattened over the last two years." },
      { kws: ["revenue", "size", "how big", "financ"], a: "$400M in global revenue, roughly 90% from North America today." },
      { kws: ["competit"], a: "Nike, Adidas, and several fast-growing local brands (e.g., Anta, Li-Ning) are already active in the region." },
      { kws: ["timeline", "when", "how long"], a: "The client wants a market presence within 3 years." },
      { kws: ["profit", "margin"], a: "Current global gross margin is about 45%, in line with industry norms." },
      { kws: ["countr", "which market", "region"], a: "Assume the client is open to any Southeast Asian market — that's part of what we're being asked to figure out." },
    ],
    frameworkBuckets: [
      { key: "market", label: "Market attractiveness (size, growth, demand trends)", kws: ["market size", "growth", "demand", "demographic", "income", "attractive"] },
      { key: "competition", label: "Competitive landscape", kws: ["competit", "market share", "incumbent", "local brand"] },
      { key: "capability", label: "Client capabilities & right to win", kws: ["capab", "strength", "brand", "supply chain", "distribution", "right to win"] },
      { key: "entry", label: "Entry mode & operating model", kws: ["entry mode", "joint venture", "partner", "acquisition", "e-commerce", "retail", "franchis"] },
      { key: "financial", label: "Financial case (cost, investment, return)", kws: ["cost", "investment", "roi", "payback", "financial", "capex"] },
      { key: "risk", label: "Risks (regulatory, currency, execution)", kws: ["risk", "regulat", "tariff", "currency", "execution"] },
    ],
    exhibit: {
      title: "Exhibit: Regional Market Snapshot",
      rows: [
        ["Market", "Athletic apparel TAM", "5-yr CAGR", "Client's est. addressable share if it enters"],
        ["Vietnam", "$1.2B", "11%", "4%"],
        ["Indonesia", "$2.8B", "9%", "3%"],
        ["Thailand", "$1.0B", "6%", "5%"],
      ],
    },
    quant: {
      question:
        "If the client enters Vietnam and captures its estimated 4% addressable share of the $1.2B market by year 3, roughly what annual revenue would that generate? Show your math and give a number.",
      answerRange: [40000000, 56000000],
      unit: "USD",
      explanation: "4% of $1.2B ≈ $48M in annual revenue by year 3 — anywhere from about $40M–$56M is a reasonable estimate depending on rounding.",
    },
    idealAnswer:
      "Recommend entry, prioritizing Vietnam first given the strongest CAGR and a defensible addressable share, using a partnership/joint-venture entry mode to navigate distribution and regulatory hurdles, with a phased rollout into Indonesia and Thailand once the operating model is proven. Flag currency and tariff risk as key watch items.",
    hints: {
      clarify: "Ask about the client's goal, current financial position, and the competitive landscape before you structure anything.",
      framework: "Cover market attractiveness, competition, the client's right to win, entry mode, financials, and risk — that's a MECE structure for a market entry case.",
      quant: "Multiply the TAM by the addressable share percentage. Round cleanly and state your assumption out loud.",
      recommend: "Lead with your recommendation, then give 2-3 supporting reasons and one risk to watch.",
    },
  },
  {
    id: "airline-profit",
    type: "case",
    firms: ["bain", "lek", "rolandberger"],
    industry: "Travel & Transportation / Profitability",
    title: "Regional Airline — Profit Decline",
    persona: "Marcus, Case Team Lead",
    prompt:
      "Our client is a regional airline. Profits are down 30% year-over-year despite flat revenue. The CEO wants to know why and what to do about it. How would you approach this?",
    clarify: [
      { kws: ["revenue"], a: "Revenue is flat at $900M over the last year." },
      { kws: ["cost"], a: "Total costs are up about 12% year-over-year." },
      { kws: ["fuel"], a: "Fuel costs rose sharply, up 20% year-over-year, and represent about 25% of total costs." },
      { kws: ["competit"], a: "Two low-cost carriers entered the client's top 3 routes in the last 18 months." },
      { kws: ["route", "network"], a: "The client flies a hub-and-spoke network across 40 domestic routes." },
      { kws: ["goal", "objective"], a: "The CEO wants profitability restored to prior-year levels within 12 months." },
    ],
    frameworkBuckets: [
      { key: "revenue", label: "Revenue drivers (pricing, volume, mix, routes)", kws: ["price", "pricing", "volume", "load factor", "route", "mix", "revenue"] },
      { key: "cost", label: "Cost drivers (fuel, labor, maintenance, fixed vs variable)", kws: ["cost", "fuel", "labor", "maintenance", "fixed cost", "variable cost"] },
      { key: "external", label: "External / market factors (competition, fuel prices, regulation)", kws: ["competit", "market", "regulat", "external", "macro"] },
      { key: "ops", label: "Operational efficiency (utilization, delays, network design)", kws: ["efficien", "utilization", "delay", "network", "operat"] },
    ],
    exhibit: {
      title: "Exhibit: Cost Breakdown, This Year vs. Last Year",
      rows: [
        ["Cost category", "Last year ($M)", "This year ($M)", "% change"],
        ["Fuel", "180", "216", "+20%"],
        ["Labor", "260", "270", "+4%"],
        ["Maintenance", "90", "95", "+6%"],
        ["Other", "190", "199", "+5%"],
      ],
    },
    quant: {
      question:
        "Total costs last year were $720M. If costs are up 12% overall this year, what are total costs this year, in dollars?",
      answerRange: [795000000, 810000000],
      unit: "USD",
      explanation: "$720M × 1.12 ≈ $806M in total costs this year.",
    },
    idealAnswer:
      "The profit decline is driven primarily by a 20% spike in fuel costs plus new low-cost competition pressuring pricing on key routes. Recommend a fuel-hedging program, targeted fare/network adjustments on the 3 contested routes, and a review of underutilized hub capacity, while avoiding across-the-board cuts that could hurt service on profitable routes.",
    hints: {
      clarify: "Separate revenue-side questions from cost-side questions early — profit issues usually have both.",
      framework: "A profitability case almost always splits into revenue drivers and cost drivers, plus external context.",
      quant: "This is a straightforward percentage increase — apply the 12% to the prior-year cost base.",
      recommend: "Tie your recommendation back to the biggest driver you found in the data, not just a generic list of ideas.",
    },
  },
  {
    id: "cpg-ma",
    type: "case",
    firms: ["bcg", "deloitte", "ey"],
    industry: "Consumer Goods / M&A Due Diligence",
    title: "Snack Foods Co. — Acquisition Due Diligence",
    persona: "Sam, Engagement Manager",
    prompt:
      "Our client, a large consumer goods company, is considering acquiring a mid-sized organic snack foods brand for $250M. They want our view on whether the deal makes sense. What's your first move?",
    clarify: [
      { kws: ["why", "goal", "rationale"], a: "The client wants to expand into the fast-growing 'better-for-you' snacking category." },
      { kws: ["target", "revenue", "size of target"], a: "The target generates $60M in annual revenue with 18% EBITDA margin." },
      { kws: ["growth"], a: "The target has grown revenue 25% annually for the past 3 years." },
      { kws: ["synerg"], a: "Not yet estimated — that's part of what we need to figure out." },
      { kws: ["competit"], a: "The better-for-you snacking category has several strong regional players but no dominant national leader yet." },
      { kws: ["price", "valuation", "multiple"], a: "The $250M offer implies roughly a 4x revenue multiple." },
    ],
    frameworkBuckets: [
      { key: "strategic", label: "Strategic fit (does it match client's goals/portfolio?)", kws: ["strategic", "fit", "portfolio", "goal"] },
      { key: "market", label: "Target market attractiveness & growth", kws: ["market", "growth", "category", "trend"] },
      { key: "financial", label: "Financial health of target & deal economics", kws: ["financ", "valuation", "multiple", "ebitda", "margin", "price"] },
      { key: "synergy", label: "Synergies (cost & revenue)", kws: ["synerg", "cost saving", "cross-sell", "distribution"] },
      { key: "risk", label: "Integration & execution risk", kws: ["integrat", "risk", "culture", "execution"] },
    ],
    exhibit: {
      title: "Exhibit: Target Financials",
      rows: [
        ["Metric", "Value"],
        ["Revenue", "$60M"],
        ["EBITDA margin", "18%"],
        ["Offer price", "$250M"],
        ["Est. annual cost synergies", "$8M"],
      ],
    },
    quant: {
      question:
        "The target's EBITDA is 18% of $60M revenue. If the client can realize $8M in annual cost synergies on top of that, what is the combined pro-forma EBITDA figure in dollars?",
      answerRange: [17000000, 19500000],
      unit: "USD",
      explanation: "18% × $60M = $10.8M base EBITDA, plus $8M synergies ≈ $18.8M pro-forma EBITDA.",
    },
    idealAnswer:
      "The deal is directionally attractive given the target's strong growth and category momentum, but the 4x revenue multiple is only justified if the $8M in synergies is realistic and integration risk is well-managed. Recommend proceeding to deeper diligence on synergy assumptions and brand/culture fit before finalizing at this price.",
    hints: {
      clarify: "In M&A cases, always separate strategic rationale questions from financial/valuation questions.",
      framework: "Cover strategic fit, market attractiveness, financials/valuation, synergies, and integration risk.",
      quant: "Compute base EBITDA first (margin × revenue), then add synergies on top.",
      recommend: "State a clear go/no-go/conditional stance — don't just summarize the facts.",
    },
  },
  {
    id: "hospital-ops",
    type: "case",
    firms: ["pwc", "kpmg", "deloitte"],
    industry: "Healthcare / Operations",
    title: "Regional Hospital Network — Cost Reduction",
    persona: "Rachel, Director",
    prompt:
      "Our client operates a network of 6 regional hospitals. The board has asked for a plan to cut operating costs by 10% over 18 months without affecting patient care quality. How would you structure this?",
    clarify: [
      { kws: ["cost", "current cost", "budget"], a: "Total annual operating costs are $500M across the network." },
      { kws: ["biggest", "largest cost", "breakdown"], a: "Staffing (60%), supplies (20%), facilities (12%), and admin/overhead (8%)." },
      { kws: ["quality", "patient"], a: "Patient satisfaction and readmission rates must stay flat or improve — that's a hard constraint." },
      { kws: ["timeline"], a: "18 months, as stated." },
      { kws: ["staff", "labor"], a: "Staffing costs have grown faster than patient volume over the past 2 years." },
    ],
    frameworkBuckets: [
      { key: "staffing", label: "Staffing efficiency (scheduling, overtime, skill mix)", kws: ["staff", "labor", "schedul", "overtime", "skill mix"] },
      { key: "procurement", label: "Procurement / supply chain costs", kws: ["supply", "procurement", "vendor", "purchasing"] },
      { key: "facilities", label: "Facilities & administrative overhead", kws: ["facilit", "overhead", "admin", "real estate"] },
      { key: "process", label: "Process / operational efficiency (throughput, care pathways)", kws: ["process", "throughput", "pathway", "efficien", "workflow"] },
      { key: "quality", label: "Quality & risk safeguards", kws: ["quality", "risk", "patient care", "safety"] },
    ],
    exhibit: {
      title: "Exhibit: Cost Structure ($500M total)",
      rows: [
        ["Category", "Share of cost", "Annual $"],
        ["Staffing", "60%", "$300M"],
        ["Supplies", "20%", "$100M"],
        ["Facilities", "12%", "$60M"],
        ["Admin/Overhead", "8%", "$40M"],
      ],
    },
    quant: {
      question:
        "The target is a 10% reduction on $500M in total costs. If staffing (at $300M) absorbs half of that total reduction target, how many dollars need to come from staffing efficiencies?",
      answerRange: [24000000, 26000000],
      unit: "USD",
      explanation: "10% of $500M = $50M total target; half of that from staffing = $25M.",
    },
    idealAnswer:
      "Focus the largest share of savings on staffing efficiency (scheduling and overtime reduction) given it's 60% of cost base, paired with a procurement renegotiation program, while explicitly monitoring patient satisfaction and readmission metrics as guardrails throughout implementation.",
    hints: {
      clarify: "Get the cost breakdown early — you can't prioritize savings buckets without it.",
      framework: "Structure around the major cost buckets (staffing, supplies, facilities) plus a quality safeguard category.",
      quant: "Find the total dollar target first, then apply the staffing share to it.",
      recommend: "Prioritize the biggest lever first and explicitly address the quality constraint.",
    },
  },
  {
    id: "rideshare-growth",
    type: "case",
    firms: ["bcg", "bain", "mckinsey"],
    industry: "Technology / Growth Strategy",
    title: "Ride-Share Startup — Growth Strategy",
    persona: "Diego, Project Leader",
    prompt:
      "Our client is a ride-share app operating in 15 U.S. cities. Growth has slowed and investors want a plan to reaccelerate. Where do you want to begin?",
    clarify: [
      { kws: ["growth", "slow", "how slow"], a: "User growth has slowed from 40% to 8% year-over-year." },
      { kws: ["revenue", "model", "monetiz"], a: "The client earns a 20% commission on each ride." },
      { kws: ["competit"], a: "Uber and Lyft are the dominant national players; the client is a smaller regional challenger." },
      { kws: ["market", "size", "tam"], a: "The 15 cities represent a combined addressable market of roughly 30 million riders." },
      { kws: ["retention", "churn"], a: "Rider retention after 3 months is around 35%, below the ~50% industry benchmark." },
    ],
    frameworkBuckets: [
      { key: "acquisition", label: "New user acquisition (channels, CAC)", kws: ["acqui", "cac", "marketing", "channel", "new user"] },
      { key: "retention", label: "Retention & engagement", kws: ["retention", "churn", "engagement", "repeat"] },
      { key: "expansion", label: "Geographic / segment expansion", kws: ["expan", "new market", "new cit", "segment"] },
      { key: "monetization", label: "Monetization / pricing", kws: ["monetiz", "pricing", "commission", "revenue per user"] },
      { key: "competitive", label: "Competitive response", kws: ["competit", "differentiat", "moat"] },
    ],
    exhibit: {
      title: "Exhibit: Funnel Snapshot",
      rows: [
        ["Stage", "Value"],
        ["App downloads / month", "500,000"],
        ["Convert to first ride", "25%"],
        ["Active after 3 months", "35% of first-ride users"],
      ],
    },
    quant: {
      question:
        "Of 500,000 monthly downloads, 25% convert to a first ride, and 35% of those are still active after 3 months. Roughly how many riders from a single month's cohort are still active after 3 months?",
      answerRange: [40000, 46000],
      unit: "riders",
      explanation: "500,000 × 25% = 125,000 first rides; 125,000 × 35% ≈ 43,750 active riders after 3 months.",
    },
    idealAnswer:
      "The core issue is retention, not acquisition — the funnel shows strong download volume but a steep drop-off after the first ride. Recommend a rider loyalty/rewards program and targeted re-engagement campaigns before increasing acquisition spend, since pouring more users into a leaky funnel wastes CAC.",
    hints: {
      clarify: "Growth cases usually hinge on acquisition vs. retention — find out which one is actually broken.",
      framework: "Cover acquisition, retention, expansion, monetization, and competitive response.",
      quant: "Work through the funnel stage by stage: downloads → first ride → still active.",
      recommend: "Diagnose which part of the funnel is the real bottleneck before recommending a fix.",
    },
  },
  {
    id: "reinsurance-risk",
    type: "case",
    firms: ["marsh"],
    industry: "Insurance & Risk / Reinsurance Pricing",
    title: "Coastal Property Insurer — Reinsurance & Risk Exposure",
    persona: "Elena, Client Advisor",
    prompt:
      "Our client is a mid-sized property insurer with heavy exposure along the Gulf Coast. Hurricane losses have risen and their reinsurance renewal is coming up in 6 months. They want our view on how to restructure their risk transfer program. How would you approach this?",
    clarify: [
      { kws: ["exposure", "how much", "portfolio"], a: "The client insures roughly $8B in total insured value (TIV) along the Gulf Coast." },
      { kws: ["loss", "claims", "history"], a: "Annual hurricane-related losses have risen from $40M to $95M over the past 3 years." },
      { kws: ["reinsurance", "current program", "structure"], a: "They currently cede risk through a single quota-share treaty covering 30% of losses." },
      { kws: ["goal", "objective"], a: "The client wants to reduce earnings volatility while keeping reinsurance costs manageable." },
      { kws: ["budget", "cost", "premium"], a: "Current annual reinsurance premium spend is about $60M." },
    ],
    frameworkBuckets: [
      { key: "exposure", label: "Risk exposure & concentration analysis", kws: ["exposure", "concentrat", "geograph", "tiv"] },
      { key: "structure", label: "Reinsurance program structure (quota share vs. excess-of-loss, layers)", kws: ["quota", "excess", "layer", "structure", "treaty"] },
      { key: "pricing", label: "Pricing & cost of capital", kws: ["pric", "premium", "cost of capital", "cede"] },
      { key: "capital", label: "Capital adequacy & regulatory constraints", kws: ["capital", "solvency", "regulat"] },
      { key: "market", label: "Reinsurance market conditions", kws: ["market condition", "reinsurance market", "capacity", "hard market", "soft market"] },
    ],
    exhibit: {
      title: "Exhibit: Loss Experience by Year",
      rows: [
        ["Year", "Hurricane losses", "Ceded (30% quota share)", "Retained by client"],
        ["Year 1", "$40M", "$12M", "$28M"],
        ["Year 3 (latest)", "$95M", "$28.5M", "$66.5M"],
      ],
    },
    quant: {
      question:
        "Under the current 30% quota-share treaty, if losses next year are projected at $110M, how much would the client retain after ceding 30% to reinsurers?",
      answerRange: [75000000, 79000000],
      unit: "USD",
      explanation: "30% of $110M = $33M ceded; $110M − $33M = $77M retained.",
    },
    idealAnswer:
      "Recommend layering in an excess-of-loss treaty above the existing quota share to cap tail-risk exposure from severe hurricane seasons, since a flat 30% quota share leaves the client with rapidly growing retained losses as severity increases. Pair this with tighter geographic underwriting limits in the highest-concentration coastal zones.",
    hints: {
      clarify: "Insurance/reinsurance cases hinge on understanding the current program structure before proposing changes.",
      framework: "Cover exposure concentration, program structure, pricing, capital adequacy, and reinsurance market conditions.",
      quant: "Apply the cession percentage to projected losses, then subtract to find retained losses.",
      recommend: "Reinsurance recommendations should address both cost and volatility — not just one.",
    },
  },
  {
    id: "spencer-behavioral",
    type: "behavioral",
    firms: ["spencerstuart"],
    industry: "Executive Search / Leadership Assessment",
    title: "Leadership & Executive Presence Interview",
    persona: "Katherine, Consultant",
    prompt:
      "Spencer Stuart interviews don't use market-sizing cases — they assess leadership track record, judgment, and executive presence through structured behavioral questions. I'll ask a few; answer using the STAR method (Situation, Task, Action, Result). Let's begin.",
    questions: [
      "Tell me about a time you led a team through a significant organizational change. What was the situation, and what did you do?",
      "Describe a time you had to make a high-stakes decision with incomplete information. What was your reasoning process?",
      "Tell me about a time you had to influence a senior stakeholder who initially disagreed with you. How did you handle it?",
      "Describe your biggest professional setback. What did you learn, and how did it change how you lead?",
    ],
  },
];

/* -------------------------------------------------------------------------
   Guides content (static reference material, always visible)
   ------------------------------------------------------------------------- */

const GUIDES = [
  {
    firm: "mckinsey", group: "mbb",
    format: "Interviewer-led, 2 one-on-one case interviews + a Solve (imbellus) assessment",
    focus: "Structured problem-solving, MECE frameworks, quantitative rigor, clear synthesis",
    tips: "Practice building a tailored framework in under 90 seconds. McKinsey interviewers steer the conversation — stay flexible and follow their lead rather than forcing your own script.",
    sample: "\"Our client is a global airline losing market share on transatlantic routes. Where would you start?\"",
  },
  {
    firm: "bcg", group: "mbb",
    format: "Candidate-led case interviews + a written case (Chatham House style) in later rounds",
    focus: "Ownership of case structure, hypothesis-driven thinking, business intuition",
    tips: "Since you drive the case, practice proposing next steps yourself rather than waiting to be prompted. BCG also weighs your ability to synthesize a written case packet quickly.",
    sample: "\"A retailer wants to know if it should open 50 new stores next year. How would you figure that out?\"",
  },
  {
    firm: "bain", group: "mbb",
    format: "Candidate-led case + a written case study + the Bain quantitative screening test",
    focus: "Commercial judgment, structured quant work, teamwork signals",
    tips: "Bain places heavy weight on 'would I want to work with this person.' Practice narrating your thinking out loud, not just your answer.",
    sample: "\"A private equity client is evaluating whether to acquire a regional grocery chain. Walk me through your approach.\"",
  },
  {
    firm: "deloitte", group: "big4",
    format: "Business Case Study group exercise + one-on-one behavioral/case video interview",
    focus: "Collaboration in group settings, client-ready communication, structured slides",
    tips: "The group case rewards people who build on others' ideas and manage airtime well — being the loudest voice isn't the goal. Practice summarizing a group's output concisely.",
    sample: "\"Group exercise: Your team has 20 minutes to recommend whether a retailer should expand into direct-to-consumer sales.\"",
  },
  {
    firm: "pwc", group: "big4",
    format: "Case study interview + situational judgement test + group exercise (varies by practice area)",
    focus: "Client-centric reasoning, practical recommendations, teamwork under time pressure",
    tips: "PwC cases tend to be more grounded in real client documents (memos, emails, data tables) — practice extracting the key fact from a busy exhibit quickly.",
    sample: "\"Review this client email and exhibit — what would you flag as the top 3 risks in this expansion plan?\"",
  },
  {
    firm: "ey", group: "big4",
    format: "Case interview (EY-Parthenon strategy track) + behavioral interview + possible group case",
    focus: "Strategic thinking for EY-Parthenon roles, broader client service orientation for core EY",
    tips: "EY-Parthenon cases lean closer to MBB-style strategy cases. Core EY consulting interviews weigh behavioral fit and client-service mindset more heavily.",
    sample: "\"A mid-market manufacturer wants to assess whether to reshore production. What's your framework?\"",
  },
  {
    firm: "kpmg", group: "big4",
    format: "Case study + assessment centre (group tasks, written exercise, partner interview)",
    focus: "Practical business judgment, teamwork, presentation skills",
    tips: "KPMG's assessment centres often include a written business case you present to a partner — rehearse condensing analysis into a 3-5 minute verbal summary.",
    sample: "\"Prepare a 5-minute recommendation on whether this mid-sized bank should invest in a new digital platform.\"",
  },
  {
    firm: "oliverwyman", group: "boutique",
    format: "One candidate-led case + one interviewer-led case, often quant-heavy given OW's actuarial/financial-services roots",
    focus: "Rigorous quantitative reasoning, comfort with financial-services and risk topics",
    tips: "Oliver Wyman cases frequently involve pricing, risk, or financial-services scenarios — brush up on basic insurance, banking, and asset management concepts even if you're not from that background.",
    sample: "\"A regional bank wants to reprice its small-business lending book. How would you think about it?\"",
  },
  {
    firm: "marsh", group: "boutique",
    format: "Business acumen case discussion focused on risk, insurance, and client advisory scenarios (not a classic profitability case)",
    focus: "Understanding of risk transfer, insurance/reinsurance concepts, client relationship judgment",
    tips: "Marsh McLennan interviews reward candidates who can reason about risk exposure and mitigation in plain language — you don't need an actuarial background, but you should be comfortable with basic insurance concepts.",
    sample: "\"A client's property portfolio is increasingly exposed to climate risk. How would you advise them to restructure their coverage?\"",
  },
  {
    firm: "spencerstuart", group: "boutique",
    format: "Structured behavioral / leadership assessment interview — no market-sizing case",
    focus: "Executive presence, leadership track record, judgment under ambiguity, STAR-structured storytelling",
    tips: "Prepare 4-6 detailed leadership stories in advance (change management, high-stakes decisions, conflict, setbacks) and practice telling each in under 2 minutes using STAR.",
    sample: "\"Tell me about a time you had to lead a team through a decision you personally disagreed with.\"",
  },
  {
    firm: "lek", group: "boutique",
    format: "Candidate-led case interviews, strong emphasis on commercial due diligence scenarios",
    focus: "Private-equity-style commercial due diligence, market sizing, quant precision",
    tips: "L.E.K. does a lot of PE commercial due diligence work — practice cases framed around 'should an investor buy this company' rather than pure corporate strategy.",
    sample: "\"A PE firm is evaluating a specialty pharmacy chain. Is this a good investment?\"",
  },
  {
    firm: "atkearney", group: "boutique",
    format: "Case interview + a short quantitative/data interpretation exercise",
    focus: "Operations and supply-chain fluency, structured problem solving",
    tips: "A.T. Kearney has deep roots in operations and procurement work — practice cases involving supply chains, manufacturing, and cost structures specifically.",
    sample: "\"A manufacturer's supplier costs have spiked 15%. What would you do?\"",
  },
  {
    firm: "rolandberger", group: "boutique",
    format: "Case interview with a strong European/industrial-strategy flavor, sometimes conducted partly in a second language",
    focus: "Industrial and automotive-sector fluency, structured European-style case approach",
    tips: "Roland Berger cases often draw on automotive, industrial, or energy-transition scenarios — light familiarity with these sectors goes a long way.",
    sample: "\"An automotive supplier needs a strategy for the shift to electric vehicles. Where would you start?\"",
  },
];

window.FIRMS = FIRMS;
window.CASES = CASES;
window.GUIDES = GUIDES;
window.FIRM_NAME = FIRM_NAME;

/* -------------------------------------------------------------------------
   Chat engine
   ------------------------------------------------------------------------- */

const ChatEngine = (() => {
  let session = null;

  const els = {};

  function init() {
    els.firmSelect = document.getElementById("firmSelect");
    els.caseSelect = document.getElementById("caseSelect");
    els.startBtn = document.getElementById("startCaseBtn");
    els.hintBtn = document.getElementById("hintBtn");
    els.restartBtn = document.getElementById("restartBtn");
    els.chatLog = document.getElementById("chatLog");
    els.chatEmpty = document.getElementById("chatEmpty");
    els.quickActions = document.getElementById("chatQuickActions");
    els.chatForm = document.getElementById("chatForm");
    els.chatInput = document.getElementById("chatInput");
    els.sendBtn = document.getElementById("chatSendBtn");
    els.metaFormat = document.getElementById("metaFormat");
    els.metaPersona = document.getElementById("metaPersona");

    if (!els.firmSelect) return;

    populateFirmSelect();
    populateCaseSelect();

    els.firmSelect.addEventListener("change", populateCaseSelect);
    els.startBtn.addEventListener("click", startCase);
    els.hintBtn.addEventListener("click", showHint);
    els.restartBtn.addEventListener("click", () => startCase());
    els.chatForm.addEventListener("submit", onSubmit);
  }

  function populateFirmSelect() {
    els.firmSelect.innerHTML = FIRMS.map(f => `<option value="${f.id}">${f.name}</option>`).join("");
  }

  function populateCaseSelect() {
    const firmId = els.firmSelect.value;
    const matches = CASES.filter(c => c.firms.includes(firmId));
    els.caseSelect.innerHTML = matches.map(c => `<option value="${c.id}">${c.title}</option>`).join("");
    if (matches.length === 0) {
      els.caseSelect.innerHTML = `<option value="">No case available yet for this firm</option>`;
    }
  }

  function startCase() {
    const caseId = els.caseSelect.value;
    const caseObj = CASES.find(c => c.id === caseId);
    if (!caseObj) return;

    session = {
      case: caseObj,
      stage: caseObj.type === "behavioral" ? "behavioral" : "clarify",
      qIndex: 0,
      metrics: { clarifyingQs: 0, frameworkHits: new Set(), quantCorrect: null, behavioralAnswers: 0 },
    };

    els.chatEmpty.style.display = "none";
    els.chatLog.innerHTML = "";
    els.hintBtn.disabled = false;
    els.restartBtn.disabled = false;
    els.chatInput.disabled = false;
    els.sendBtn.disabled = false;
    els.chatInput.value = "";
    els.chatInput.focus();

    els.metaFormat.textContent = caseObj.type === "behavioral" ? "Behavioral / leadership assessment" : "Case interview";
    els.metaPersona.textContent = `${caseObj.persona} — ${FIRM_NAME[caseObj.firms[0]]}`;

    addSystemMsg(`${caseObj.title} · ${caseObj.industry}`);
    addBotMsg(caseObj.prompt);

    if (caseObj.type === "behavioral") {
      setQuickActions([]);
    } else {
      setQuickActions([
        { label: "I'm ready to share my framework →", action: goToFramework },
      ]);
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    const text = els.chatInput.value.trim();
    if (!text || !session) return;
    addUserMsg(text);
    els.chatInput.value = "";
    handleMessage(text);
  }

  function handleMessage(text) {
    const s = session;
    if (!s) return;

    if (s.case.type === "behavioral") {
      handleBehavioral(text);
      return;
    }

    switch (s.stage) {
      case "clarify":
        handleClarify(text);
        break;
      case "framework":
        handleFramework(text);
        break;
      case "quant":
        handleQuant(text);
        break;
      case "recommend":
        handleRecommend(text);
        break;
      default:
        break;
    }
  }

  function handleClarify(text) {
    const s = session;
    s.metrics.clarifyingQs += 1;
    const lower = text.toLowerCase();
    const match = s.case.clarify.find(c => c.kws.some(k => lower.includes(k)));
    setTimeout(() => {
      if (match) {
        addBotMsg(match.a);
      } else {
        addBotMsg("Good question — assume standard industry conditions unless we've told you otherwise. Let's move on when you're ready.");
      }
    }, 300);
  }

  function goToFramework() {
    session.stage = "framework";
    addSystemMsg("Framework stage");
    addBotMsg("Great — walk me through how you'd structure this problem.");
    setQuickActions([]);
  }

  function handleFramework(text) {
    const s = session;
    const lower = text.toLowerCase();
    s.case.frameworkBuckets.forEach(b => {
      if (b.kws.some(k => lower.includes(k))) s.metrics.frameworkHits.add(b.key);
    });

    setTimeout(() => {
      const hitList = s.case.frameworkBuckets.map(b => {
        const hit = s.metrics.frameworkHits.has(b.key);
        return `<li class="${hit ? "hit" : "miss"}">${hit ? "✔" : "○"} ${b.label}</li>`;
      }).join("");
      addFeedback("Framework check", hitList);
      addBotMsg("Solid starting structure. Let's look at some data.");
      showExhibit();
    }, 400);
  }

  function showExhibit() {
    const s = session;
    s.stage = "quant";
    const ex = s.case.exhibit;
    const table = `<table class="exhibit-table"><tbody>${ex.rows.map((r, i) =>
      `<tr>${r.map(cell => `<${i === 0 ? "th" : "td"}>${cell}</${i === 0 ? "th" : "td"}>`).join("")}</tr>`
    ).join("")}</tbody></table>`;
    setTimeout(() => {
      addExhibit(ex.title, table);
      addBotMsg(s.case.quant.question);
    }, 300);
  }

  function handleQuant(text) {
    const s = session;
    const nums = text.replace(/,/g, "").match(/-?\d+(\.\d+)?/g);
    const value = nums ? parseFloat(nums[nums.length - 1]) : null;
    let scaled = value;
    if (value !== null && /\bmillion\b|\bm\b/i.test(text) && value < 100000) scaled = value * 1000000;
    if (value !== null && /\bbillion\b|\bb\b/i.test(text) && value < 1000) scaled = value * 1000000000;

    const [lo, hi] = s.case.quant.answerRange;
    const inRange = scaled !== null && scaled >= lo && scaled <= hi;
    s.metrics.quantCorrect = inRange;

    setTimeout(() => {
      if (inRange) {
        addBotMsg(`That checks out. ${s.case.quant.explanation}`);
      } else if (value === null) {
        addBotMsg(`I didn't catch a number in that — try stating your final estimate as a figure. For reference: ${s.case.quant.explanation}`);
      } else {
        addBotMsg(`Not quite — here's the math: ${s.case.quant.explanation}`);
      }
      s.stage = "recommend";
      addBotMsg("Alright, let's wrap up. Based on everything we've discussed, what's your recommendation to the client?");
    }, 400);
  }

  function handleRecommend(text) {
    const s = session;
    s.metrics.recommendationLength = text.length;
    s.stage = "done";
    setTimeout(() => {
      addBotMsg("Thanks — here's how that compares to a strong model answer:");
      addFeedback("Model answer", `<li>${s.case.idealAnswer}</li>`);
      renderScorecard();
    }, 400);
  }

  function renderScorecard() {
    const s = session;
    const totalBuckets = s.case.frameworkBuckets.length;
    const hitBuckets = s.metrics.frameworkHits.size;
    const items = [
      `<li class="${s.metrics.clarifyingQs >= 2 ? "hit" : "miss"}">${s.metrics.clarifyingQs >= 2 ? "✔" : "○"} Asked clarifying questions before structuring (${s.metrics.clarifyingQs} asked)</li>`,
      `<li class="${hitBuckets >= Math.ceil(totalBuckets * 0.6) ? "hit" : "miss"}">${hitBuckets >= Math.ceil(totalBuckets * 0.6) ? "✔" : "○"} Built a MECE framework (${hitBuckets}/${totalBuckets} key areas covered)</li>`,
      `<li class="${s.metrics.quantCorrect ? "hit" : "miss"}">${s.metrics.quantCorrect ? "✔" : "○"} Quant answer in the right range</li>`,
      `<li class="${s.metrics.recommendationLength > 60 ? "hit" : "miss"}">${s.metrics.recommendationLength > 60 ? "✔" : "○"} Gave a substantive final recommendation</li>`,
    ].join("");
    addFeedback("Session scorecard", items);
    setQuickActions([
      { label: "Try another case", action: () => document.getElementById("caseSelect").focus() },
      { label: "Switch firm", action: () => document.getElementById("firmSelect").focus() },
    ]);
    els.chatInput.disabled = true;
    els.sendBtn.disabled = true;
  }

  function handleBehavioral(text) {
    const s = session;
    s.metrics.behavioralAnswers += 1;
    const lower = text.toLowerCase();
    const hasResult = /result|outcome|impact|led to|increased|reduced|improved|grew|saved/.test(lower);

    setTimeout(() => {
      if (!hasResult) {
        addBotMsg("Good context — but what was the measurable result or outcome? Interviewers here weigh the 'R' in STAR heavily.");
        return;
      }
      s.qIndex += 1;
      if (s.qIndex < s.case.questions.length) {
        addBotMsg("Good — clear result. Next question:");
        setTimeout(() => addBotMsg(s.case.questions[s.qIndex]), 300);
      } else {
        addBotMsg("That's all the questions I have. Here's your session feedback:");
        const items = [
          `<li class="hit">✔ Answered ${s.qIndex} of ${s.case.questions.length} leadership questions</li>`,
          `<li class="${s.metrics.behavioralAnswers >= s.case.questions.length ? "hit" : "miss"}">${s.metrics.behavioralAnswers >= s.case.questions.length ? "✔" : "○"} Included measurable outcomes in your answers</li>`,
          `<li>Tip: keep refining each story to under 2 minutes spoken, and always name the concrete result.</li>`,
        ].join("");
        addFeedback("Session scorecard", items);
        setQuickActions([
          { label: "Restart this interview", action: () => startCase() },
        ]);
        els.chatInput.disabled = true;
        els.sendBtn.disabled = true;
      }
    }, 400);
  }

  function showHint() {
    if (!session) return;
    const s = session;
    let hint = "Take your time and think out loud — structure matters more than speed.";
    if (s.case.type === "behavioral") {
      hint = "Structure your answer as Situation → Task → Action → Result, and make sure the Result is quantified.";
    } else if (s.case.hints && s.case.hints[s.stage]) {
      hint = s.case.hints[s.stage];
    }
    addSystemMsg(`💡 ${hint}`);
  }

  /* DOM helpers */
  function addBotMsg(text) {
    const el = document.createElement("div");
    el.className = "msg msg-bot";
    el.textContent = text;
    els.chatLog.appendChild(el);
    scrollDown();
  }
  function addUserMsg(text) {
    const el = document.createElement("div");
    el.className = "msg msg-user";
    el.textContent = text;
    els.chatLog.appendChild(el);
    scrollDown();
  }
  function addSystemMsg(text) {
    const el = document.createElement("div");
    el.className = "msg msg-system";
    el.textContent = text;
    els.chatLog.appendChild(el);
    scrollDown();
  }
  function addFeedback(title, listHtml) {
    const el = document.createElement("div");
    el.className = "msg msg-feedback";
    el.innerHTML = `<h4>${title}</h4><ul>${listHtml}</ul>`;
    els.chatLog.appendChild(el);
    scrollDown();
  }
  function addExhibit(title, tableHtml) {
    const el = document.createElement("div");
    el.className = "msg msg-feedback";
    el.innerHTML = `<h4>${title}</h4>${tableHtml}`;
    els.chatLog.appendChild(el);
    scrollDown();
  }
  function scrollDown() {
    els.chatLog.scrollTop = els.chatLog.scrollHeight;
  }
  function setQuickActions(actions) {
    els.quickActions.innerHTML = "";
    actions.forEach(a => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "qa-btn";
      btn.textContent = a.label;
      btn.addEventListener("click", a.action);
      els.quickActions.appendChild(btn);
    });
  }

  return { init };
})();

document.addEventListener("DOMContentLoaded", ChatEngine.init);
