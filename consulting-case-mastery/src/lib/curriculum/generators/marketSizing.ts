import type { QuestionGenerator } from "@/lib/types";
import { makeRng, randInt, randChoice } from "@/lib/random";
import { buildQuestion, scaleForBeginner } from "./helpers";
import { formatMoney } from "@/lib/format";

/** Rounded case assumptions - clearly labeled as approximations, and always
 * overridden if a case provides its own figure. */
export const CASE_ASSUMPTIONS = [
  { label: "U.S. population", value: "≈ 340 million" },
  { label: "U.S. households", value: "≈ 136 million" },
  { label: "Average U.S. household size", value: "≈ 2.5 people" },
  { label: "U.S. registered vehicles", value: "≈ 280 million" },
  { label: "Weeks per year", value: "52" },
  { label: "Days per year", value: "365" },
  { label: "Months per year", value: "12" },
  { label: "Working days per year", value: "≈ 250" },
];

const PRODUCTS = ["premium coffee subscriptions", "electric toothbrushes", "meal-kit deliveries", "pet insurance policies", "home security systems", "car washes", "streaming subscriptions", "gym memberships"];

export const topDownSizing: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "ms-top-down";
  const totalMarket = randInt(rng, 20, 500) * 1_000_000_000;
  const relevantPct = randChoice(rng, [8, 12, 18, 25, 35]);
  const targetSharePct = randChoice(rng, [2, 3, 5, 8, 10]);
  const relevant = totalMarket * (relevantPct / 100);
  const target = relevant * (targetSharePct / 100);

  return buildQuestion({
    skillId,
    difficulty,
    context: `TOP-DOWN approach: The total U.S. market for a product category is ${formatMoney(totalMarket)}. Your client's addressable segment is ${relevantPct}% of that total. The client is targeting a ${targetSharePct}% share of the addressable segment in year one.`,
    prompt: "What revenue should the client target in year one?",
    correctValue: Math.round(target),
    tolerance: target * 0.08,
    unit: "$",
    explanationSteps: [
      { label: "Step 1 (start big)", detail: `Total market = ${formatMoney(totalMarket)}` },
      { label: "Step 2 (narrow down)", detail: `Addressable segment = ${formatMoney(totalMarket)} × ${relevantPct}% = ${formatMoney(relevant)}` },
      { label: "Step 3 (apply target)", detail: `Year-one target = ${formatMoney(relevant)} × ${targetSharePct}% = ${formatMoney(target)}` },
    ],
    whyItMatters: "Top-down sizing starts from a known total and narrows down with successive filters - fast when a credible total market figure exists.",
    commonTrap: "Applying the target share percentage to the TOTAL market instead of to the already-narrowed addressable segment.",
    mentalShortcut: "Top-down is a funnel: total → addressable → target. Each step multiplies by the PREVIOUS result, never the original total.",
    hints: ["Narrow the total market down to the addressable segment first.", "Then apply the target share to that smaller, addressable number - not the original total.", `${formatMoney(totalMarket)} × ${relevantPct}% × ${targetSharePct}%`],
    mistakeType: "structure",
  });
};

export const bottomUpSizing: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "ms-bottom-up";
  const product = randChoice(rng, PRODUCTS);
  const population = scaleForBeginner(randInt(rng, 2, 30) * 1_000_000, opts?.beginnerMode);
  const relevantPct = randChoice(rng, [40, 50, 60, 70]);
  const usagePct = randChoice(rng, [10, 15, 20, 25, 30]);
  const freqPerYear = randChoice(rng, [4, 6, 12, 24, 52]);
  const price = randChoice(rng, [8, 15, 25, 40, 60]);

  const relevant = population * (relevantPct / 100);
  const users = relevant * (usagePct / 100);
  const annualRevenue = users * freqPerYear * price;

  return buildQuestion({
    skillId,
    difficulty,
    context: `BOTTOM-UP approach for ${product} in a city of ${population.toLocaleString()} people:\n• ${relevantPct}% are in the relevant demographic\n• Of those, ${usagePct}% would actually buy the product\n• Buyers purchase ${freqPerYear} times per year at $${price} per purchase`,
    prompt: "What is the estimated ANNUAL market revenue?",
    correctValue: Math.round(annualRevenue),
    tolerance: annualRevenue * 0.1,
    unit: "$",
    explanationSteps: [
      { label: "Step 1: relevant population", detail: `${population.toLocaleString()} × ${relevantPct}% = ${Math.round(relevant).toLocaleString()}` },
      { label: "Step 2: users", detail: `${Math.round(relevant).toLocaleString()} × ${usagePct}% = ${Math.round(users).toLocaleString()} buyers` },
      { label: "Step 3: annual units", detail: `${Math.round(users).toLocaleString()} buyers × ${freqPerYear} purchases/year = ${Math.round(users * freqPerYear).toLocaleString()} purchases` },
      { label: "Step 4: revenue", detail: `${Math.round(users * freqPerYear).toLocaleString()} × $${price} = ${formatMoney(annualRevenue)}` },
    ],
    whyItMatters: "Bottom-up is THE standard market-sizing chain: population → relevant population → users → frequency → units → revenue.",
    commonTrap: "Skipping the frequency step and treating each buyer as making exactly one purchase per year.",
    mentalShortcut: "Write the chain as a literal sequence of multiplications and round each factor before multiplying, not after.",
    hints: ["Work through each filter in order: population, then relevant %, then usage %.", "Don't forget to multiply by purchase frequency before applying price.", "Chain: Population × Relevant% × Usage% × Frequency × Price"],
    mistakeType: "structure",
  });
};

export const populationBasedSizing: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "ms-population-based";
  const usPopulation = 340_000_000;
  const pctInSegment = randChoice(rng, [3, 5, 8, 12, 18]);
  const segment = usPopulation * (pctInSegment / 100);

  return buildQuestion({
    skillId,
    difficulty,
    context: `Using the rounded case assumption of U.S. population ≈ 340 million, assume ${pctInSegment}% fall into your target demographic.`,
    prompt: "Approximately how many people are in the target demographic?",
    correctValue: Math.round(segment),
    tolerance: segment * 0.1,
    unit: "people",
    explanationSteps: [{ label: "Step 1", detail: `340,000,000 × ${pctInSegment}% ≈ ${Math.round(segment).toLocaleString()}` }],
    whyItMatters: "Population-based sizing is the most common starting anchor for consumer-facing market sizing questions.",
    commonTrap: "Treating 340 million as an exact figure rather than a rounded planning assumption - and forgetting to say so out loud in an interview.",
    mentalShortcut: "340M is a memorized anchor - if the case gives you a different population figure, always use THEIRS instead.",
    hints: ["U.S. population ≈ 340 million (a rounded case assumption).", `Multiply by ${pctInSegment}%.`],
    mistakeType: "assumption",
  });
};

export const householdBasedSizing: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "ms-household-based";
  const households = 136_000_000;
  const adoptionPct = randChoice(rng, [5, 8, 12, 15, 20]);
  const pricePerYear = randChoice(rng, [50, 80, 120, 180, 300]);
  const adopters = households * (adoptionPct / 100);
  const revenue = adopters * pricePerYear;

  return buildQuestion({
    skillId,
    difficulty,
    context: `Using the rounded assumption of ≈136 million U.S. households, assume ${adoptionPct}% adopt a new home product at $${pricePerYear}/year each.`,
    prompt: "What is the estimated annual market size in dollars?",
    correctValue: Math.round(revenue),
    tolerance: revenue * 0.1,
    unit: "$",
    explanationSteps: [
      { label: "Step 1", detail: `136,000,000 households × ${adoptionPct}% = ${Math.round(adopters).toLocaleString()} adopting households` },
      { label: "Step 2", detail: `${Math.round(adopters).toLocaleString()} × $${pricePerYear}/year = ${formatMoney(revenue)}` },
    ],
    whyItMatters: "Household-based sizing fits products purchased once per household (appliances, home services, insurance) rather than per person.",
    commonTrap: "Using population instead of households for a product that's bought once per HOUSEHOLD, not once per person - this can overstate the market by 2-3x.",
    mentalShortcut: "Ask: 'does each person buy this, or does each household buy ONE?' That decides population- vs. household-based sizing.",
    hints: ["U.S. households ≈ 136 million (rounded assumption).", "Multiply by the adoption rate, then by annual price."],
    mistakeType: "assumption",
  });
};

export const customerBasedSizing: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "ms-customer-based";
  const existingCustomers = scaleForBeginner(randInt(rng, 50, 900) * 1000, opts?.beginnerMode);
  const attachRate = randChoice(rng, [10, 15, 20, 30, 40]);
  const price = randChoice(rng, [30, 60, 100, 150]);
  const attachedRevenue = existingCustomers * (attachRate / 100) * price;

  return buildQuestion({
    skillId,
    difficulty,
    context: `A retailer with ${existingCustomers.toLocaleString()} existing customers wants to size the market for a new add-on service. Estimated attach rate is ${attachRate}%, priced at $${price}/year.`,
    prompt: "What is the estimated annual revenue opportunity from the existing customer base?",
    correctValue: Math.round(attachedRevenue),
    tolerance: attachedRevenue * 0.08,
    unit: "$",
    explanationSteps: [
      { label: "Step 1", detail: `${existingCustomers.toLocaleString()} × ${attachRate}% attach rate = ${Math.round(existingCustomers * (attachRate / 100)).toLocaleString()} adopters` },
      { label: "Step 2", detail: `${Math.round(existingCustomers * (attachRate / 100)).toLocaleString()} × $${price} = ${formatMoney(attachedRevenue)}` },
    ],
    whyItMatters: "Customer-based sizing anchors on a company's OWN base rather than the whole population - common in cross-sell/upsell cases.",
    commonTrap: "Sizing off the total addressable population when the case is specifically about selling MORE to existing customers.",
    mentalShortcut: "If the client already has a customer list, start there instead of the general population - it's a much more defensible anchor.",
    hints: ["Start from the company's existing customer count, not the general population.", "Apply the attach rate, then the price."],
    mistakeType: "assumption",
  });
};

export const storeBasedSizing: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "ms-store-based";
  const stores = randInt(rng, 500, 5000);
  const dailyCustomers = randInt(rng, 80, 400);
  const attachPct = randChoice(rng, [5, 8, 12, 18]);
  const price = randChoice(rng, [4, 6, 9, 12]);
  const daysPerYear = 365;

  const annualCustomerVisits = stores * dailyCustomers * daysPerYear;
  const buyers = annualCustomerVisits * (attachPct / 100);
  const revenue = buyers * price;

  return buildQuestion({
    skillId,
    difficulty,
    context: `A chain has ${stores.toLocaleString()} stores nationally, each serving ~${dailyCustomers} customers/day. A new impulse-buy item is expected to be purchased by ${attachPct}% of customers at $${price} each.`,
    prompt: "What is the estimated ANNUAL revenue from this new item, across all stores?",
    correctValue: Math.round(revenue),
    tolerance: revenue * 0.1,
    unit: "$",
    explanationSteps: [
      { label: "Step 1: annual visits", detail: `${stores.toLocaleString()} stores × ${dailyCustomers}/day × 365 days ≈ ${Math.round(annualCustomerVisits).toLocaleString()} visits/year` },
      { label: "Step 2: buyers", detail: `${Math.round(annualCustomerVisits).toLocaleString()} × ${attachPct}% = ${Math.round(buyers).toLocaleString()} purchases` },
      { label: "Step 3: revenue", detail: `${Math.round(buyers).toLocaleString()} × $${price} = ${formatMoney(revenue)}` },
    ],
    whyItMatters: "Store-based sizing is the standard chain for retail/restaurant footprint questions: stores × traffic × days × attach rate × price.",
    commonTrap: "Forgetting to annualize daily traffic (× 365) before applying the attach rate.",
    mentalShortcut: "Build the chain left to right: store count → daily traffic → annualize → attach rate → price.",
    hints: ["First find total annual customer visits (stores × daily traffic × 365).", "Then apply the attach rate to get buyers.", "Finally multiply by price."],
    mistakeType: "structure",
  });
};

export const capacityBasedSizing: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "ms-capacity-based";
  const seats = randInt(rng, 80, 400);
  const turnsPerDay = randChoice(rng, [1.5, 2, 2.5, 3]);
  const utilizationPct = randChoice(rng, [55, 65, 75, 85]);
  const avgTicket = randChoice(rng, [15, 25, 40, 60]);
  const daysPerYear = 365;

  const maxDailyCovers = seats * turnsPerDay;
  const actualDailyCovers = maxDailyCovers * (utilizationPct / 100);
  const annualRevenue = actualDailyCovers * daysPerYear * avgTicket;

  return buildQuestion({
    skillId,
    difficulty,
    context: `A restaurant has ${seats} seats, turns tables ${turnsPerDay}× per day at full capacity, but only runs at ${utilizationPct}% utilization. Average ticket is $${avgTicket}.`,
    prompt: "What is estimated ANNUAL revenue for this single location?",
    correctValue: Math.round(annualRevenue),
    tolerance: annualRevenue * 0.1,
    unit: "$",
    explanationSteps: [
      { label: "Step 1: max daily covers", detail: `${seats} seats × ${turnsPerDay} turns = ${maxDailyCovers.toLocaleString()} max covers/day` },
      { label: "Step 2: actual covers", detail: `${maxDailyCovers.toLocaleString()} × ${utilizationPct}% utilization = ${Math.round(actualDailyCovers).toLocaleString()} covers/day` },
      { label: "Step 3: annual revenue", detail: `${Math.round(actualDailyCovers).toLocaleString()} × 365 days × $${avgTicket} = ${formatMoney(annualRevenue)}` },
    ],
    whyItMatters: "Capacity-based sizing (seats/beds/machines × throughput × utilization) is the standard approach for restaurants, hotels, and physical-capacity businesses.",
    commonTrap: "Using MAXIMUM capacity instead of applying the realistic utilization rate.",
    mentalShortcut: "Max capacity × utilization = actual throughput - always apply utilization before annualizing.",
    hints: ["Find maximum daily capacity first (seats × turns).", "Apply the utilization rate to get REALISTIC daily output.", "Annualize, then apply average price."],
    mistakeType: "assumption",
  });
};

export const assumptionRecall: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "ms-assumption-building";
  const item = randChoice(rng, CASE_ASSUMPTIONS);
  const distractors = CASE_ASSUMPTIONS.filter((a) => a.label !== item.label).sort(() => rng() - 0.5).slice(0, 3).map((a) => a.value);
  const choices = [item.value, ...distractors].sort(() => rng() - 0.5);

  return buildQuestion({
    skillId,
    difficulty,
    type: "multiple-choice",
    prompt: `What is the standard ROUNDED case assumption for: "${item.label}"?`,
    choices,
    correctChoiceIndexes: [choices.indexOf(item.value)],
    explanationSteps: [
      { label: "Memorize", detail: `${item.label} ≈ ${item.value}` },
      { label: "Important caveat", detail: "This is a rounded planning assumption for when a case gives you NO other figure. If the case provides its own number, always use the case's number instead." },
    ],
    whyItMatters: "Having a small set of memorized anchors lets you size markets instantly instead of guessing wildly.",
    commonTrap: "Treating these numbers as precise facts rather than rounded assumptions - and failing to state that assumption out loud.",
    mentalShortcut: "You only need ~8 anchor numbers memorized to handle the vast majority of sizing cases.",
    hints: ["This is one of a small set of standard rounded assumptions.", "State it as an assumption, not a fact, in a real interview."],
    mistakeType: "assumption",
  });
};

export const sanityChecking: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "ms-sanity-checking";
  const scenarios = [
    {
      claim: "Your bottom-up estimate implies every U.S. household buys this $200 product 15 times per year.",
      correct: "Fails the sanity check - 15 purchases/year of the same $200 item per household is implausibly frequent.",
      wrong: ["Passes the sanity check - the math is internally consistent.", "Cannot be evaluated without more data.", "Passes because $200 is a reasonable price."],
    },
    {
      claim: "Your estimate implies the target company would need 140% market share to hit its 5-year revenue goal.",
      correct: "Fails the sanity check - no company can exceed 100% share; the estimate or goal needs revisiting.",
      wrong: ["Passes - some markets allow over 100% share.", "Passes if the company is the market leader.", "Cannot be evaluated without more data."],
    },
    {
      claim: "Your top-down and bottom-up estimates for the same market land within 15% of each other.",
      correct: "Passes the sanity check - independent methods landing close together is a strong signal of a credible estimate.",
      wrong: ["Fails - the two methods should match exactly.", "Fails - any gap between methods invalidates both.", "Cannot be evaluated without more data."],
    },
    {
      claim: "Your estimate implies the average customer visits a coffee shop 40 times per DAY.",
      correct: "Fails the sanity check - 40 visits per day is physically implausible for a single customer.",
      wrong: ["Passes - frequent customers are common in coffee retail.", "Passes because coffee is a habitual purchase.", "Cannot be evaluated without more data."],
    },
  ];
  const s = randChoice(rng, scenarios);
  const choices = [s.correct, ...s.wrong].sort(() => rng() - 0.5);

  return buildQuestion({
    skillId,
    difficulty,
    type: "multiple-choice",
    context: s.claim,
    prompt: "Does this estimate pass or fail a sanity check - and why?",
    choices,
    correctChoiceIndexes: [choices.indexOf(s.correct)],
    explanationSteps: [{ label: "Sanity checking", detail: s.correct }],
    whyItMatters: "The best candidates always pressure-test their own number before presenting it - this single habit separates strong performances from average ones.",
    commonTrap: "Presenting an implausible number with full confidence instead of catching it yourself.",
    mentalShortcut: "Ask: would this number make sense if I said it out loud to a non-expert? Check implied frequency, implied share, and order of magnitude.",
    hints: ["Check implied frequency of purchase - is it humanly plausible?", "Check implied market share - can it exceed 100%?", "Compare to a second method if you have one."],
    mistakeType: "interpretation",
  });
};

export const triangulation: QuestionGenerator = (difficulty, opts) => {
  const rng = makeRng(opts?.seed);
  const skillId = "ms-triangulation";
  const bottomUp = randInt(rng, 40, 90) * 1_000_000;
  const topDown = Math.round(bottomUp * (1 + randInt(rng, -20, 20) / 100));
  const midpoint = (bottomUp + topDown) / 2;

  return buildQuestion({
    skillId,
    difficulty,
    context: `Bottom-up sizing gives ${formatMoney(bottomUp)}. Top-down sizing gives ${formatMoney(topDown)}.`,
    prompt: "As a reasonable single estimate to present to the client, what value would you triangulate to? (enter the midpoint, rounded to the nearest million)",
    correctValue: Math.round(midpoint / 1_000_000) * 1_000_000,
    tolerance: Math.max(2_000_000, midpoint * 0.05),
    unit: "$",
    explanationSteps: [
      { label: "Step 1", detail: `Two independent methods gave ${formatMoney(bottomUp)} and ${formatMoney(topDown)}.` },
      { label: "Step 2", detail: `Triangulating between them (roughly the midpoint) gives ≈ ${formatMoney(midpoint)}.` },
      { label: "Why this matters", detail: "Presenting a range with a midpoint estimate is more credible than either single method alone, and shows you cross-checked your work." },
    ],
    whyItMatters: "Triangulation - cross-checking two independent sizing methods - is what separates a defensible market-sizing answer from a lucky guess.",
    commonTrap: "Picking only the more favorable (usually the higher) number instead of presenting a range or a reconciled midpoint.",
    mentalShortcut: "When two methods roughly agree, take the midpoint and present both original numbers as a supporting range.",
    hints: ["Average the two independent estimates.", "In an interview you'd present this as a RANGE, with the midpoint as your point estimate."],
    mistakeType: "interpretation",
  });
};
