export interface DomainEvidence {
  domain: string;
  focus: string;
  evidence: string[];
  levelNote: string;
}

export interface SkillGroup {
  category: string;
  usedInProjects: string[];
  studiedOrExposure: string[];
}

export const domainEvidence: DomainEvidence[] = [
  {
    domain: "AI Systems & Retrieval",
    focus: "Local-first memory runtimes, hybrid BM25 + dense retrieval, prompt-injection guardrails, MCP",
    evidence: ["ContextOS", "AgentShield", "Sachin AI Chat"],
    levelNote: "Project-backed engineering experience",
  },
  {
    domain: "Full-Stack Product Development",
    focus: "Next.js App Router, server actions, role-based UIs, transactional workflows, test-mode checkout",
    evidence: ["Giggle Gallery", "KISH", "Solvynk", "TerraFarm"],
    levelNote: "Project-backed engineering experience",
  },
  {
    domain: "Backend & Data Engineering",
    focus: "REST APIs, PostgreSQL row locks, SQLite schema design, relational modeling, FastAPI/Express",
    evidence: ["Giggle Gallery", "ContextOS", "AgentShield", "College Event Portal"],
    levelNote: "Project-backed engineering experience",
  },
  {
    domain: "Mobile Application Development",
    focus: "Native Android UI with Jetpack Compose, Material 3, StateFlow, Firebase Auth & Firestore",
    evidence: ["Civora"],
    levelNote: "Project-backed prototype experience",
  },
  {
    domain: "Cybersecurity & Observability",
    focus: "NOC/SOC fundamentals, Zabbix alerting, Seceon log exposure, policy enforcement gateways",
    evidence: ["VSecure Networks Internship", "AgentShield"],
    levelNote: "Internship training + security prototype",
  },
];

export const skillInventory: SkillGroup[] = [
  {
    category: "Programming Languages",
    usedInProjects: ["Python", "TypeScript", "JavaScript", "Java", "Kotlin"],
    studiedOrExposure: ["C (academic fundamentals)"],
  },
  {
    category: "Frontend",
    usedInProjects: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Jetpack Compose"],
    studiedOrExposure: ["Motion animations"],
  },
  {
    category: "Backend & APIs",
    usedInProjects: ["Node.js", "Express.js", "FastAPI", "Flask", "Java Servlets & JSP"],
    studiedOrExposure: ["Server-Sent Events (SSE)", "STDIO MCP"],
  },
  {
    category: "Databases & Storage",
    usedInProjects: ["PostgreSQL", "SQLite", "MySQL", "Firebase / Firestore"],
    studiedOrExposure: ["MongoDB Vector Search (learning badges)"],
  },
  {
    category: "AI & Infrastructure",
    usedInProjects: [
      "Hybrid Retrieval (BM25 + Dense + RRF)",
      "Temporal Memory Modeling",
      "MCP (Model Context Protocol)",
      "Gemini API",
    ],
    studiedOrExposure: ["Vector Search Fundamentals", "GenAI Evaluation Workflows"],
  },
  {
    category: "Cloud & Deployment",
    usedInProjects: ["Vercel", "Vercel Blob", "Neon PostgreSQL"],
    studiedOrExposure: ["Render", "AWS (Solutions Architecture simulation & AI challenge)"],
  },
  {
    category: "Cybersecurity & Operations",
    usedInProjects: ["Policy Gateways & Redaction (AgentShield)"],
    studiedOrExposure: [
      "Zabbix (NOC monitoring)",
      "Seceon (SOC log workflows)",
      "Kali Linux & VMware Workstation",
      "OSINT (Shodan, Maltego, Google Dorking)",
    ],
  },
  {
    category: "Developer Tools",
    usedInProjects: ["Git", "GitHub", "VS Code", "Streamlit"],
    studiedOrExposure: ["MATLAB (Onramp 100%)", "Microsoft Power BI"],
  },
];
