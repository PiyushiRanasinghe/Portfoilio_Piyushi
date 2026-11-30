import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X, MessageSquareCode } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

function getSystemDark() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getStoredScheme() {
  try {
    const val = localStorage.getItem("color-scheme");
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function applySchemeMeta(scheme) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", scheme ?? "light dark");
  }
}

export default function Header({ activeSection, onOpenChat }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [storedScheme, setStoredScheme] = useState(() => getStoredScheme());
  const [systemDark, setSystemDark] = useState(() => getSystemDark());

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e) => setSystemDark(e.matches);
    mq.addEventListener("change", handleChange);

    const handleStorage = (e) => {
      if (e.key === "color-scheme") {
        const next = e.newValue === "light" || e.newValue === "dark" ? e.newValue : null;
        setStoredScheme(next);
        applySchemeMeta(next);
      }
    };
    window.addEventListener("storage", handleStorage);

    return () => {
      mq.removeEventListener("change", handleChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const renderedScheme = storedScheme ?? (systemDark ? "dark" : "light");

  const handleToggleTheme = () => {
    const target = renderedScheme === "dark" ? "light" : "dark";
    const systemScheme = systemDark ? "dark" : "light";
    const nextStored = target === systemScheme ? null : target;

    setStoredScheme(nextStored);
    applySchemeMeta(nextStored);
    try {
      if (nextStored === null) {
        localStorage.removeItem("color-scheme");
      } else {
        localStorage.setItem("color-scheme", nextStored);
      }
    } catch {
      // Persistence unavailable; DOM state is still updated
    }
  };

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="container header-inner">
        <a href="#about" className="brand-link">
          <span className="brand-mark" aria-hidden="true">
            {portfolioData.profile.initials}
          </span>
          <span>{portfolioData.profile.name}</span>
        </a>

        <nav className="primary-nav" aria-label="Primary">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="nav-link"
                  aria-current={activeSection === item.id ? "true" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onOpenChat}
            aria-label="Open Piyushi's AI Assistant"
          >
            <MessageSquareCode size={17} aria-hidden="true" />
            <span>Ask AI</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={handleToggleTheme}
            aria-label={
              renderedScheme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
          >
            {renderedScheme === "dark" ? (
              <Sun size={17} aria-hidden="true" />
            ) : (
              <Moon size={17} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-navigation" className="mobile-nav-panel" aria-label="Mobile">
          <ul className="container mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="mobile-nav-link"
                  aria-current={activeSection === item.id ? "true" : undefined}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
