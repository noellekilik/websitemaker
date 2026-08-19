import { Skill } from "../types";
import { sq, opts } from "./qHelpers";

const M = "m7";

export const M7_SKILLS: Skill[] = [
  {
    id: "top-down-vs-bottom-up",
    code: "H.1",
    name: "Top-Down vs. Bottom-Up Sizing",
    moduleId: M,
    categoryId: "m7-sizing",
    summary: "The two fundamental approaches to estimating a market's size, and when to use each.",
    lesson: {
      whatIsIt: "Top-down sizing starts from a big, known number (like total population) and narrows down through filters. Bottom-up sizing starts from a small, granular unit (like revenue per store) and scales up.",
      whyItMatters: "Choosing the right approach — or triangulating with both — makes your estimate faster and more defensible.",
      formula: "Top-down: Population → filters → market size. Bottom-up: Unit economics × number of units → market size.",
      workedExample: {
        setup: "Size the U.S. market for artisanal coffee shops. Compare a top-down and bottom-up approach.",
        steps: [
          "Top-down: US population → % who drink coffee → % who prefer artisanal → spend per year → total market",
          "Bottom-up: avg revenue per artisanal coffee shop × estimated number of shops nationally",
        ],
        answer: "Both approaches should land in a similar range — if they don't, that's a signal to sanity-check your assumptions.",
      },
      commonTrap: "Using only one method and treating the output as precise, without a second method to sanity-check it.",
      yourTurn: {
        prompt: "Which approach starts from a single store's typical revenue and multiplies by store count: top-down or bottom-up?",
        kind: "short-answer",
        answer: "bottom-up",
        explanation: "Starting from a granular unit and scaling up is the definition of bottom-up sizing.",
      },
    },
    questions: [
      sq({
        skillId: "top-down-vs-bottom-up",
        level: 2,
        kind: "multiple-choice",
        prompt: "You're asked to size the market for electric vehicle charging stations. Which approach is more natural if you know the average revenue per charging station and roughly how many stations exist?",
        options: opts("Bottom-up", "Top-down", "Neither works", "You need both simultaneously, no exceptions"),
        answer: "a",
        steps: ["Starting from a per-unit figure (revenue per station) and a count of units is a bottom-up approach."],
        mistakeType: "Formula Selection",
      }),
      sq({
        skillId: "top-down-vs-bottom-up",
        level: 3,
        kind: "short-answer",
        prompt: "Why is it good practice to attempt BOTH a top-down and bottom-up estimate when time allows?",
        answer: ["triangulation", "sanity check", "cross-check the estimate"],
        steps: ["If the two independent methods land in a similar range, that increases confidence in the estimate; if they diverge significantly, it flags an assumption worth revisiting."],
        mistakeType: "Assumption",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "market-sizing-chain",
    code: "H.2",
    name: "The Sizing Chain: Population → Users → Units → Revenue",
    moduleId: M,
    categoryId: "m7-sizing",
    summary: "The core top-down chain: narrow from population to relevant population to users to frequency to annual units, optionally to revenue.",
    lesson: {
      whatIsIt: "This is the standard top-down sizing sequence: start with total population, narrow to the RELEVANT population, then to actual USERS, then apply FREQUENCY of use and units per use to get annual volume, then multiply by price for revenue.",
      whyItMatters: "This exact chain solves the vast majority of market sizing questions asked in real interviews.",
      formula: "Population → × relevant % → Relevant Population → × user % → Users → × frequency × units/use → Annual Units → × Price → Revenue",
      formulaNotes:
        "Rounded case assumptions (use only if the case doesn't give you a number): US population ≈ 340M, US households ≈ 136M, average household ≈ 2.5 people, US vehicles ≈ 280M, 52 weeks/year, 365 days/year, 12 months/year, ~250 working days/year. If the interviewer gives you an actual number, ALWAYS use theirs instead of the assumption.",
      workedExample: {
        setup: "Size the annual number of car washes purchased in the US.",
        steps: [
          "Population ≈ 340M (or better: US vehicles ≈ 280M, since car washes relate to cars, not people)",
          "Relevant vehicles (excluding those that never get washed) ≈ 100% × 280M",
          "Users: assume 40% of vehicle owners pay for a car wash ≈ 112M",
          "Frequency: assume 6x/year",
          "Annual car washes ≈ 112M × 6 ≈ 672M washes/year",
        ],
        answer: "≈ 670M car washes per year (order-of-magnitude estimate)",
      },
      commonTrap: "Applying the 'user %' directly to the total population without first narrowing to the relevant population (e.g., using total population instead of vehicle owners for a car-related question).",
      yourTurn: {
        prompt: "In the sizing chain, what comes immediately after 'Relevant Population'?",
        kind: "short-answer",
        answer: "users",
        explanation: "The chain is Population → Relevant Population → Users → Frequency → Units.",
      },
    },
    questions: [],
    generatorIds: ["gen-market-sizing"],
  },
  {
    id: "assumption-building",
    code: "H.3",
    name: "Building & Stating Assumptions",
    moduleId: M,
    categoryId: "m7-sizing",
    summary: "How to choose, state, and defend reasonable assumptions when exact data isn't available.",
    lesson: {
      whatIsIt: "An assumption is a reasonable, stated estimate you use to fill a gap in the data you weren't given — always flagged explicitly as an assumption, never presented as fact.",
      whyItMatters: "Interviewers are testing your judgment in choosing SENSIBLE assumptions and your discipline in stating them out loud, not your ability to recall exact statistics.",
      formula: "State it, ground it in logic, and be ready to adjust it if the interviewer provides real data.",
      workedExample: {
        setup: "You need to estimate what % of households own a pet, but weren't given data. What do you do?",
        steps: [
          "State your assumption explicitly: 'I'll assume roughly 60% of households own at least one pet, based on general awareness that pet ownership is common in the US.'",
          "Proceed with the calculation using that number.",
          "If the interviewer corrects you, immediately adjust and recalculate.",
        ],
        answer: "A clearly stated, reasonable assumption — not a guess presented as fact.",
      },
      commonTrap: "Presenting an assumption as if it were a known fact, or picking an assumption so far off that it undermines the whole estimate.",
      yourTurn: {
        prompt: "If the interviewer gives you an exact number that contradicts your rounded assumption, which should you use going forward?",
        kind: "short-answer",
        answer: "the interviewer's number",
        explanation: "Provided data always overrides a rounded case assumption.",
      },
    },
    questions: [
      sq({
        skillId: "assumption-building",
        level: 2,
        kind: "multiple-choice",
        prompt: "Which of these is the BEST way to state an assumption during a case?",
        options: opts(
          "\"I'll assume about 70% of office workers buy lunch out at least twice a week, based on typical urban office behavior — I can adjust if you have better data.\"",
          "\"Everyone buys lunch out twice a week.\"",
          "\"I don't know, can you just tell me the answer?\"",
          "Saying nothing and just using a number silently in your math"
        ),
        answer: "a",
        steps: ["A good assumption is explicitly flagged as an assumption, grounded in reasonable logic, and open to correction."],
        mistakeType: "Communication",
      }),
      sq({
        skillId: "assumption-building",
        level: 3,
        kind: "error-identification",
        prompt: "A candidate says: 'The average household has 2.5 people, so I'll assume every household buys exactly 2.5 units of the product.' What's wrong here?",
        options: opts(
          "It confuses a household SIZE assumption with a purchasing behavior assumption — these are unrelated and shouldn't be conflated",
          "2.5 people per household is factually impossible",
          "Nothing is wrong with this reasoning",
          "The number should be 340 million instead"
        ),
        answer: "a",
        steps: ["Household size is a demographic fact; how many units a household buys is a completely separate behavioral assumption that needs its own justification."],
        mistakeType: "Assumption",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "sanity-check-triangulation",
    code: "H.4",
    name: "Sanity Checking & Triangulation",
    moduleId: M,
    categoryId: "m7-sizing",
    summary: "Testing whether your final sizing estimate is plausible by checking it against a second angle or a known benchmark.",
    lesson: {
      whatIsIt: "Sanity checking means asking 'does this final number make sense?' — comparing it to a rough benchmark or a completely different calculation method (triangulation).",
      whyItMatters: "A wildly implausible answer (e.g., a market size bigger than GDP) signals a math or logic error — catching it yourself, before the interviewer does, is a strong signal.",
      formula: "Compare estimate to a known reference point (population, GDP, a competitor's actual revenue) or to a second, independently-derived estimate.",
      workedExample: {
        setup: "Your top-down estimate for the US premium pet food market is $4 trillion. Is this plausible?",
        steps: [
          "Compare to US GDP (~$27 trillion) — a single product category at ~15% of GDP is wildly implausible.",
          "This signals an error somewhere in the assumption chain — likely an overstated frequency or price assumption.",
        ],
        answer: "Not plausible — needs to be revisited before presenting as a final answer.",
      },
      commonTrap: "Presenting a final sizing number without pausing to ask whether it's a sensible order of magnitude.",
      yourTurn: {
        prompt: "If your estimate for a niche product category exceeds total US GDP, what should you do?",
        kind: "short-answer",
        answer: "revisit your assumptions",
        explanation: "An estimate that implausible signals an error in your calculation chain that needs correcting before presenting.",
      },
    },
    questions: [
      sq({
        skillId: "sanity-check-triangulation",
        level: 3,
        kind: "multiple-choice",
        prompt: "Which is the strongest sanity check for a bottom-up estimate of 'number of pizza restaurants in the US'?",
        options: opts(
          "Compare it to a rough top-down estimate based on pizza consumption per capita",
          "Assume it's correct because the math was done carefully",
          "Round the final number to the nearest million",
          "Multiply the answer by 2 to be safe"
        ),
        answer: "a",
        steps: ["Triangulating with an independent top-down method is the strongest sanity check — it tests the CONCLUSION, not just the arithmetic."],
        mistakeType: "Assumption",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "population-vs-household-sizing",
    code: "H.5",
    name: "Choosing the Right Sizing Unit: Population, Household, Customer, Store, or Capacity",
    moduleId: M,
    categoryId: "m7-sizing",
    summary: "Not every market should be sized starting from raw population — sometimes households, existing customers, stores, or capacity are the better starting unit.",
    lesson: {
      whatIsIt: "Different products are naturally purchased or used by different units: some by individuals (population-based), some by families (household-based), some by existing customers of another product, some limited by physical stores, and some limited by production capacity.",
      whyItMatters: "Picking the wrong base unit leads to systematically wrong estimates — e.g., sizing 'refrigerators sold per year' based on population instead of households would overstate the market by ~2.5x.",
      formula: "Population-based: per-person products (toothpaste). Household-based: shared-use products (refrigerators, WiFi routers). Customer-based: attach-rate products (phone cases, given # of phone owners). Store-based: capacity-limited by physical locations. Capacity-based: limited by production capability.",
      workedExample: {
        setup: "Should you size the US refrigerator market starting from population or households?",
        steps: [
          "Refrigerators are shared by an entire household, not purchased per person.",
          "Starting from population would overcount by roughly the average household size (~2.5x).",
          "Households (≈136M) is the correct base unit.",
        ],
        answer: "Household-based sizing is correct here, not population-based.",
      },
      commonTrap: "Defaulting to population-based sizing for every product, even when the product is naturally household-shared, store-limited, or capacity-constrained.",
      yourTurn: {
        prompt: "Should 'number of new car purchases per year' be sized off population, or off households/vehicle-owning units?",
        kind: "short-answer",
        answer: "household or vehicle-owning unit basis",
        explanation: "Cars are typically owned at the household level, so household-based (or existing vehicle fleet-based) sizing is more accurate than raw population.",
      },
    },
    questions: [
      sq({
        skillId: "population-vs-household-sizing",
        level: 3,
        kind: "multiple-choice",
        prompt: "You're sizing the market for a new premium coffee maker (one purchase serves an entire household). What's the right base unit?",
        options: opts("Households (≈136M in the US)", "Total population (≈340M)", "Number of Starbucks locations", "Number of coffee farms"),
        answer: "a",
        steps: ["A coffee maker is a shared household appliance, not an individually-owned item — household count is the correct base."],
        mistakeType: "Assumption",
      }),
      sq({
        skillId: "population-vs-household-sizing",
        level: 4,
        kind: "multiple-choice",
        prompt: "You're sizing 'annual movie theater ticket sales' but a chain says it's capacity-constrained (theaters are consistently sold out). What's the best sizing approach?",
        options: opts(
          "Capacity-based: seats × shows per day × days per year × typical fill rate",
          "Population-based only",
          "Household-based only",
          "Ignore capacity constraints entirely"
        ),
        answer: "a",
        steps: ["When a business is capacity-constrained, demand-side sizing (population, households) can overstate the achievable market — physical capacity is the binding constraint."],
        mistakeType: "Assumption",
      }),
    ],
    generatorIds: [],
  },
];
