import { ArrowRight, Bot, Code2, Layers, Mail, MapPin, Phone } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Hero({ onOpenChat }) {
  const { profile } = portfolioData;

  return (
    <section id="about" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-intro">
          <div className="hero-status">
            <span className="status-dot" aria-hidden="true" />
            <span>SLIIT Software Engineering · Class of {profile.graduation}</span>
          </div>

          <h1 id="main-content" tabIndex={-1} className="hero-title">
            Hi, I&apos;m <span className="serif-accent">Piyushi</span>. <span aria-hidden="true">👋</span>
          </h1>

          <p className="hero-role">
            <span>{profile.title}</span>
            <span className="hero-role-divider" aria-hidden="true">
              ·
            </span>
            <span>{profile.targetRole}</span>
          </p>

          <p className="hero-summary">{profile.shortSummary}</p>

          <div className="hero-cta-row">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <button type="button" className="btn btn-secondary" onClick={onOpenChat}>
              <Bot size={17} aria-hidden="true" />
              <span>Ask My AI</span>
            </button>
            <a href="#contact" className="btn btn-ghost">
              <span>Get in Touch</span>
            </a>
          </div>

          <div className="hero-quick-links">
            <a href={`mailto:${profile.email}`} className="quick-meta-item quick-meta-link">
              <Mail size={15} aria-hidden="true" />
              <span>{profile.email}</span>
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="quick-meta-item quick-meta-link"
            >
              <Phone size={15} aria-hidden="true" />
              <span>{profile.phone}</span>
            </a>
            <span className="quick-meta-item">
              <MapPin size={15} aria-hidden="true" />
              <span>{profile.location}</span>
            </span>
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="quick-meta-item quick-meta-link"
              >
                <Code2 size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>

        <aside className="hero-card" aria-label="Engineering overview">
          <div className="hero-profile-top">
            <div className="avatar-frame">
              {profile.avatarUrl ? (
                <img src={profile.avatarUrl} alt={`${profile.name} portrait`} />
              ) : (
                <span className="avatar-initials" aria-hidden="true">
                  {profile.initials}
                </span>
              )}
            </div>
            <div className="hero-profile-meta">
              <h2>{profile.name}</h2>
              <p>{profile.title}</p>
              <p>{profile.fullUniversity}</p>
            </div>
          </div>

          <div className="stats-grid">
            {profile.highlights.map((item) => (
              <div key={item.label} className="stat-box">
                <span className="stat-value">{item.value}</span>
                <span className="stat-label">{item.label}</span>
              </div>
            ))}
          </div>

          <ul className="pillars-list">
            {profile.pillars.map((pillar) => (
              <li key={pillar.title} className="pillar-item">
                <span className="pillar-title">
                  <Layers size={14} aria-hidden="true" />
                  {pillar.title}
                </span>
                <span className="pillar-detail">{pillar.detail}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
