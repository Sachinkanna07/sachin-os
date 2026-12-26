export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://sachin-os.vercel.app";

export const profile = {
  brand: "SACHIN.OS",
  brandSubtitle: "THE PERSONAL ENGINEERING ENVIRONMENT",
  systemIndex: "SYSTEM INDEX / 001",
  name: "Sachin Kanna M",
  shortName: "Sachin Kanna",
  headline: "Software Engineer & Applied AI Product Developer",
  shortRole: "Software & Applied AI",
  tagline: "Engineering ideas into intelligent products.",
  altTagline: "Building intelligent systems. Engineering meaningful products.",
  heroSubtitle:
    "Computer Science Engineering student focused on AI engineering, backend systems and full-stack development.",
  location: "Coimbatore, Tamil Nadu, India",
  careerDirection: [
    "Software Engineer",
    "AI Product Engineer",
    "AI Product Founder",
  ],
  statusIndicator: {
    label: "B.E. CSE · Sem 6 · KPRIET",
    note: "Developing practical engineering systems",
  },
  portrait: "/images/profile/sachin-portrait.jpg",
  education: {
    institution: "KPR Institute of Engineering and Technology",
    shortInstitution: "KPRIET",
    location: "Coimbatore, Tamil Nadu",
    degree: "B.E. Computer Science and Engineering",
    period: "2024–2028",
    academicStatus: "Third Year · Semester 6",
    cgpa: "8.20",
    cgpaNumeric: 8.2,
    cgpaVerifiedSem3: "8.12",
    cgpaVerificationNote:
      "8.12 CGPA verified through Sem III on DigiLocker (SGPA: 8.333 / 7.714 / 8.304); 8.20 self-reported as of Sem 6.",
    scale: "10",
    schooling: [
      {
        level: "Class XII — CBSE",
        institution: "Vivekanandha Academy Senior Secondary School",
        location: "Kadaiyur Post, Kangeyam, Tiruppur district, Tamil Nadu",
        result: "87%",
      },
      {
        level: "Class X — CBSE",
        institution: "Vivekanandha Academy Senior Secondary School",
        location: "Kadaiyur Post, Kangeyam, Tiruppur district, Tamil Nadu",
        result: "82.8% (82% in earlier résumé; CBSE sheet pending confirmation)",
      },
    ],
  },
  about: {
    intro:
      "I am a Computer Science and Engineering undergraduate (2024–2028) at KPR Institute of Engineering and Technology, Coimbatore, building practical software systems across local-first AI runtimes, full-stack web applications, Android mobile apps, and security tooling.",
    interests: [
      "Local-first AI memory and hybrid retrieval pipelines",
      "Deterministic security boundaries for autonomous AI agents",
      "Transactional full-stack backends and type-safe web architectures",
      "Infrastructure observability, NOC monitoring, and SOC log workflows",
    ],
    philosophy:
      "Treat reliability, authorization, and verifiable evidence as core product features rather than afterthoughts. I prefer honest scope boundaries, clear failure modes, and testable modules over inflated claims.",
    aiWorkflow:
      "All listed projects were built individually with AI coding assistants used as a development aid for scaffolding, refactoring, and review acceleration. I remain directly responsible for system design, understanding every module, running test suites, and explaining implementation trade-offs.",
    longTermGoal:
      "Build deep engineering depth as a Software Engineer, specialize in production AI systems as an AI Product Engineer, and ultimately design and ship independent AI software products.",
  },
  contact: {
    email: "sachinkannasankar@gmail.com",
    linkedin: "https://in.linkedin.com/in/sachinkanna12",
    github: "https://github.com/Sachinkanna07",
    leetcode: "https://leetcode.com/u/sachinkanna12/",
  },
  metrics: [
    {
      label: "CGPA",
      value: "8.20",
      detail: "Self-reported Sem 6 · 8.12 verified Sem III",
    },
    {
      label: "Projects",
      value: "11",
      detail: "3 Flagship · 2 Products · 6 Archive",
    },
    { label: "Internship", value: "01", detail: "VSecure Networks (Training)" },
  ],
} as const;
