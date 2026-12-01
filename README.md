# Piyushi Ranasinghe — Software Engineering Portfolio

Personal portfolio website for **Piyushi Ranasinghe**, a final-year Software Engineering undergraduate at SLIIT (`BSc (Hons) in Information Technology – Software Engineering`) with industry experience across MERN, Java, C++, microservices, blockchain, and AI/IoT research.

Built with **React 19**, **Vite 8**, **Lucide Icons**, and modern layered CSS featuring system-aware light/dark theming, accessible native dialogs, print-to-PDF support, and an interactive CV Q&A chatbot.

---

## Features

- **Hero & Engineering Snapshot:** Concise overview, availability timeline (`Class of October 2026`), direct contact links, and core engineering pillars.
- **Interactive Industry Experience Tabs:** Switch between roles at **Phenom Corporation (Pvt) Ltd** and **Sri Lanka Telecom (SLT)** to view delivered modules and tech stacks.
- **Research Spotlight (`OrchidCompanion`):** 4-stage pipeline breakdown covering ESP32 NPK sensor telemetry, YOLOv11 + OpenCV leaf segmentation, Random Forest growth-stage classification, FastAPI + Supabase, and React Native.
- **Filterable Projects & Architecture Modal:** Filter projects by domain (`Microservices & Cloud`, `AI & Research`, `Blockchain & Enterprise`) and inspect architecture highlights in a native `<dialog>` modal.
- **Categorized Skills Matrix:** Tabbed view across Languages, Backend & Web, Testing & QA, Tools & Cloud, and Soft Skills with real-world application context.
- **Credentials & Referees:** Education history, certifications, extra-curricular leadership, and one-click copy buttons for referee contact details.
- **Recruiter & Contact Tools:** Direct email/phone actions, one-click candidate summary copy, and **Save as PDF** (`window.print()` with dedicated `@media print` styling).
- **Interactive AI Portfolio Assistant:** Floating Q&A chatbot (`src/components/Chatbot.jsx` + `src/utils/chatbotEngine.js`) with suggested prompts, typing indicator, section jump links, and keyboard `Esc` support.
- **Light / Dark Theme Support:** Follows system preference automatically with a manual override persisted via `localStorage` and `<meta name="color-scheme">`.

---

## Tech Stack

- **Framework:** React 19 (`react`, `react-dom`)
- **Build Tool:** Vite 8 (`@vitejs/plugin-react`)
- **Icons:** `lucide-react`
- **Linting:** `oxlint`
- **Styling:** Modern CSS (`@layer`, `light-dark()`, `color-scheme`, `@media (prefers-reduced-motion: no-preference)`, scroll-driven reveal, `@media print`)

---

## Project Structure

```text
Portfolio/
├── index.html
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── data/
    │   └── portfolioData.js      # Centralized CV content & profile links
    ├── utils/
    │   └── chatbotEngine.js      # Keyword & intent matcher for the AI assistant
    ├── styles/
    │   └── portfolio.css         # Layered design tokens, layout, components & print styles
    └── components/
        ├── Header.jsx            # Sticky nav, mobile menu & theme toggle
        ├── Hero.jsx              # Intro, CTAs & engineering overview card
        ├── Experience.jsx        # Tabbed industry experience showcase
        ├── ResearchSpotlight.jsx # OrchidCompanion 4-stage pipeline
        ├── Projects.jsx          # Filterable project cards & native <dialog> modal
        ├── Skills.jsx            # Categorized technical skills panel
        ├── Credentials.jsx       # Education, certifications, leadership & referees
        ├── Contact.jsx           # Direct contact, copyable summary & PDF export
        └── Chatbot.jsx           # Floating AI portfolio assistant
```

---

## Getting Started

### Prerequisites

- Node.js 20+ and npm

### Installation & Local Development

```bash
# Install dependencies
npm install

# Start the development server (http://localhost:5173)
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start local Vite dev server with HMR |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run `oxlint` static checks across the codebase |

---

## Customization

All portfolio content and chatbot knowledge live in [`src/data/portfolioData.js`](src/data/portfolioData.js):

1. **Profile Photo:** Place an image at `public/profile.jpg` and set `avatarUrl: "/profile.jpg"` in `portfolioData.profile`.
2. **Social Links:** Add your `linkedinUrl` and `githubUrl` values in `portfolioData.profile` to display the LinkedIn and GitHub buttons in the Contact section.
3. **CV Updates:** Edit `experience`, `research`, `projects`, `skills`, `education`, `certifications`, or `referees` in `portfolioData.js`—both the UI and chatbot update automatically.
