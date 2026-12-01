/**
 * Single source of truth for Piyushi Ranasinghe's portfolio and AI assistant.
 * Update `avatarUrl`, `linkedinUrl`, or `githubUrl` below to link your live profiles or photo.
 */
export const portfolioData = {
  profile: {
    name: "Piyushi Ranasinghe",
    initials: "PR",
    title: "Software Engineering Undergraduate",
    targetRole: "Aspiring Backend & Full-Stack Engineer",
    location: "Thalawathugoda, Sri Lanka",
    email: "piyushiranasinghe@gmail.com",
    phone: "+94 71 480 5954",
    graduation: "October 2026",
    university: "SLIIT",
    fullUniversity: "Sri Lanka Institute of Information Technology (SLIIT)",
    degree: "BSc (Hons) in Information Technology – Software Engineering",
    // Drop a photo in /public/profile.jpg and set avatarUrl: "/profile.jpg"
    avatarUrl: "",
    // Add your exact profile URLs here when ready
    linkedinUrl: "https://www.linkedin.com/in/piyushi-ranasinghe-07a93828b/",
    githubUrl: "https://github.com/PiyushiRanasinghe",
    shortSummary:
      "Final-year Software Engineering undergraduate at SLIIT with 1 year of industry experience across C++, Java, and MERN. Driven to build scalable backend systems, microservices, and tested production software.",
    summary:
      "Final-year Software Engineering undergraduate with one year of industry experience across C++, Java, and full-stack (MERN) development. Strong foundation in data structures, algorithms, and object-oriented design, with hands-on exposure to unit, component, and end-to-end testing, agile/scrum delivery, and microservices architecture using Docker and Kubernetes. Effective collaborator in cross-functional teams, comfortable translating requirements into working code, and eager to grow as a backend software engineer in a fast-paced environment.",
    highlights: [
      { value: "1 Year", label: "Industry Exp." },
      { value: "4+", label: "Enterprise Modules" },
      { value: "2", label: "Microservices Apps" },
      { value: "Oct 2026", label: "Graduation" },
    ],
    pillars: [
      {
        title: "Backend & Microservices",
        detail: "Node.js, Express, FastAPI, Docker, K8s, AWS & JWT",
      },
      {
        title: "Full-Stack MERN & ERP",
        detail: "React, Redux Toolkit, RTK Query, MongoDB & MySQL",
      },
      {
        title: "AI, Vision & IoT",
        detail: "YOLOv11, OpenCV, Random Forest, ESP32 & Supabase",
      },
      {
        title: "Testing & Agile",
        detail: "Unit, Component & E2E (Cypress), Postman & Scrum",
      },
    ],
  },

  experience: [
    {
      id: "phenom",
      company: "Phenom Corporation (Pvt) Ltd",
      role: "Trainee Web Application Developer",
      period: "Jan 2026 – Aug 2026",
      duration: "8 mos",
      summary:
        "Delivered multi-module business systems and responsive UI/UX flows with React, Redux Toolkit & Material UI.",
      modules: [
        {
          name: "Productivity Management System",
          description: "Staff activity, tasks, HR/leave, payroll, petty cash, reports & RBAC.",
        },
        {
          name: "ERP Admin Web",
          description: "Inventory, orders, sales, purchases, invoices, GRNs, suppliers & branches.",
        },
        {
          name: "E-commerce Application",
          description: "Product catalog, cart, orders, quotations, wishlists, profiles & RBAC.",
        },
        {
          name: "Travel Agency UI/UX",
          description: "Responsive web interfaces and user flows designed in Figma.",
        },
      ],
      technologies: [
        "React.js",
        "JavaScript",
        "Redux Toolkit",
        "RTK Query",
        "REST APIs",
        "Material UI",
        "Figma",
      ],
    },
    {
      id: "slt",
      company: "Sri Lanka Telecom (SLT)",
      role: "Software Engineering Intern",
      period: "Jun 2025 – Jan 2026",
      duration: "8 mos",
      summary:
        "Built decentralized blockchain identity workflows on MERN and cross-platform Flutter management tools.",
      modules: [
        {
          name: "Blockchain Decentralized Identity",
          description: "MERN app with Solidity smart contracts (Truffle, Ganache) & MetaMask auth.",
        },
        {
          name: "Flutter Management System",
          description: "Mobile management system applying blockchain security & decentralized trust.",
        },
      ],
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Solidity",
        "Truffle",
        "Ganache",
        "MetaMask",
        "Flutter",
        "Dart",
      ],
    },
  ],

  research: {
    title: "OrchidCompanion",
    subtitle: "AI & IoT Mobile App for Home Orchid Care",
    status: "In Progress",
    summary:
      "Combines YOLOv11 leaf segmentation, Random Forest growth-stage prediction (Vegetative, Pre-Flowering, Matured), and real-time ESP32 NPK sensors via FastAPI & React Native.",
    contribution:
      "Developed an AI and IoT-based orchid care system for growth-stage prediction and fertilizer recommendations. Implemented instance segmentation for non-destructive leaf measurements and a Random Forest model to classify Dendrobium orchids into Vegetative, Pre-Flowering, and Matured stages. Integrated real-time NPK sensor data with a FastAPI backend and React Native application to provide stage-specific fertilizer recommendations.",
    pipeline: [
      {
        step: "01",
        stage: "IoT Telemetry",
        detail: "ESP32 + NPK sensors stream live soil nutrient data.",
      },
      {
        step: "02",
        stage: "Vision & ML",
        detail: "YOLOv11 leaf segmentation + Random Forest stage classifier.",
      },
      {
        step: "03",
        stage: "FastAPI Cloud",
        detail: "FastAPI inference service synced with Supabase.",
      },
      {
        step: "04",
        stage: "Mobile Care",
        detail: "React Native app delivers tailored fertilizer plans.",
      },
    ],
    technologies: [
      "Python",
      "YOLOv11",
      "OpenCV",
      "Random Forest",
      "FastAPI",
      "React Native",
      "ESP32",
      "NPK Sensors",
      "Supabase",
    ],
  },

  projects: [
    // Add each project's repository URL in `githubUrl` (e.g. "https://github.com/PiyushiRanasinghe/your-repo")
    {
      id: "food-ordering",
      title: "Food Ordering & Delivery System",
      role: "Team Leader",
      category: "Microservices & Cloud",
      featured: true,
      githubUrl: "",
      summary:
        "Microservices platform for restaurants, orders & delivery with payments, notifications, live tracking & RBAC.",
      architectureHighlights: [
        "Decoupled restaurant, order, and delivery services in Node.js & Express.js.",
        "Containerized & orchestrated with Docker and Kubernetes.",
        "Integrated secure payments, notifications, real-time tracking & RBAC.",
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Docker", "Kubernetes"],
    },
    {
      id: "booknest",
      title: "Booknest Online Bookstore",
      role: "Microservices Developer",
      category: "Microservices & Cloud",
      featured: true,
      githubUrl: "https://github.com/SLIIT-CTSE-2026/BookNest-Online-Book-Store",
      summary:
        "Cloud-deployed bookstore split into independent services for orders, purchases, customers, suppliers & feedback.",
      architectureHighlights: [
        "Five isolated services with REST inter-service communication.",
        "JWT authentication across distributed endpoints.",
        "Dockerized and deployed on AWS cloud infrastructure.",
      ],
      technologies: ["Docker", "AWS", "Microservices", "REST APIs", "MongoDB", "JWT"],
    },
    {
      id: "orchid-companion",
      title: "OrchidCompanion",
      role: "AI & IoT Researcher",
      category: "AI & Research",
      featured: true,
      status: "Completed",
      githubUrl: "https://github.com/OrchidCompanion/R26-SE-006",
      summary:
        "AI + IoT orchid care app predicting growth stages from leaf segmentation & NPK sensor telemetry.",
      architectureHighlights: [
        "Non-destructive leaf measurement via YOLOv11 & OpenCV.",
        "Random Forest classifier for Vegetative, Pre-Flowering & Matured stages.",
        "ESP32 NPK sensor pipeline via FastAPI, Supabase & React Native.",
      ],
      technologies: [
        "Python",
        "YOLOv11",
        "OpenCV",
        "Random Forest",
        "FastAPI",
        "React Native",
        "ESP32",
        "PostgreSQL",
      ],
    },
    {
      id: "ai-study-assistant",
      title: "AI Study Assistant",
      role: "ML Developer",
      category: "AI & Research",
      featured: false,
      githubUrl: "",
      summary:
        "NLP study assistant for syllabus summarization, quiz generation, auto-grading & PDF study exports.",
      architectureHighlights: [
        "Syllabus summarization and dynamic quiz generation using NLP.",
        "Automated answer evaluation trained on a Kaggle dataset.",
        "Generates downloadable PDF study guides.",
      ],
      technologies: ["Python", "NLP", "Machine Learning", "Kaggle Dataset", "PDF Generation"],
    },
    {
      id: "decentralized-identity",
      title: "Decentralized Identity System",
      role: "Software Engineering Intern (SLT)",
      category: "Blockchain & Enterprise",
      featured: false,
      githubUrl: "",
      summary:
        "Blockchain credential & identity verification built on MERN, Solidity smart contracts & MetaMask.",
      architectureHighlights: [
        "Smart contracts authored & tested with Solidity, Truffle & Ganache.",
        "MetaMask wallet integration for verified transactions.",
        "MERN integration alongside a companion Flutter management app.",
      ],
      technologies: ["Solidity", "Truffle", "Ganache", "MetaMask", "React.js", "Node.js", "Flutter"],
    },
    {
      id: "phenom-erp-suite",
      title: "Enterprise ERP & Productivity Suite",
      role: "Trainee Web Developer (Phenom)",
      category: "Blockchain & Enterprise",
      featured: false,
      githubUrl: "",
      summary:
        "Role-based ERP admin, HR/payroll tracker & e-commerce suite built with Redux Toolkit & Material UI.",
      architectureHighlights: [
        "State & API caching powered by Redux Toolkit, Slices & RTK Query.",
        "Modules for inventory, GRNs, invoices, HR/leave, payroll & orders.",
        "Responsive Material UI layouts paired with Figma travel UI/UX flows.",
      ],
      technologies: ["React.js", "Redux Toolkit", "RTK Query", "REST APIs", "Material UI", "Figma"],
    },
  ],

  skills: [
    {
      category: "Languages",
      description: "Core languages across systems, APIs, mobile & ML.",
      items: [
        { name: "Java", context: "OOP & DSA fundamentals" },
        { name: "C++", context: "Algorithms & systems logic" },
        { name: "JavaScript", context: "MERN & Redux Toolkit" },
        { name: "Python", context: "FastAPI, NLP & YOLOv11 ML" },
        { name: "Dart", context: "Flutter mobile apps" },
        { name: "MySQL", context: "Relational DB design" },
      ],
    },
    {
      category: "Backend & Web",
      description: "Frameworks & databases for scalable APIs and web UIs.",
      items: [
        { name: "Node.js", context: "Microservices & REST APIs" },
        { name: "Express.js", context: "Routing, middleware & RBAC" },
        { name: "React.js", context: "ERP, E-commerce & MERN UI" },
        { name: "MongoDB", context: "NoSQL service data stores" },
        { name: "RESTful APIs", context: "Inter-service communication" },
        { name: "FastAPI", context: "AI & IoT inference backend" },
        { name: "Redux Toolkit & RTK Query", context: "Enterprise state & caching" },
      ],
    },
    {
      category: "Testing & QA",
      description: "Automated & API quality checks from unit to end-to-end.",
      items: [
        { name: "Unit Testing", context: "Isolated logic & contracts" },
        { name: "Component Testing", context: "UI module verification" },
        { name: "End-to-End Testing", context: "Full user flow coverage" },
        { name: "Cypress", context: "Automated browser suites" },
        { name: "Postman", context: "REST API contract testing" },
      ],
    },
    {
      category: "Tools & Cloud",
      description: "Containers, cloud deployment, design & agile delivery.",
      items: [
        { name: "Docker", context: "Containerized microservices" },
        { name: "Kubernetes", context: "Multi-service orchestration" },
        { name: "AWS", context: "Cloud service deployment" },
        { name: "Git / GitHub", context: "Version control & reviews" },
        { name: "JIRA & Agile/Scrum", context: "Sprint & team delivery" },
        { name: "Android Studio & Figma", context: "Mobile builds & UI/UX" },
      ],
    },
    {
      category: "Soft Skills",
      description: "Team collaboration, leadership & problem solving.",
      items: [
        { name: "Teamwork", context: "Cross-functional delivery" },
        { name: "Communication", context: "Requirements to clean code" },
        { name: "Critical Thinking", context: "Distributed debugging" },
        { name: "Adaptability", context: "Web, Blockchain, IoT & AI" },
      ],
    },
  ],

  education: [
    {
      institution: "Sri Lanka Institute of Information Technology (SLIIT)",
      qualification: "BSc (Hons) in IT – Software Engineering",
      period: "2022 – Oct 2026",
      coursework: [
        "DSA",
        "Mobile App Dev",
        "Web Technologies",
        "Database Management",
        "Machine Learning",
        "Deep Learning",
      ],
    },
    {
      institution: "Devi Balika Vidyalaya Colombo",
      qualification: "Secondary & A/L Education",
      period: "2013 – 2022",
      coursework: [],
    },
    {
      institution: "Anula Vidyalaya - Nugegoda",
      qualification: "Primary & Junior Education",
      period: "2008 – 2013",
      coursework: [],
    },
  ],

  certifications: [
    {
      title: "AI & Machine Learning Certification",
      issuer: "SLIIT",
      status: "In Progress",
    },
    {
      title: "Java (Basic) Skill Certification",
      issuer: "HackerRank",
      status: "Completed",
    },
    {
      title: "Python (Basic) Skill Certification",
      issuer: "HackerRank",
      status: "Completed",
    },
    {
      title: "Python for Beginners",
      issuer: "University of Moratuwa",
      status: "Completed",
    },
    {
      title: "Web Designing for Beginners",
      issuer: "University of Moratuwa",
      status: "Completed",
    },
  ],

  extracurricular: [
    {
      organization: "Rotaract Club of SLIIT",
      role: "Member",
      detail: "Community service & campus collaboration.",
    },
    {
      organization: "Commerce Society of Devi Balika Vidyalaya",
      role: "Treasurer",
      detail: "Managed society budgeting & financial records.",
    },
  ],

  referees: [
    {
      name: "Dr. Dinuka Wijendra",
      title: "Assistant Professor, Faculty of Computing – SLIIT",
      email: "dinuka.w@sliit.lk",
      phone: "+94 71 952 5253",
    },
    {
      name: "Mr. Nuwan Karunarathna",
      title: "Software Architect at LSEG",
      email: "nuwan.karunarathna@lseg.com",
      phone: "+94 76 833 4802",
    },
  ],
};
