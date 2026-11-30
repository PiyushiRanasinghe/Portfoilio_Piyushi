import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import ResearchSpotlight from "./components/ResearchSpotlight";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Credentials from "./components/Credentials";
import Contact from "./components/Contact";
import Chatbot from "./components/Chatbot";
import { portfolioData } from "./data/portfolioData";

const CURRENT_YEAR = new Date().getFullYear();

const SECTION_IDS = [
  "about",
  "experience",
  "research",
  "projects",
  "skills",
  "credentials",
  "contact",
];

export default function App() {
  const [activeSection, setActiveSection] = useState("about");
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    for (const sec of sections) {
      observer.observe(sec);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header activeSection={activeSection} onOpenChat={() => setIsChatOpen(true)} />

      <main>
        <Hero onOpenChat={() => setIsChatOpen(true)} />
        <Experience />
        <ResearchSpotlight />
        <Projects />
        <Skills />
        <Credentials />
        <Contact onOpenChat={() => setIsChatOpen(true)} />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            &copy; {CURRENT_YEAR} {portfolioData.profile.name}. Built with React &amp;
            modern web standards.
          </p>
          <p>{portfolioData.profile.location}</p>
        </div>
      </footer>

      <Chatbot
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen((prev) => !prev)}
        onClose={() => setIsChatOpen(false)}
      />
    </>
  );
}
