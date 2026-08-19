import { Skill } from "../types";
import { sq, opts } from "./qHelpers";

const M = "m10";

export const M10_SKILLS: Skill[] = [
  {
    id: "pricing-approaches",
    code: "K.1",
    name: "Three Pricing Approaches",
    moduleId: M,
    categoryId: "m10-pricing",
    summary: "Cost-based, competitor-based, and value-based pricing — the three lenses used to set a price.",
    lesson: {
      whatIsIt: "Cost-based pricing sets price as cost plus a markup. Competitor-based pricing sets price relative to what rivals charge. Value-based pricing sets price based on how much value the customer perceives/receives.",
      whyItMatters: "Most real pricing decisions triangulate all three — knowing the floor (cost), the reference point (competitors), and the ceiling (value) tells you the full feasible range.",
      formula: "Cost-based: Price = Cost + Markup. Competitor-based: Price ≈ Competitor Price ± differentiation. Value-based: Price ≤ Perceived Value.",
      workedExample: {
        setup: "A company's cost is $20/unit, its main competitor charges $35, and customer research suggests they'd pay up to $45 for the differentiated features. Where should price land?",
        steps: [
          "Cost-based floor: must exceed $20 to be profitable",
          "Competitor reference: $35 is the market norm",
          "Value-based ceiling: customers would pay up to $45 given the differentiation",
          "A defensible price sits above cost, likely near or above the competitor price, bounded by the value ceiling — e.g., $38-42",
        ],
        answer: "A price in the $38-$42 range is well-supported by all three lenses.",
      },
      commonTrap: "Using only ONE pricing lens (usually cost-based) and ignoring what competitors charge or what value customers actually perceive.",
      yourTurn: {
        prompt: "Setting a price based on what customers say they'd be willing to pay for a feature is which pricing approach?",
        kind: "short-answer",
        answer: "value-based",
        explanation: "Pricing anchored to perceived customer value is value-based pricing.",
      },
    },
    questions: [
      sq({
        skillId: "pricing-approaches",
        level: 2,
        kind: "matching",
        prompt: "Match each pricing decision to its approach.",
        matchPairs: [
          { left: "Price = manufacturing cost × 1.5", right: "Cost-based" },
          { left: "Price set 5% below the market leader", right: "Competitor-based" },
          { left: "Price set based on customer willingness-to-pay research", right: "Value-based" },
        ],
        answer: {
          "Price = manufacturing cost × 1.5": "Cost-based",
          "Price set 5% below the market leader": "Competitor-based",
          "Price set based on customer willingness-to-pay research": "Value-based",
        },
        steps: ["Each pricing decision is anchored to a distinct one of the three classic approaches."],
        mistakeType: "Formula Selection",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "price-floor-ceiling",
    code: "K.2",
    name: "Price Floor, Reference Point & Ceiling",
    moduleId: M,
    categoryId: "m10-pricing",
    summary: "The three anchors that bound a feasible price range: cost (floor), competitors (reference), and perceived value (ceiling).",
    lesson: {
      whatIsIt: "The price floor is the minimum price needed to cover costs (usually variable cost, sometimes fully-loaded cost). The competitive reference point is what similar products charge. The value ceiling is the maximum a customer would pay given the value they perceive.",
      whyItMatters: "Any defensible price recommendation should be checked against all three: below the floor loses money, above the ceiling loses customers.",
      formula: "Cost (Floor) ≤ Price ≤ Perceived Value (Ceiling), informed by Competitor Reference Point",
      workedExample: {
        setup: "Variable cost is $15. Competitors charge $30. Customers say they'd pay up to $40 for the product's unique features. What's a reasonable price range?",
        steps: [
          "Floor: must exceed $15 to contribute positively",
          "Reference: $30 is the going market rate",
          "Ceiling: $40 is what customers say they'd tolerate",
          "A defensible range is roughly $28-38, balancing competitiveness and value capture",
        ],
        answer: "Roughly $28-$38, informed by all three anchors.",
      },
      commonTrap: "Setting a price above the ceiling just because costs and competitor prices would allow it — perceived value ultimately caps what customers will pay.",
      yourTurn: {
        prompt: "If a proposed price is below the cost floor, what happens to unit economics?",
        kind: "short-answer",
        answer: "negative / loses money",
        explanation: "Pricing below cost means the company loses money on every unit sold.",
      },
    },
    questions: [
      sq({
        skillId: "price-floor-ceiling",
        level: 3,
        kind: "multiple-choice",
        prompt: "A product's variable cost is $50. Competitors charge $80. A proposed price of $45 is being considered. What's the issue?",
        options: opts(
          "It's below the cost floor — every unit sold would lose money",
          "It's too close to the competitor price",
          "There is no issue",
          "It's above the value ceiling"
        ),
        answer: "a",
        steps: ["$45 is below the $50 variable cost floor — this price would generate negative contribution on every unit."],
        mistakeType: "Formula Selection",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "elasticity-concept",
    code: "K.3",
    name: "Price Elasticity (Conceptual)",
    moduleId: M,
    categoryId: "m10-pricing",
    summary: "How sensitive demand is to a price change — and why that sensitivity determines whether a price increase helps or hurts revenue.",
    lesson: {
      whatIsIt: "Elasticity describes how much quantity demanded changes in response to a price change. If demand is elastic, a small price increase causes a large volume drop. If demand is inelastic, volume barely changes with price.",
      whyItMatters: "Whether a price increase grows or shrinks revenue depends entirely on elasticity — the same price move can have opposite outcomes for different products.",
      formula: "Elastic: %ΔVolume > %ΔPrice (volume very sensitive). Inelastic: %ΔVolume < %ΔPrice (volume not very sensitive).",
      workedExample: {
        setup: "A company raises price 10%. For an inelastic product, volume falls only 2%. Does revenue rise or fall?",
        steps: [
          "New revenue relative to old ≈ (1.10) × (0.98) = 1.078",
          "Revenue rises about 7.8% — the price increase outweighs the small volume loss",
        ],
        answer: "Revenue rises — this is the hallmark of inelastic demand.",
      },
      commonTrap: "Assuming a price increase always raises revenue, or always lowers it — it depends entirely on elasticity.",
      yourTurn: {
        prompt: "A luxury good with few substitutes is more likely to be elastic or inelastic?",
        kind: "short-answer",
        answer: "inelastic",
        explanation: "Products with few substitutes and strong brand loyalty tend to be less price-sensitive (inelastic).",
      },
    },
    questions: [
      sq({
        skillId: "elasticity-concept",
        level: 3,
        kind: "multiple-choice",
        prompt: "A commodity product with many close substitutes raises its price 5%. What is the MOST likely outcome?",
        options: opts(
          "A large drop in volume since customers can easily switch to substitutes (elastic demand)",
          "Almost no change in volume (inelastic demand)",
          "Volume will definitely increase",
          "Revenue is guaranteed to rise"
        ),
        answer: "a",
        steps: ["Commodities with many substitutes are classically elastic — customers switch easily when price rises."],
        mistakeType: "Business Judgment",
      }),
      sq({
        skillId: "elasticity-concept",
        level: 4,
        kind: "numeric",
        prompt: "A product's price rises 8% and volume falls 8% in response. What happens to revenue, approximately (% change, can be negative)?",
        answer: -0.64,
        tolerance: 0.3,
        steps: ["New/Old revenue ratio ≈ 1.08 × 0.92 = 0.9936", "That's about a 0.64% revenue DECREASE, not flat, because effects multiply rather than cancel."],
        trap: "Assuming equal-and-opposite percent changes cancel out perfectly (they don't, in a multiplicative relationship).",
        mistakeType: "Arithmetic",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "price-volume-tradeoff",
    code: "K.4",
    name: "The Price-Volume Tradeoff in Pricing Decisions",
    moduleId: M,
    categoryId: "m10-pricing",
    summary: "Using Profit = (Price - Variable Cost) × Volume - Fixed Cost to evaluate whether a price change is worth it.",
    lesson: {
      whatIsIt: "Any pricing decision trades off price per unit against volume sold. The full profit impact must be modeled, not just the revenue impact, since variable costs scale with volume too.",
      whyItMatters: "A price cut can grow volume enough to grow revenue, yet still shrink total PROFIT if contribution margin falls too much per unit.",
      formula: "Profit = (Price − Variable Cost) × Volume − Fixed Cost",
      workedExample: {
        setup: "Price is $50, variable cost $30 (contribution $20), volume 1,000 units, fixed costs $5,000. A proposed price cut to $45 is expected to raise volume to 1,300 units. Compare profit before and after.",
        steps: [
          "Before: Profit = ($50-$30)×1,000 − $5,000 = $20,000 − $5,000 = $15,000",
          "After: Contribution = $45-$30 = $15. Profit = $15×1,300 − $5,000 = $19,500 − $5,000 = $14,500",
        ],
        answer: "Profit actually falls slightly ($15,000 → $14,500) despite higher volume — the price cut isn't worth it here.",
      },
      commonTrap: "Evaluating a price change only on revenue impact, ignoring that variable costs scale with the new (higher or lower) volume too.",
      yourTurn: {
        prompt: "If a price cut increases revenue but contribution margin per unit falls sharply, is profit guaranteed to rise?",
        kind: "short-answer",
        answer: "no",
        explanation: "Profit depends on total contribution (contribution per unit × volume) minus fixed costs — rising revenue doesn't guarantee rising profit.",
      },
    },
    questions: [
      sq({
        skillId: "price-volume-tradeoff",
        level: 4,
        kind: "numeric",
        prompt: "Price is $40, variable cost $25 (contribution $15), current volume 2,000 units. A price increase to $44 is expected to reduce volume to 1,800 units. What is the change in TOTAL CONTRIBUTION (new minus old, in $)?",
        answer: 4200,
        steps: ["Old contribution = $15 × 2,000 = $30,000.", "New contribution = ($44-$25) × 1,800 = $19 × 1,800 = $34,200.", "Change = $34,200 - $30,000 = $4,200 (an increase)."],
        trap: "Only looking at revenue change instead of contribution change, which accounts for the cost side too.",
        mistakeType: "Formula Selection",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "segment-pricing",
    code: "K.5",
    name: "Segment (Differentiated) Pricing",
    moduleId: M,
    categoryId: "m10-pricing",
    summary: "Charging different customer segments different prices for the same or similar product, based on willingness to pay.",
    lesson: {
      whatIsIt: "Segment pricing charges different prices to different customer groups based on their willingness to pay, timing, or usage pattern — e.g., student discounts, peak/off-peak pricing, or business vs. leisure airline fares.",
      whyItMatters: "A single uniform price leaves money on the table with high-willingness-to-pay customers and loses low-willingness-to-pay customers entirely — segmented pricing captures more total value.",
      formula: "Total Profit (segmented) ≥ Total Profit (single uniform price), when segments have meaningfully different willingness to pay",
      workedExample: {
        setup: "An airline sells the same route to business travelers (willing to pay $500) and leisure travelers (willing to pay $200). What happens with a single $500 price versus segmented pricing?",
        steps: [
          "Single $500 price: only business travelers buy — leisure segment is lost entirely.",
          "Segmented pricing (e.g., $500 unrestricted fare, $200 restricted advance-purchase fare): captures both segments.",
        ],
        answer: "Segmented pricing captures far more total revenue by serving both segments at their respective willingness to pay.",
      },
      commonTrap: "Recommending a single 'optimal' price without considering that different customer segments may have very different willingness to pay.",
      yourTurn: {
        prompt: "A movie theater charging less for matinee (daytime) showings than evening showings is an example of what kind of pricing?",
        kind: "short-answer",
        answer: "segment / differentiated pricing",
        explanation: "Charging different prices based on customer segment (time-of-day preference/flexibility) is segment pricing.",
      },
    },
    questions: [
      sq({
        skillId: "segment-pricing",
        level: 3,
        kind: "multiple-choice",
        prompt: "For segment pricing to work well without cannibalizing higher-paying segments, what's essential?",
        options: opts(
          "A way to separate segments (e.g., advance-purchase requirements, age verification) so high-willingness-to-pay customers can't easily access the lower price",
          "Charging literally everyone the exact same price",
          "Making the product worse for everyone",
          "Ignoring willingness to pay entirely"
        ),
        answer: "a",
        steps: ["Effective segment pricing requires a 'fence' — some mechanism that prevents high-willingness-to-pay customers from simply buying at the lower price meant for a different segment."],
        mistakeType: "Business Judgment",
      }),
    ],
    generatorIds: [],
  },
];
