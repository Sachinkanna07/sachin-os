export interface ResumeTrack {
  id: "software" | "ai" | "cybersecurity";
  index: string;
  title: string;
  subtitle: string;
  badge: string;
  filename: string;
  fileUrl: string;
  targetRoles: string[];
  highlightedProjects: string[];
  keyFocus: string[];
}

export const resumeTracks: ResumeTrack[] = [
  {
    id: "software",
    index: "01",
    title: "Software Engineering Resume",
    subtitle: "Primary Version · Full-Stack, Backend & Systems",
    badge: "PRIMARY TRACK",
    filename: "sachin-software-engineering.pdf",
    fileUrl: "/documents/sachin-software-engineering.pdf",
    targetRoles: [
      "Software Engineer Intern / Entry-Level",
      "Full-Stack Engineer (Next.js / TypeScript / Python)",
      "Backend Systems Developer",
    ],
    highlightedProjects: [
      "ContextOS (Local-First AI Memory Runtime, 813 RC4 Tests)",
      "Giggle Gallery (Next.js + PostgreSQL + Drizzle + Razorpay Test Mode)",
      "AgentShield (React + Express + PostgreSQL Gateway Prototype)",
      "Civora (Kotlin + Jetpack Compose + Firebase Campus Platform)",
    ],
    keyFocus: [
      "Single-column ATS layout with clickable GitHub, LinkedIn, LeetCode & email links",
      "Full-stack architecture, SQL schema design, transactional checkout & testing",
      "Includes KPRIET B.E. CSE (8.12 Sem I–III verified; 8.20 self-reported Sem 6) and Cybersecurity Internship (Training), VSecure Networks, Dec 2025 – Jan 2026",
    ],
  },
  {
    id: "ai",
    index: "02",
    title: "AI Engineering Resume",
    subtitle: "Applied AI · Retrieval Systems, Context Runtimes & MCP",
    badge: "APPLIED AI TRACK",
    filename: "sachin-ai-engineering.pdf",
    fileUrl: "/documents/sachin-ai-engineering.pdf",
    targetRoles: [
      "Applied AI / AI Systems Engineer Intern",
      "LLM / RAG Infrastructure Developer",
      "Agentic Systems & MCP Engineer",
    ],
    highlightedProjects: [
      "ContextOS (Temporal Memory, Hybrid BM25 + Dense RRF, Knapsack Compiler, MCP)",
      "AgentShield (7-Stage AI Tool Security Gateway & Gemini Advisory Scan)",
      "Sachin AI Chat (Python + Streamlit + Gemini API)",
      "Giggle Gallery (Full-Stack Product & Search Delivery)",
    ],
    keyFocus: [
      "Retrieval evaluation (Recall@5, MRR, token-budget compilation) with honest caveats",
      "AI credentials: Samsung Innovation Campus, Udacity AWS AI, MongoDB Vector Search & GenAI Badges",
      "Model Context Protocol (MCP), privacy boundary scanning, and deterministic guardrails",
    ],
  },
  {
    id: "cybersecurity",
    index: "03",
    title: "Cybersecurity Resume",
    subtitle: "Security Operations, Infrastructure Monitoring & AI Guardrails",
    badge: "SECURITY TRACK",
    filename: "sachin-cybersecurity.pdf",
    fileUrl: "/documents/sachin-cybersecurity.pdf",
    targetRoles: [
      "Cybersecurity Intern / Junior Analyst Trainee",
      "SOC / NOC Operations Trainee",
      "Application & AI Security Engineer",
    ],
    highlightedProjects: [
      "Cybersecurity Internship (Training), VSecure Networks, Dec 2025 – Jan 2026 (Zabbix NOC, Seceon SOC, Kali Linux, OSINT)",
      "AgentShield (Zero-Trust AI Agent Gateway, Policy Engine, Single-Use Approval Window & Pattern-Based Redaction)",
      "ContextOS (PatternSecretScanner Privacy Boundary & Terminal Sanitization)",
      "Giggle Gallery (Server-Side Authz, Webhook Signature & Header Hardening)",
    ],
    keyFocus: [
      "Accurately frames VSecure training & practical Zabbix/Seceon lab exposure",
      "Tata Cybersecurity Analyst Simulation (Forage) & NPTEL Privacy & Security",
      "NIST CSF, ISO 27001, MITRE ATT&CK, networking & Incident Response lifecycle",
    ],
  },
];
