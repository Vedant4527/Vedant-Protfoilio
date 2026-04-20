const toolGroups = [
  {
    title: "Financial Systems",
    items: ["Advanced Excel", "Google Sheets", "Scenario Modeling", "Runway Tracking"],
  },
  {
    title: "Research",
    items: ["Customer Interviews", "Pricing Validation", "Market Mapping", "Competitive Analysis"],
  },
  {
    title: "Operations",
    items: ["Vendor Coordination", "Grant Compliance", "Stakeholder Tracking", "Documentation"],
  },
  {
    title: "Communication",
    items: ["Investor Decks", "Insight Reports", "Workshops", "Cross-team Updates"],
  },
];

const TechStack = () => {
  return (
    <div className="techstack">
      <div className="techstack-copy">
        <p className="techstack-eyebrow">Execution toolkit</p>
        <h2>How I operate</h2>
        <p className="techstack-intro">
          I work across finance, research, operations, and communication. The focus here is not a
          developer stack. It is the system I use to turn ambiguity into decisions.
        </p>
      </div>
      <div className="techstack-grid section-container">
        {toolGroups.map((group) => (
          <article key={group.title} className="techstack-card">
            <h3>{group.title}</h3>
            <div className="techstack-tags">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
