export interface ActivityEntry {
  date: string;
  type: "Release" | "Build" | "Internship" | "Credential" | "Patent" | "Hackathon";
  title: string;
  detail: string;
  link?: string;
}

export const engineeringActivity: ActivityEntry[] = [
  {
    date: "Oct 2026",
    type: "Release",
    title: "ContextOS v1.0.0-rc4 prerelease documented",
    detail:
      "Added native text adapters (OpenAI Responses, Anthropic Messages, Gemini Interactions), `contextos ask`, `contextos models providers`, and 813 passing tests.",
    link: "https://github.com/Sachinkanna07/ContextOS/releases/tag/v1.0.0-rc4",
  },
  {
    date: "Oct 2026",
    type: "Credential",
    title: "NPTEL Digital Transformation & Technological Innovation (Elite, 70%)",
    detail: "Completed 12-week NPTEL course (Jul–Oct 2026).",
  },
  {
    date: "Aug 2026",
    type: "Credential",
    title: "Infosys Springboard Web Foundations Completed",
    detail: "Completed HTML5, CSS3, and JavaScript certifications.",
  },
  {
    date: "Apr 2026",
    type: "Credential",
    title: "Udacity AWS AI Practitioner Challenge Completed",
    detail: "Completed AI productivity project & verified course completion.",
  },
  {
    date: "Mar 2026",
    type: "Credential",
    title: "Samsung Innovation Campus — Artificial Intelligence",
    detail: "Completed 22 Jan – 24 Mar 2026 AI training program.",
  },
  {
    date: "2026",
    type: "Hackathon",
    title: "RAKSHAM — AI Cybersecurity Hackathon (IIT Delhi · Team Dot)",
    detail:
      "Participated with Team Dot from KPRIET in IIT Delhi's RAKSHAM AI Cybersecurity Hackathon (participation record).",
  },
  {
    date: "Jan 2026",
    type: "Internship",
    title: "Cybersecurity Internship (Training), VSecure Networks, Dec 2025 – Jan 2026",
    detail:
      "Guided cybersecurity training in Coimbatore supervised by Mr. Sivaguru Narai (Team Lead) covering Zabbix NOC alerting (trainer Mr. Gowtham), Seceon SOC monitoring (trainer Mr. Mounish), networking, and security frameworks (not production penetration testing or SOC employment).",
  },
  {
    date: "Nov 2025",
    type: "Patent",
    title: "Indian Patent Application 202541107144 A Published",
    detail:
      "Listed co-inventor in The Patent Office Journal No. 48/2025 (filed 05 Nov 2025, published 28 Nov 2025); awaiting request for examination (not granted).",
  },
  {
    date: "2026",
    type: "Build",
    title: "Shipped Giggle Gallery & AgentShield & Civora Prototypes",
    detail:
      "Built full-stack marketplace workflows (Razorpay test mode), 7-stage AI agent security gateway prototype, and Kotlin/Jetpack Compose campus platform.",
  },
];
