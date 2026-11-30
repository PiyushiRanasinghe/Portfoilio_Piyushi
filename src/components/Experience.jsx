import { useState } from "react";
import { Briefcase } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Experience() {
  const [activeId, setActiveId] = useState(portfolioData.experience[0].id);

  const selected =
    portfolioData.experience.find((item) => item.id === activeId) ?? portfolioData.experience[0];

  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Briefcase size={15} aria-hidden="true" />
            Industry Experience
          </span>
          <h2 className="section-title">
            1 year shipping <span className="serif-italic">production</span> software.
          </h2>
          <p className="section-subtitle">
            Switch between roles to explore modules &amp; tech stacks delivered.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Work experience roles">
          {portfolioData.experience.map((exp) => (
            <button
              key={exp.id}
              type="button"
              role="tab"
              className="filter-pill"
              aria-selected={selected.id === exp.id}
              onClick={() => setActiveId(exp.id)}
            >
              {exp.company}
            </button>
          ))}
        </div>

        <article key={selected.id} className="exp-card reveal-on-scroll tab-panel-animate">
          <div className="exp-header">
            <div>
              <h3 className="exp-company">{selected.company}</h3>
              <p className="exp-role">{selected.role}</p>
            </div>
            <span className="exp-period">
              {selected.period} · {selected.duration}
            </span>
          </div>

          <p className="exp-summary">{selected.summary}</p>

          <div className="modules-grid">
            {selected.modules.map((mod) => (
              <div key={mod.name} className="module-card">
                <h4>{mod.name}</h4>
                <p>{mod.description}</p>
              </div>
            ))}
          </div>

          <ul className="chip-list" aria-label={`${selected.company} technologies`}>
            {selected.technologies.map((tech) => (
              <li key={tech} className="tech-chip">
                {tech}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
