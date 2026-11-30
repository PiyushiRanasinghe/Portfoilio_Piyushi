import { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, FolderGit2, Maximize2, X } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const CATEGORIES = [
  "All",
  "Microservices & Cloud",
  "AI & Research",
  "Blockchain & Enterprise",
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);
  const titleId = useId();

  const filteredProjects =
    activeCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setSelectedProject(null);
    };
    dialog.addEventListener("close", handleClose);

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);

      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <FolderGit2 size={15} aria-hidden="true" />
            Engineering Projects
          </span>
          <h2 className="section-title">
            Selected <span className="serif-italic">distributed</span>, AI &amp; web builds.
          </h2>
          <p className="section-subtitle">
            Filter by domain or click a card to inspect architecture highlights.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className="filter-pill"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card reveal-on-scroll">
              <div>
                <div className="project-meta-row">
                  <span className="project-category">{project.category}</span>
                  {project.status && <span className="status-badge amber">{project.status}</span>}
                  {!project.status && project.featured && (
                    <span className="status-badge">Featured</span>
                  )}
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-role">{project.role}</p>
                <p className="project-summary">{project.summary}</p>
              </div>

              <div className="project-footer">
                <ul className="chip-list" aria-label={`${project.title} technologies`}>
                  {project.technologies.slice(0, 4).map((tech) => (
                    <li key={tech} className="tech-chip">
                      {tech}
                    </li>
                  ))}
                  {project.technologies.length > 4 && (
                    <li className="tech-chip">+{project.technologies.length - 4}</li>
                  )}
                </ul>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedProject(project)}
                >
                  <Maximize2 size={15} aria-hidden="true" />
                  <span>Inspect Details</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby={titleId}
        {...{ closedby: "any" }}
      >
        {selectedProject && (
          <div className="dialog-body">
            <div className="dialog-header">
              <div>
                <span className="project-category">{selectedProject.category}</span>
                <h1 id={titleId} className="dialog-title">
                  {selectedProject.title}
                </h1>
                <p className="project-role">{selectedProject.role}</p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close project details"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="exp-summary">{selectedProject.summary}</p>

            <div>
              <h2 className="pillar-title">Architecture &amp; Highlights</h2>
              <ul className="highlights-list" style={{ marginBlockStart: "0.5rem" }}>
                {selectedProject.architectureHighlights.map((highlight) => (
                  <li key={highlight}>
                    <CheckCircle2
                      size={17}
                      aria-hidden="true"
                      style={{ flexShrink: 0, marginTop: "2px", color: "var(--accent)" }}
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="pillar-title">Tech Stack</h2>
              <ul className="chip-list" style={{ marginBlockStart: "0.5rem" }}>
                {selectedProject.technologies.map((tech) => (
                  <li key={tech} className="tech-chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", paddingBlockStart: "0.5rem" }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => dialogRef.current?.close()}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
