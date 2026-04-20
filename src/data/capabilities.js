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
  {
    id: 3,
    icon: "CD",
    emoji: "CD",
    title: "Customer Discovery",
    tagline: "Replacing assumptions with data",
    description: `Structured customer discovery and market validation through interviews,
      pricing validation, and insight synthesis into clear recommendations.`,
    keyPoints: [
      "Interview design and execution",
      "Pricing validation",
      "Insight synthesis from qualitative data",
      "Market gap identification",
      "Competitive positioning analysis",
      "Recommendation development",
    ],
  },
  {
    id: 4,
    icon: "SM",
    emoji: "SM",
    title: "Stakeholder Management",
    tagline: "Working across diverse groups",
    description: `Multi-stakeholder coordination across government bodies, SMEs, volunteers,
      founders, ecosystem partners, and potential investors.`,
    keyPoints: [
      "Multi-stakeholder coordination",
      "Grant compliance and reporting",
      "Relationship continuity",
      "Clear written and verbal communication",
      "Context-specific engagement",
      "Follow-up discipline",
    ],
  },
  {
    id: 5,
    icon: "OP",
    emoji: "OP",
    title: "Systems and Operations",
    tagline: "Building repeatable frameworks",
    description: `Systems thinking across documentation, tracking, process design, and repeatable operating frameworks.`,
    keyPoints: [
      "Stakeholder tracking systems",
      "Structured documentation",
      "Process design and workflow optimization",
      "Timeline management",
      "Reusable templates",
      "Knowledge management",
    ],
  },
  {
    id: 6,
    icon: "SA",
    emoji: "SA",
    title: "Strategic Analysis",
    tagline: "Data-backed decision frameworks",
    description: `Problem solving through structured judgment, blocker assessment,
      and go or no-go thinking based on actual constraints rather than wishful planning.`,
    keyPoints: [
      "Problem-solving frameworks",
      "Data-driven decision making",
      "Risk assessment and mitigation",
      "Go or no-go evaluation",
      "Blocker versus challenge distinction",
      "Strategic pausing judgment",
    ],
  },
];

export const getCapabilityById = (id) => capabilities.find((capability) => capability.id === id);

export const getCapabilitiesByCategory = (category) => {
  const technical = [2, 5];
  const softSkills = [3, 4, 6];
  const execution = [1];

  if (category === "Technical") return capabilities.filter((capability) => technical.includes(capability.id));
  if (category === "Soft Skills") return capabilities.filter((capability) => softSkills.includes(capability.id));
  if (category === "Execution") return capabilities.filter((capability) => execution.includes(capability.id));

  return capabilities;
};

export default capabilities;
