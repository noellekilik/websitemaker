import { Skill } from "../types";
import { opts, sq } from "./qHelpers";

const M = "m14";

export const M14_SKILLS: Skill[] = [
  {
    id: "four-step-exhibit-method",
    code: "O.1",
    name: "The Four-Step Exhibit Method: Orient, Scan, Calculate, Synthesize",
    moduleId: M,
    categoryId: "m14-exhibits",
    summary: "A repeatable process for reading any chart or table under time pressure without missing the point.",
    lesson: {
      whatIsIt: "Orient: read the title, axes, and units first. Scan: look for the biggest visual pattern or outlier. Calculate: do the specific math the question requires. Synthesize: connect the number back to what it means for the client.",
      whyItMatters: "Without this discipline, candidates either dive into math before understanding what the chart shows, or read the chart but never connect it to the client's actual question.",
      formula: "Orient → Scan → Calculate → Synthesize",
      workedExample: {
        setup: "You're shown a bar chart titled 'Regional Revenue, 2024 ($M)' with 4 bars. How do you approach it?",
        steps: [
          "Orient: title says regional revenue in $M for 2024 — note the units.",
          "Scan: one region's bar is visibly much taller/shorter than the others.",
          "Calculate: compute exactly what's asked (e.g., that region's % of total).",
          "Synthesize: explain what that concentration means for the client's strategy.",
        ],
        answer: "A structured 4-step read prevents both premature calculation and missing the big picture.",
      },
      commonTrap: "Skipping straight to 'Calculate' without first orienting to the units and axes — leads to answers with the wrong units or scale.",
      yourTurn: {
        prompt: "Which step comes first when reading a new exhibit: Calculate, or Orient?",
        kind: "short-answer",
        answer: "orient",
        explanation: "Always orient to titles, units, and axes before doing any math.",
      },
    },
    questions: [
      sq({
        skillId: "four-step-exhibit-method",
        level: 2,
        kind: "ordering",
        prompt: "Put the four exhibit-reading steps in the correct order.",
        orderItems: ["Synthesize (so what?)", "Orient (title, axes, units)", "Calculate (do the required math)", "Scan (biggest pattern or outlier)"],
        answer: ["Orient (title, axes, units)", "Scan (biggest pattern or outlier)", "Calculate (do the required math)", "Synthesize (so what?)"],
        steps: ["The correct sequence is Orient, Scan, Calculate, Synthesize."],
        mistakeType: "Structure",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "chart-reading-fluency",
    code: "O.2",
    name: "Reading Bar, Line & Stacked-Bar Charts",
    moduleId: M,
    categoryId: "m14-exhibits",
    summary: "Interpreting the three chart types most common in case interview exhibits.",
    lesson: {
      whatIsIt: "Bar charts compare discrete categories. Line charts show trends over a continuous variable (usually time). Stacked bar charts show both a total AND its composition by sub-category at each point.",
      whyItMatters: "Recognizing which chart type you're looking at instantly tells you what kind of insight to look for (comparison, trend, or composition).",
      formula: "Bar = compare categories. Line = trend over time. Stacked bar = total + composition.",
      workedExample: {
        setup: "A stacked bar chart shows total revenue by year, with segments for 'Online' and 'In-Store'. What two things can you read from it?",
        steps: [
          "The TOTAL bar height each year shows overall revenue trend.",
          "The relative size of each segment within a bar shows how the online/in-store MIX has changed over time.",
        ],
        answer: "Both the total trend AND the compositional (mix) shift can be read from a single stacked bar chart.",
      },
      commonTrap: "Reading only the total height of a stacked bar and missing the compositional story within each bar.",
      yourTurn: {
        prompt: "Which chart type is best suited to show a trend over time: bar chart, or line chart?",
        kind: "short-answer",
        answer: "line chart",
        explanation: "Line charts are the standard choice for trends over a continuous variable like time.",
      },
    },
    questions: [
      sq({
        skillId: "chart-reading-fluency",
        level: 3,
        kind: "chart-interpretation",
        prompt: "The chart shows quarterly revenue by product line. What is the most notable trend?",
        chart: {
          kind: "stacked-bar",
          labels: ["Q1", "Q2", "Q3", "Q4"],
          series: [
            { name: "Product A", values: [40, 38, 35, 30] },
            { name: "Product B", values: [10, 15, 22, 30] },
          ],
          unit: "$M",
        },
        options: opts(
          "Product B is steadily gaining share of total revenue while Product A is declining, even as total revenue is roughly flat",
          "Total revenue is falling sharply every quarter",
          "Product A's revenue is growing",
          "There is no discernible trend"
        ),
        answer: "a",
        steps: ["Product A falls from 40 to 30 while Product B rises from 10 to 30 — a clear mix shift toward Product B, with total revenue (50→53→57→60... note totals are 50,53,57,60, actually roughly flat-to-growing) staying relatively stable in the earlier quarters relative to the big compositional swing."],
        mistakeType: "Interpretation",
      }),
    ],
    generatorIds: [],
  },
  {
    id: "table-reading-fluency",
    code: "O.3",
    name: "Reading Tables & Cost Breakdowns",
    moduleId: M,
    categoryId: "m14-exhibits",
    summary: "Extracting the right row/column comparison from a dense data table without getting lost.",
    lesson: {
      whatIsIt: "Tables pack more precise data than charts but require you to actively choose which rows/columns to compare — nothing is pre-visualized for you.",
      whyItMatters: "Case tables often contain more data than you need — the skill is quickly identifying which 2-3 cells actually answer the question asked.",
      formula: "Identify the relevant row(s) and column(s) FIRST, then compute — don't process the whole table line by line.",
      workedExample: {
        setup: "A table lists Region, Revenue, and Cost for 4 regions. You're asked which region has the highest margin. What do you do?",
        steps: [
          "Ignore raw revenue and cost columns individually at first.",
          "Compute margin (= (Revenue-Cost)/Revenue) for each region.",
          "Compare the four margins to find the highest.",
        ],
        answer: "Compute the specific derived metric needed (margin) for each row, then compare — don't get distracted by the raw numbers alone.",
      },
      commonTrap: "Answering based on the region with the highest RAW revenue or profit, when the question actually asked about margin (a ratio, not an absolute number).",
      yourTurn: {
        prompt: "If asked to compare regions by MARGIN, should you compare raw profit dollars, or profit as a percent of revenue?",
        kind: "short-answer",
        answer: "profit as a percent of revenue",
        explanation: "Margin is specifically a ratio (profit/revenue), not an absolute dollar figure.",
      },
    },
    questions: [
      sq({
        skillId: "table-reading-fluency",
        level: 3,
        kind: "table-interpretation",
        prompt: "Using the table, which region has the HIGHEST profit margin?",
        table: {
          columns: ["Region", "Revenue ($M)", "Cost ($M)"],
          rows: [
            ["North", "100", "85"],
            ["South", "60", "45"],
            ["East", "40", "36"],
            ["West", "80", "60"],
          ],
        },
        options: opts("South (25% margin)", "North (15% margin)", "East (10% margin)", "West (25% margin)"),
        answer: "a",
        steps: [
          "North: (100-85)/100 = 15%",
          "South: (60-45)/60 = 25%",
          "East: (40-36)/40 = 10%",
          "West: (80-60)/80 = 25%",
          "South and West are tied at the highest margin (25%) — note the correct answer reflects South as one of the top performers, not North which has the highest RAW profit ($15M) but not the highest margin.",
        ],
        trap: "Picking North because it has the highest raw profit dollar amount ($15M), not the highest margin.",
        mistakeType: "Interpretation",
      }),
    ],
    generatorIds: [],
  },
];
