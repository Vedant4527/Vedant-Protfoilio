export const timeline = [
  {
    id: 1,
    type: "education",
    title: "MBA - Innovation, Entrepreneurship, Venture Development",
    organization: "GSMS, Gujarat Technological University (GTU)",
    location: "Ahmedabad, Gujarat",
    duration: "Aug 2024 - May 2026",
    status: "Pursuing",
    date: "2024-08",
    description:
      "Specializing in venture validation methodologies, business model design, and entrepreneurial ecosystem engagement.",
  },
  {
    id: 2,
    type: "education",
    title: "PGDM - Financial Management",
    organization: "Ahmedabad Management Association (Association with CSUSB)",
    location: "Ahmedabad, Gujarat",
    duration: "Jul 2024 - Dec 2025",
    status: "86%",
    date: "2024-07",
    description:
      "Comprehensive financial management program covering modeling, investment analysis, and strategic finance.",
  },
  {
    id: 3,
    type: "certification",
    title: "US CMA",
    organization: "Institute of Management Accountants (IMA)",
    location: "Global",
    duration: "Aug 2022 - Jun 2023",
    status: "72%",
    date: "2023-06",
    description:
      "Professional certification in management accounting, financial planning, cost management, and performance management.",
  },
  {
    id: 4,
    type: "education",
    title: "B.Com Hons - Advanced Accounting and Auditing",
    organization: "SMPIC, GLS University",
    location: "Ahmedabad, Gujarat",
    duration: "Jun 2021 - Apr 2024",
    status: "Completed",
    date: "2021-06",
    description:
      "Undergraduate degree focused on accounting principles, audit frameworks, and financial reporting.",
  },
  {
    id: 5,
    type: "experience",
    title: "Threadborne - Founder",
    organization: "Government-backed Sustainability Startup",
    location: "Ahmedabad, Gujarat",
    duration: "2024 - Present",
    status: "Active",
    date: "2024-01",
    description:
      "Founded a registered sustainability venture converting textile waste into functional products and secured an INR 1 lakh SSIP grant.",
  },
  {
    id: 6,
    type: "experience",
    title: "Wellness SaaS - Product Strategy Advisor",
    organization: "Customer Discovery Project",
    location: "Remote",
    duration: "2024",
    status: "Completed",
    date: "2024-03",
    description:
      "Conducted structured customer discovery, validated pricing, and identified product gaps for a wellness SaaS platform.",
  },
  {
    id: 7,
    type: "leadership",
    title: "ISRO Hackathon - Voluntary Head",
    organization: "National Level Event",
    location: "Ahmedabad, Gujarat",
    duration: "2 editions",
    status: "Completed",
    date: "2023-01",
    description:
      "Led planning and execution for a national-level hackathon with roughly 300 participants and a 20-member volunteer team.",
  },
  {
    id: 8,
    type: "project",
    title: "Startup Financial Systems - Builder",
    organization: "Internal Venture Frameworks",
    location: "Ahmedabad, Gujarat",
    duration: "2024",
    status: "Completed",
    date: "2024-06",
    description:
      "Built reusable P&L, cashflow, and burn rate systems from scratch with scenario planning and dashboard views.",
  },
  {
    id: 9,
    type: "project",
    title: "FINVO - Founder",
    organization: "AI-assisted Personal Finance Concept",
    location: "Ahmedabad, Gujarat",
    duration: "Paused",
    status: "Strategic Learning",
    date: "2023-06",
    description:
      "Designed an AI-assisted personal finance platform and paused it strategically due to a technical co-founder gap.",
  },
] as const;

export const getTimelineByType = (type: string) => timeline.filter((item) => item.type === type);
export const getEducation = () => getTimelineByType("education");
export const getExperience = () => getTimelineByType("experience");
export const getLeadership = () => getTimelineByType("leadership");
export const getProjects = () => getTimelineByType("project");
export const getCertifications = () => getTimelineByType("certification");
export const getActiveItems = () =>
  timeline.filter((item) => item.status === "Active" || item.status === "Pursuing");
export const getCompletedItems = () => timeline.filter((item) => item.status === "Completed");
export const getSortedTimeline = () =>
  [...timeline].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export default timeline;
