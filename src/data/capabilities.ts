export const capabilities = [
  {
    id: 1,
    icon: "VB",
    emoji: "VB",
    title: "Venture Building",
    tagline: "From concept to market validation",
    description: `Complete 0-1 execution capability from concept validation to prototype
      development. Proven through Threadborne, where funding, vendor coordination, prototypes,
      and early market testing had to be managed under constraints.`,
    keyPoints: [
      "0-1 execution methodology",
      "Government grant acquisition",
      "Strategic pausing framework",
      "Vendor coordination and management",
      "Prototype development oversight",
      "Market validation strategies",
    ],
  },
  {
    id: 2,
    icon: "FM",
    emoji: "FM",
    title: "Financial Modeling",
    tagline: "From spreadsheets to strategic decisions",
    description: `Comprehensive financial modeling across P&L projections, cashflow analysis,
      burn rate tracking, and scenario planning. Built multiple systems from scratch with dashboard views.`,
    keyPoints: [
      "P&L projections and cost structures",
      "Cashflow analysis",
      "Burn rate tracking and runway calculation",
      "Best, base, and worst case scenarios",
      "Automated dashboards with KPIs",
      "What-if analysis and sensitivity testing",
    ],
  },
] as const;

export default capabilities;
