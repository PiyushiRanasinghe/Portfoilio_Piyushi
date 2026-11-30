import { useState } from "react";
import {
  Bot,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Printer,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

function buildRecruiterSummary() {
  const { profile, experience, research, projects, certifications } = portfolioData;
  return [
    `${profile.name} — ${profile.title} (${profile.targetRole})`,
    `Location: ${profile.location} | Email: ${profile.email} | Phone: ${profile.phone}`,
    `Education: ${profile.degree}, ${profile.fullUniversity} (2022 – ${profile.graduation})`,
    "",
    "Experience:",
    ...experience.map((e) => `- ${e.role} at ${e.company} (${e.period})`),
    "",
    `Research (${research.status}): ${research.title} — ${research.subtitle}`,
    "Key Projects:",
    ...projects.slice(0, 4).map((p) => `- ${p.title} (${p.role}): ${p.technologies.join(", ")}`),
    "",
    `Certifications: ${certifications.map((c) => `${c.title} (${c.issuer})`).join("; ")}`,
  ].join("\n");
}

export default function Contact({ onOpenChat }) {
  const { profile } = portfolioData;
  const [copiedField, setCopiedField] = useState("");

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(""), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Mail size={15} aria-hidden="true" />
            Connect &amp; Recruit
          </span>
          <h2 className="section-title">
            Let&apos;s build something <span className="serif-italic">great</span> together.
          </h2>
          <p className="section-subtitle">
            Reach out directly, export a clean PDF, or copy a quick candidate snapshot.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card reveal-on-scroll">
            <h3 className="bento-card-title">Direct Contact</h3>

            <div className="contact-methods">
              <div className="contact-method-row">
                <div className="contact-method-info">
                  <Mail
                    size={18}
                    aria-hidden="true"
                    style={{ color: "var(--accent)", flexShrink: 0 }}
                  />
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
                <button
                  type="button"
                  className="mini-copy-btn"
                  onClick={() => handleCopy("email", profile.email)}
                  aria-label="Copy email address"
                >
                  {copiedField === "email" ? (
                    <Check size={14} aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  <span>{copiedField === "email" ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="contact-method-row">
                <div className="contact-method-info">
                  <Phone
                    size={18}
                    aria-hidden="true"
                    style={{ color: "var(--accent)", flexShrink: 0 }}
                  />
                  <a href={`tel:${profile.phone.replace(/\s+/g, "")}`}>{profile.phone}</a>
                </div>
                <button
                  type="button"
                  className="mini-copy-btn"
                  onClick={() => handleCopy("phone", profile.phone)}
                  aria-label="Copy phone number"
                >
                  {copiedField === "phone" ? (
                    <Check size={14} aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  <span>{copiedField === "phone" ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="contact-method-row">
                <div className="contact-method-info">
                  <MapPin
                    size={18}
                    aria-hidden="true"
                    style={{ color: "var(--accent)", flexShrink: 0 }}
                  />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-cta-group">
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(
                  "Software Engineering Opportunity — Piyushi Ranasinghe"
                )}`}
                className="btn btn-primary"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Email Piyushi</span>
              </a>

              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <span>LinkedIn</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}

              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <span>GitHub</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="contact-form-card reveal-on-scroll">
            <div className="snapshot-header">
              <h3 className="bento-card-title">
                <FileText size={19} aria-hidden="true" />
                Recruiter Snapshot
              </h3>
              <span className="status-badge">Class of {profile.graduation}</span>
            </div>

            <ul className="snapshot-list" style={{ marginBlock: "1.1rem 1.4rem" }}>
              <li>
                <CheckCircle2
                  size={17}
                  aria-hidden="true"
                  style={{ flexShrink: 0, marginTop: "2px", color: "var(--accent)" }}
                />
                <span>
                  <strong>1 Yr Industry Exp:</strong> Phenom Corp &amp; Sri Lanka Telecom (SLT)
                </span>
              </li>
              <li>
                <CheckCircle2
                  size={17}
                  aria-hidden="true"
                  style={{ flexShrink: 0, marginTop: "2px", color: "var(--accent)" }}
                />
                <span>
                  <strong>Backend &amp; Cloud:</strong> Java, C++, Python, Node.js, Docker, K8s
                  &amp; AWS
                </span>
              </li>
              <li>
                <CheckCircle2
                  size={17}
                  aria-hidden="true"
                  style={{ flexShrink: 0, marginTop: "2px", color: "var(--accent)" }}
                />
                <span>
                  <strong>Quality &amp; Agile:</strong> Unit, Component, E2E (Cypress), Postman
                  &amp; Scrum
                </span>
              </li>
            </ul>

            <div className="contact-cta-group">
              <button type="button" className="btn btn-primary" onClick={handlePrint}>
                <Printer size={16} aria-hidden="true" />
                <span>Save as PDF</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => handleCopy("summary", buildRecruiterSummary())}
              >
                {copiedField === "summary" ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
                <span>{copiedField === "summary" ? "Copied" : "Copy Summary"}</span>
              </button>

              <button type="button" className="btn btn-ghost" onClick={onOpenChat}>
                <Bot size={16} aria-hidden="true" />
                <span>Ask AI</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
