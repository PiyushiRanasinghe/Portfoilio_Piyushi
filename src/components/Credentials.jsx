import { useState } from "react";
import { Award, Check, Copy, GraduationCap, UserCheck, Users } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Credentials() {
  const [copiedValue, setCopiedValue] = useState("");

  const handleCopy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
      setTimeout(() => setCopiedValue(""), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section id="credentials" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Award size={15} aria-hidden="true" />
            Credentials &amp; Standing
          </span>
          <h2 className="section-title">
            Education, <span className="serif-italic">certifications</span> &amp; referees.
          </h2>
          <p className="section-subtitle">
            Academic background, verified certifications, leadership &amp; references.
          </p>
        </div>

        <div className="bento-grid">
          <article className="bento-card reveal-on-scroll">
            <h3 className="bento-card-title">
              <GraduationCap size={19} aria-hidden="true" />
              Education
            </h3>
            <ul className="credential-list">
              {portfolioData.education.map((edu) => (
                <li key={edu.institution} className="credential-item">
                  <div className="credential-row">
                    <strong>{edu.institution}</strong>
                    <span className="tech-chip">{edu.period}</span>
                  </div>
                  <span style={{ fontSize: "0.89rem", color: "var(--text-muted)" }}>
                    {edu.qualification}
                  </span>
                  {edu.coursework.length > 0 && (
                    <ul
                      className="chip-list"
                      style={{ marginBlockStart: "0.4rem" }}
                      aria-label="Relevant coursework"
                    >
                      {edu.coursework.map((course) => (
                        <li key={course} className="tech-chip">
                          {course}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </article>

          <article className="bento-card reveal-on-scroll">
            <h3 className="bento-card-title">
              <Award size={19} aria-hidden="true" />
              Certifications
            </h3>
            <ul className="credential-list">
              {portfolioData.certifications.map((cert) => (
                <li key={`${cert.title}-${cert.issuer}`} className="credential-item">
                  <div className="credential-row">
                    <strong>{cert.title}</strong>
                    <span className={`status-badge ${cert.status === "In Progress" ? "amber" : ""}`}>
                      {cert.status}
                    </span>
                  </div>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article className="bento-card reveal-on-scroll">
            <h3 className="bento-card-title">
              <Users size={19} aria-hidden="true" />
              Extra-Curricular Leadership
            </h3>
            <ul className="credential-list">
              {portfolioData.extracurricular.map((item) => (
                <li key={item.organization} className="credential-item">
                  <div className="credential-row">
                    <strong>{item.organization}</strong>
                    <span className="status-badge">{item.role}</span>
                  </div>
                  <span style={{ fontSize: "0.87rem", color: "var(--text-muted)" }}>
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article className="bento-card reveal-on-scroll">
            <h3 className="bento-card-title">
              <UserCheck size={19} aria-hidden="true" />
              Referees
            </h3>
            <ul className="credential-list">
              {portfolioData.referees.map((referee) => (
                <li key={referee.email} className="credential-item">
                  <strong>{referee.name}</strong>
                  <span style={{ fontSize: "0.87rem", color: "var(--text-muted)" }}>
                    {referee.title}
                  </span>
                  <div className="referee-actions">
                    <button
                      type="button"
                      className="mini-copy-btn"
                      onClick={() => handleCopy(referee.email)}
                    >
                      {copiedValue === referee.email ? (
                        <Check size={13} aria-hidden="true" />
                      ) : (
                        <Copy size={13} aria-hidden="true" />
                      )}
                      <span>{copiedValue === referee.email ? "Copied" : referee.email}</span>
                    </button>
                    <button
                      type="button"
                      className="mini-copy-btn"
                      onClick={() => handleCopy(referee.phone)}
                    >
                      {copiedValue === referee.phone ? (
                        <Check size={13} aria-hidden="true" />
                      ) : (
                        <Copy size={13} aria-hidden="true" />
                      )}
                      <span>{copiedValue === referee.phone ? "Copied" : referee.phone}</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
