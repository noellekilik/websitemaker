import type { Question } from "@/lib/types";
import { mc, matching, ordering } from "./helpers";

export const prStrategies: Question[] = [
  matching("pr-strategies", 2, "Match each pricing approach to its description.", [
    { left: "Cost-based pricing", right: "Set price as a markup over the cost to produce the product" },
    { left: "Competitor-based pricing", right: "Set price relative to what competitors charge for similar products" },
    { left: "Value-based pricing", right: "Set price based on the value/benefit the customer perceives, independent of cost" },
  ], {
    explanation: "These are the three classic pricing philosophies, each anchored to a different reference point: cost, competition, or customer value.",
    whyItMatters: "Nearly every pricing case asks you to weigh these three approaches against each other.",
  }),
  mc("pr-strategies", 3, "A luxury handbag costs $80 to produce and sells for $2,000. This pricing is best explained by:", [
    "Value-based pricing - price reflects brand and perceived value, far above cost",
    "Cost-based pricing",
    "This must be a pricing error",
    "Competitor-based pricing only",
  ], 0, {
    explanation: "When price is set far above cost based on what customers are willing to pay for perceived value/status, that's value-based pricing.",
  }),
];

export const prFloorCeiling: Question[] = [
  mc("pr-floor-ceiling", 2, "In pricing analysis, the 'price floor' typically refers to:", [
    "The minimum price needed to cover costs (often variable cost, or full cost)",
    "The maximum price any customer would ever pay",
    "The average competitor price",
    "The price set by government regulation",
  ], 0, {
    explanation: "The price floor is the lowest defensible price - selling below it means losing money on each unit (or at least on a fully-costed basis).",
  }),
  mc("pr-floor-ceiling", 2, "The 'value ceiling' in pricing refers to:", [
    "The maximum price a customer would be willing to pay, based on the value they perceive",
    "The minimum price to cover costs",
    "The price a competitor is currently charging",
    "A government-imposed price cap",
  ], 0, {
    explanation: "The value ceiling represents the upper bound of what a customer would rationally pay, based on perceived benefit.",
  }),
  mc("pr-floor-ceiling", 3, "A company's variable cost is $40/unit and customers say they'd pay up to $90/unit for the perceived value. Competitors charge $70. Within what range should the company likely price?", [
    "Between $40 (floor) and $90 (ceiling), informed by the $70 competitive reference point",
    "Exactly $40",
    "Above $90",
    "Below $40",
  ], 0, {
    explanation: "Price should sit above the cost floor and below the value ceiling, using the competitive price as an anchor within that range.",
  }),
];

export const prElasticity: Question[] = [
  mc("pr-elasticity", 2, "What does 'price elasticity' describe conceptually?", [
    "How sensitive demand (volume) is to a change in price",
    "How sensitive costs are to inflation",
    "The physical durability of a product",
    "How many competitors exist in a market",
  ], 0, {
    explanation: "Elasticity captures how much volume changes in response to a price change - highly elastic demand means volume swings a lot; inelastic means it barely moves.",
  }),
  mc("pr-elasticity", 3, "A product has very INELASTIC demand (customers keep buying regardless of price). What does this suggest for a proposed price increase?", [
    "A price increase is more likely to increase overall profit, since volume won't drop much",
    "A price increase will definitely destroy profit",
    "Elasticity is irrelevant to the pricing decision",
    "The company should immediately cut price instead",
  ], 0, {
    explanation: "When demand is inelastic, raising price loses relatively little volume, so total revenue (and often profit) tends to rise.",
    commonTrap: "Assuming any price increase automatically hurts volume enough to hurt profit - this depends heavily on elasticity.",
  }),
  mc("pr-elasticity", 3, "Which product would you expect to have the MOST elastic demand?", [
    "A generic commodity with many close substitutes (e.g. plain white rice)",
    "Life-saving prescription medication with no substitute",
    "Home electricity, with no alternative supplier",
    "Gasoline for a daily commuter with no other transport option",
  ], 0, {
    explanation: "When close substitutes are easily available, customers can and will switch away in response to a price increase - that's the hallmark of elastic demand.",
  }),
];

export const prSegmentPricing: Question[] = [
  mc("pr-segment-pricing", 3, "A software company charges students a lower price than businesses for the same product. This is an example of:", [
    "Segment (differential) pricing based on willingness to pay",
    "Cost-based pricing",
    "Illegal price discrimination in all cases",
    "A pricing mistake",
  ], 0, {
    explanation: "Charging different segments different prices for the same core product, based on differing willingness to pay, is a common and legal segment-pricing strategy (student discounts, senior discounts, tiered B2B pricing).",
  }),
  ordering("pr-segment-pricing", 3, "Put the steps of building a segment-based pricing strategy in order.", [
    "Identify distinct customer segments with meaningfully different willingness to pay",
    "Estimate each segment's price sensitivity / value perception",
    "Design a pricing structure (tiers, discounts, or products) that captures value from each segment",
    "Monitor for cannibalization between segments (customers switching to the cheaper tier)",
  ], [0, 1, 2, 3], {
    explanation: "Segment pricing starts with identifying segments, then estimating their value perception, then designing the pricing mechanism, and finally monitoring for unwanted cross-segment switching.",
  }),
];
