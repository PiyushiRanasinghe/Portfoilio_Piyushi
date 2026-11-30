import { Cpu } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function ResearchSpotlight() {
  const { research } = portfolioData;

  return (
    <section id="research" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Cpu size={15} aria-hidden="true" />
            Research Spotlight
          </span>
          <h2 className="section-title">
            <span className="serif-italic">{research.title}</span> — AI &amp; IoT <span aria-hidden="true">🌱</span>
          </h2>
          <p className="section-subtitle">{research.subtitle}</p>
        </div>

        <article className="research-card reveal-on-scroll">
          <div className="research-top">
            <p className="exp-summary" style={{ margin: 0, maxInlineSize: "62ch" }}>
              {research.summary}
            </p>
            <span className="status-badge amber">{research.status}</span>
          </div>

          <div className="pipeline-grid" aria-label="OrchidCompanion system architecture pipeline">
            {research.pipeline.map((node) => (
              <div key={node.step} className="pipeline-step">
                <span className="pipeline-num">STAGE {node.step}</span>
                <h3>{node.stage}</h3>
                <p>{node.detail}</p>
              </div>
            ))}
          </div>

          <ul className="chip-list" aria-label="Research technologies">
            {research.technologies.map((tech) => (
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
