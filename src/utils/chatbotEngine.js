import { portfolioData } from "../data/portfolioData.js";

export const SUGGESTED_PROMPTS = [
  "Summarize experience",
  "OrchidCompanion research",
  "Backend & Cloud skills",
  "Leadership projects",
  "Education & certs",
  "Contact & referees",
];

const TOPIC_HANDLERS = [
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "good morning", "good afternoon", "good evening", "who are you", "help"],
    exactOnly: true,
    respond: () => ({
      text: `Hi! 👋 I'm **Piyushi's AI Assistant**. Ask me about her internships at **Phenom Corp** & **SLT**, **Microservices & AI/IoT projects**, **skills**, or **contact details**.`,
      links: [
        { label: "Experience", href: "#experience" },
        { label: "Projects", href: "#projects" },
      ],
    }),
  },
  {
    id: "why-hire",
    keywords: ["why hire", "strength", "summary", "about piyushi", "profile", "overview", "backend engineer", "career goal"],
    respond: () => ({
      text: `**Piyushi Ranasinghe** — Final-year SLIIT Software Engineering undergraduate (Oct 2026) with **1 year of industry experience**:\n\n• **Backend & Cloud:** Node.js, Express, FastAPI, Docker, Kubernetes, AWS & JWT.\n• **Production Work:** ERP, Productivity & E-commerce at Phenom + Blockchain Identity at SLT.\n• **Quality:** Unit, Component & E2E testing (Cypress), Postman & Agile/Scrum.`,
      links: [
        { label: "Read About", href: "#about" },
        { label: "Skills", href: "#skills" },
      ],
    }),
  },
  {
    id: "orchid",
    keywords: ["orchid", "orchidcompanion", "research", "iot", "esp32", "npk", "yolo", "yolov11", "opencv", "random forest", "fastapi", "supabase", "dendrobium"],
    respond: () => {
      const r = portfolioData.research;
      return {
        text: `**${r.title}** (*${r.status}*) — ${r.summary}\n\n**Stack:** ${r.technologies.join(", ")}.`,
        links: [{ label: "Research Spotlight", href: "#research" }],
      };
    },
  },
  {
    id: "phenom",
    keywords: ["phenom", "erp", "productivity", "ecommerce", "e-commerce", "travel agency", "redux", "rtk", "material ui", "trainee"],
    respond: () => {
      const exp = portfolioData.experience[0];
      const mods = exp.modules.map((m) => `• **${m.name}:** ${m.description}`).join("\n");
      return {
        text: `**${exp.company}** (*${exp.role}*, ${exp.period}):\n\n${mods}\n\n**Tech:** ${exp.technologies.join(", ")}.`,
        links: [{ label: "View Experience", href: "#experience" }],
      };
    },
  },
  {
    id: "slt",
    keywords: ["slt", "sri lanka telecom", "blockchain", "solidity", "truffle", "ganache", "metamask", "flutter", "decentralized", "intern"],
    respond: () => {
      const exp = portfolioData.experience[1];
      const mods = exp.modules.map((m) => `• **${m.name}:** ${m.description}`).join("\n");
      return {
        text: `**${exp.company}** (*${exp.role}*, ${exp.period}):\n\n${mods}\n\n**Tech:** ${exp.technologies.join(", ")}.`,
        links: [{ label: "View Experience", href: "#experience" }],
      };
    },
  },
  {
    id: "experience",
    keywords: ["experience", "work", "internship", "job", "company", "companies", "industry"],
    respond: () => ({
      text: `**1 Year of Industry Experience:**\n\n1. **Phenom Corporation** — *Trainee Web Developer* (Jan–Aug 2026): Productivity, ERP Admin, E-commerce & Travel UI/UX.\n2. **Sri Lanka Telecom (SLT)** — *Software Engineering Intern* (Jun 2025–Jan 2026): MERN + Solidity Blockchain Identity & Flutter app.`,
      links: [{ label: "Explore Experience", href: "#experience" }],
    }),
  },
  {
    id: "food-delivery",
    keywords: ["food", "delivery", "restaurant", "team leader", "leader", "leadership"],
    respond: () => {
      const p = portfolioData.projects[0];
      return {
        text: `**${p.title}** (*${p.role}*)\n\n${p.summary}\n\n**Stack:** ${p.technologies.join(", ")}.`,
        links: [{ label: "View Projects", href: "#projects" }],
      };
    },
  },
  {
    id: "booknest",
    keywords: ["booknest", "bookstore", "aws", "cloud"],
    respond: () => {
      const p = portfolioData.projects[1];
      return {
        text: `**${p.title}** — ${p.summary}\n\n**Stack:** ${p.technologies.join(", ")}.`,
        links: [{ label: "View Projects", href: "#projects" }],
      };
    },
  },
  {
    id: "study-assistant",
    keywords: ["study", "quiz", "syllabus", "nlp", "kaggle", "pdf"],
    respond: () => {
      const p = portfolioData.projects[3];
      return {
        text: `**${p.title}** — ${p.summary}\n\n**Stack:** ${p.technologies.join(", ")}.`,
        links: [{ label: "View Projects", href: "#projects" }],
      };
    },
  },
  {
    id: "projects",
    keywords: ["project", "projects", "portfolio", "built", "microservices", "docker", "kubernetes"],
    respond: () => ({
      text: `**Featured Engineering Projects:**\n\n• **Food Ordering System (Team Leader):** Microservices + Docker & Kubernetes.\n• **Booknest Bookstore:** 5-service cloud system on Docker & AWS.\n• **OrchidCompanion:** YOLOv11, Random Forest, FastAPI & ESP32 IoT.\n• **AI Study Assistant:** NLP summarizer, quiz generator & PDF export.`,
      links: [{ label: "Open Projects", href: "#projects" }],
    }),
  },
  {
    id: "testing",
    keywords: ["test", "testing", "cypress", "postman", "qa", "quality", "e2e", "unit"],
    respond: () => ({
      text: `**Testing & QA Toolkit:**\n\n• Unit & Component Testing\n• End-to-End Automation (**Cypress**)\n• API Testing (**Postman**)\n• Smart Contract Testing (**Truffle & Ganache**)`,
      links: [{ label: "View Skills", href: "#skills" }],
    }),
  },
  {
    id: "skills",
    keywords: ["skill", "skills", "tech", "stack", "language", "languages", "java", "c++", "python", "javascript", "dart", "mysql", "mern", "react", "node", "mongodb", "git", "jira", "figma", "backend"],
    respond: () => {
      const cats = portfolioData.skills
        .map((c) => `• **${c.category}:** ${c.items.map((i) => i.name).join(", ")}`)
        .join("\n");
      return {
        text: `**Technical & Soft Skills:**\n\n${cats}`,
        links: [{ label: "Skills Matrix", href: "#skills" }],
      };
    },
  },
  {
    id: "education",
    keywords: ["education", "sliit", "degree", "university", "school", "devi balika", "anula", "coursework", "graduate", "graduation", "gpa"],
    respond: () => {
      const uni = portfolioData.education[0];
      return {
        text: `**${uni.institution}** (${uni.period})\n• **Degree:** ${uni.qualification}\n• **Coursework:** ${uni.coursework.join(", ")}.\n\nSchooling: Devi Balika Vidyalaya Colombo & Anula Vidyalaya - Nugegoda.`,
        links: [{ label: "View Credentials", href: "#credentials" }],
      };
    },
  },
  {
    id: "certifications",
    keywords: ["cert", "certs", "certificate", "certification", "certifications", "hackerrank", "moratuwa", "rotaract", "treasurer", "extracurricular"],
    respond: () => {
      const certs = portfolioData.certifications
        .map((c) => `• ${c.title} — ${c.issuer} *(${c.status})*`)
        .join("\n");
      const extra = portfolioData.extracurricular
        .map((e) => `• ${e.organization} (${e.role})`)
        .join("\n");
      return {
        text: `**Certifications:**\n${certs}\n\n**Leadership:**\n${extra}`,
        links: [{ label: "View Credentials", href: "#credentials" }],
      };
    },
  },
  {
    id: "contact-referees",
    keywords: ["contact", "email", "phone", "number", "reach", "hire", "location", "thalawathugoda", "referee", "referees", "dinuka", "nuwan", "lseg"],
    respond: () => {
      const p = portfolioData.profile;
      const refs = portfolioData.referees
        .map((r) => `• **${r.name}** (${r.title}) — ${r.email}`)
        .join("\n");
      return {
        text: `**Contact Piyushi:**\n• Email: ${p.email}\n• Phone: ${p.phone}\n• Location: ${p.location}\n\n**Referees:**\n${refs}`,
        links: [{ label: "Go to Contact", href: "#contact" }],
      };
    },
  },
];

export function generateChatbotReply(rawInput) {
  const query = rawInput.trim().toLowerCase();
  if (!query) return null;

  const words = query.replace(/[^a-z0-9+.#\s-]/g, " ").split(/\s+/).filter(Boolean);

  let bestHandler = null;
  let bestScore = 0;

  for (const handler of TOPIC_HANDLERS) {
    let score = 0;
    for (const kw of handler.keywords) {
      if (handler.exactOnly) {
        if (words.includes(kw) || query === kw) {
          score += 2;
        }
      } else if (query.includes(kw)) {
        score += kw.includes(" ") ? 4 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestHandler = handler;
    }
  }

  if (bestHandler && bestScore > 0) {
    return bestHandler.respond();
  }

  return {
    text: `I didn't find an exact match in Piyushi's CV for that. Try asking about her **experience**, **OrchidCompanion research**, **microservices projects**, **skills**, or **contact details**—or select a prompt below.`,
    links: [
      { label: "Experience", href: "#experience" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
  };
}
