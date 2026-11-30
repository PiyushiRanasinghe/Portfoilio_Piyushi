import { useState } from "react";
import { Wrench } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState(portfolioData.skills[0].category);

  const currentGroup =
    portfolioData.skills.find((group) => group.category === selectedCategory) ??
    portfolioData.skills[0];

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Wrench size={15} aria-hidden="true" />
            Technical Toolkit
          </span>
          <h2 className="section-title">
            Skills across the <span className="serif-italic">entire</span> stack.
          </h2>
          <p className="section-subtitle">
            Pick a category to see how each technology was applied.
          </p>
        </div>

        <div className="skills-layout">
          <div className="filter-bar" role="tablist" aria-label="Skill categories">
            {portfolioData.skills.map((group) => (
              <button
                key={group.category}
                type="button"
                role="tab"
                className="filter-pill"
                aria-selected={currentGroup.category === group.category}
                onClick={() => setSelectedCategory(group.category)}
              >
                {group.category}
              </button>
            ))}
          </div>

          <div
            key={currentGroup.category}
            className="skills-panel tab-panel-animate"
            role="tabpanel"
            aria-label={currentGroup.category}
          >
            <p className="exp-summary">{currentGroup.description}</p>
            <div className="skill-cards-grid">
              {currentGroup.items.map((item) => (
                <div key={item.name} className="skill-detail-card">
                  <strong>{item.name}</strong>
                  <span>{item.context}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
