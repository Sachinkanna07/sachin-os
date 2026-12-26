export type CredentialCategoryGroup =
  | "University & Academic Courses"
  | "NPTEL"
  | "AI & Machine Learning"
  | "Backend & Full-Stack"
  | "Cloud & DevOps"
  | "Cybersecurity"
  | "Developer Tools"
  | "Hackathons & Events";

export type CredentialType =
  | "Course Completion"
  | "Learning Badge"
  | "Job Simulation"
  | "Participation";

export interface CredentialItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  result: string | null;
  credentialId?: string | null;
  credentialUrl: string | null;
  certificateFile: string | null;
  certificateImage: string | null;
  category: CredentialCategoryGroup;
  type: CredentialType;
}

export interface PatentRecord {
  applicationNumber: string;
  title: string;
  filingDate: string;
  publicationDate: string;
  journalRef: string;
  status: string;
  coInventors: string[];
  projectContext: string;
  documentFile: string;
  disclaimer: string;
}

export const CREDENTIAL_CATEGORIES: CredentialCategoryGroup[] = [
  "University & Academic Courses",
  "NPTEL",
  "AI & Machine Learning",
  "Backend & Full-Stack",
  "Cloud & DevOps",
  "Cybersecurity",
  "Developer Tools",
  "Hackathons & Events",
];

export const credentials: CredentialItem[] = [
  // University & Academic Courses
  {
    id: "kpriet-cse",
    name: "B.E. Computer Science and Engineering (Core Curriculum)",
    issuer: "KPR Institute of Engineering and Technology",
    date: "2024–2028",
    result: "8.12 CGPA (Sem I–III DigiLocker Verified) · 8.20 Self-Reported (Sem 6)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "University & Academic Courses",
    type: "Course Completion",
  },
  {
    id: "mathworks-matlab-onramp",
    name: "MATLAB Onramp",
    issuer: "MathWorks",
    date: "Apr 2025",
    result: "100% Completion (02 Apr 2025)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "University & Academic Courses",
    type: "Course Completion",
  },

  // NPTEL
  {
    id: "nptel-digital-transformation",
    name: "Digital Transformation and Technological Innovation",
    issuer: "NPTEL (12-Week Course · Jul–Oct 2026)",
    date: "Oct 2026",
    result: "Elite · 70% (24.38/25 + 45/75)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "NPTEL",
    type: "Course Completion",
  },
  {
    id: "nptel-industry-4-iiot",
    name: "Introduction to Industry 4.0 and Industrial Internet of Things",
    issuer: "NPTEL (12-Week Course · Jan–Apr 2025)",
    date: "Apr 2025",
    result: "Elite · 62% (24.13/25 + 37.5/75)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "NPTEL",
    type: "Course Completion",
  },
  {
    id: "nptel-privacy-security-social-media",
    name: "Privacy and Security in Online Social Media",
    issuer: "NPTEL (12-Week Course · Jul–Oct 2025)",
    date: "Oct 2025",
    result: "56% Completed (19.54/25 + 36.24/75)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "NPTEL",
    type: "Course Completion",
  },

  // AI & Machine Learning
  {
    id: "samsung-sic-ai",
    name: "Artificial Intelligence Course",
    issuer: "Samsung Innovation Campus",
    date: "Mar 2026",
    result: "Completed (22 Jan – 24 Mar 2026)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "AI & Machine Learning",
    type: "Course Completion",
  },
  {
    id: "udacity-aws-ai",
    name: "AWS AI Practitioner Challenge & AI Productivity App",
    issuer: "Udacity (AWS AI & ML Scholars)",
    date: "Apr 2026",
    result: "Verified Completion (20 Apr 2026)",
    credentialId: null,
    credentialUrl:
      "https://www.udacity.com/certificate/e/7df8b562-3945-11f1-9b32-f3a53a9ada69",
    certificateFile: null,
    certificateImage: "/images/certificates/udacity-ai-app.jpg",
    category: "AI & Machine Learning",
    type: "Course Completion",
  },
  {
    id: "mongodb-vector-search-fundamentals",
    name: "Vector Search Fundamentals",
    issuer: "MongoDB",
    date: "Oct 2025",
    result: "Skill Badge (23 Oct 2025)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "AI & Machine Learning",
    type: "Learning Badge",
  },
  {
    id: "mongodb-ai-powered-search",
    name: "Building AI-Powered Search with MongoDB Vector Search",
    issuer: "MongoDB",
    date: "Oct 2025",
    result: "Credly Skill Badge (23 Oct 2025)",
    credentialId: null,
    credentialUrl:
      "https://www.credly.com/badges/0a464be5-1c29-43d3-9c9b-312679dda69a",
    certificateFile: null,
    certificateImage: "/images/certificates/mongodb-vector-search-badge.png",
    category: "AI & Machine Learning",
    type: "Learning Badge",
  },
  {
    id: "mongodb-deploying-evaluating-genai",
    name: "Deploying and Evaluating GenAI Apps with MongoDB",
    issuer: "MongoDB",
    date: "Oct 2025",
    result: "Assessment Badge (Chunking 5/5 · Eval 5/5)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "AI & Machine Learning",
    type: "Learning Badge",
  },

  // Backend & Full-Stack
  {
    id: "meta-backend-dev",
    name: "Introduction to Back-End Development",
    issuer: "Meta (via Coursera)",
    date: "Jun 2024",
    result: "Verified Completion (11 Jun 2024)",
    credentialId: null,
    credentialUrl: "https://coursera.org/verify/5WHDGJBQAG6Q",
    certificateFile: null,
    certificateImage: null,
    category: "Backend & Full-Stack",
    type: "Course Completion",
  },
  {
    id: "infosys-springboard-web",
    name: "HTML5 - The Language, CSS3, and JavaScript",
    issuer: "Infosys Springboard",
    date: "Aug 2026",
    result: "3 Courses Completed (11–21 Aug 2026)",
    credentialId: null,
    credentialUrl: "https://verify.onwingspan.com",
    certificateFile: null,
    certificateImage: null,
    category: "Backend & Full-Stack",
    type: "Course Completion",
  },
  {
    id: "codetantra-java",
    name: "Java Programming (U21CSG04)",
    issuer: "CodeTantra",
    date: "Nov 2025",
    result: "Verified Completion (17 Nov 2025)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "Backend & Full-Stack",
    type: "Course Completion",
  },
  {
    id: "datacamp-intro-python",
    name: "Introduction to Python",
    issuer: "DataCamp",
    date: "Aug 2025",
    result: "4 Hours · Completed (05 Aug 2025)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "Backend & Full-Stack",
    type: "Course Completion",
  },

  // Cloud & DevOps
  {
    id: "datacamp-cloud",
    name: "Understanding Cloud Computing",
    issuer: "DataCamp",
    date: "Jul 2025",
    result: "2 Hours · Completed (25 Jul 2025)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: "/images/certificates/datacamp-cloud-badge.png",
    category: "Cloud & DevOps",
    type: "Course Completion",
  },
  {
    id: "forage-aws-solutions-architecture",
    name: "Solutions Architecture Job Simulation",
    issuer: "AWS (via Forage)",
    date: "Jul 2025",
    result: "Completed Simulation (23 Jul 2025)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "Cloud & DevOps",
    type: "Job Simulation",
  },

  // Cybersecurity
  {
    id: "vsecure-internship-cert",
    name: "Cybersecurity Internship (Training)",
    issuer: "VSecure Networks, Coimbatore",
    date: "Jan 2026",
    result: "26 Dec 2025 – 25 Jan 2026 (Training; Report 26 Jan)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "Cybersecurity",
    type: "Course Completion",
  },
  {
    id: "forage-tata-cybersecurity",
    name: "Cybersecurity Analyst Job Simulation",
    issuer: "Tata (via Forage)",
    date: "Aug 2025",
    result: "Completed Simulation (21 Aug 2025 · IAM)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "Cybersecurity",
    type: "Job Simulation",
  },

  // Developer Tools
  {
    id: "uniathena-power-bi",
    name: "Basics of Microsoft Power BI",
    issuer: "UniAthena / Cambridge International Qualifications",
    date: "Aug 2025",
    result: "Completed (20 Aug 2025)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "Developer Tools",
    type: "Course Completion",
  },

  // Hackathons & Events (Participation-Only Records + Sustainability Coursework)
  {
    id: "iit-delhi-raksham",
    name: "RAKSHAM — AI Cybersecurity Hackathon (Team Dot)",
    issuer: "Indian Institute of Technology (IIT), Delhi",
    date: "2026",
    result: "Participation Only",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "Hackathons & Events",
    type: "Participation",
  },
  {
    id: "adobe-university-hackathon",
    name: "Adobe University Hackathon",
    issuer: "Adobe",
    date: "2026",
    result: "Participation Only",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "Hackathons & Events",
    type: "Participation",
  },
  {
    id: "unstop-quizverse-2026",
    name: "Unstop Quizverse 2026",
    issuer: "Unstop",
    date: "2026",
    result: "Participation Only",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "Hackathons & Events",
    type: "Participation",
  },
  {
    id: "ieee-kpriet-innofusion-2025",
    name: "IEEE Day — INNOFUSION",
    issuer: "IEEE KPRIET Student Branch (PES / IES / PELS)",
    date: "Oct 2025",
    result: "Participation Only (07 Oct 2025)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "Hackathons & Events",
    type: "Participation",
  },
  {
    id: "ieee-kpriet-innoventure-2024",
    name: "IEEE KPRIET Innoventure Fest (Tech Pictionary & Bid War)",
    issuer: "IEEE KPRIET SIGHT / WIE / GRSS",
    date: "Oct 2024",
    result: "Participation Only (07 Oct 2024)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "Hackathons & Events",
    type: "Participation",
  },
  {
    id: "amrita-anokha-2024",
    name: "Anokha 2024 (Green Brain Grazing, Learn From Leader 2.0, Farm Frenzy)",
    issuer: "Amrita Vishwa Vidyapeetham, Coimbatore",
    date: "Oct 2024",
    result: "Participation Only (17–19 Oct 2024)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "Hackathons & Events",
    type: "Participation",
  },
  {
    id: "karpagam-varnam-2025",
    name: "VARNAM'25 (Blind Coding & Mind Maze)",
    issuer: "Karpagam Institute of Technology",
    date: "Feb 2025",
    result: "Participation Only (06–07 Feb 2025)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "Hackathons & Events",
    type: "Participation",
  },
  {
    id: "unep-pedrr-sdg-academy",
    name: "Nature-based Solutions for Disaster and Climate Resilience",
    issuer: "UNEP / PEDRR / SDG Academy (edX)",
    date: "2025",
    result: "Course Completion (Sustainability Context)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: null,
    certificateImage: null,
    category: "Hackathons & Events",
    type: "Course Completion",
  },
];

export const publishedPatent: PatentRecord = {
  applicationNumber: "202541107144 A",
  title: "Advanced crack detection using AI and IoT for structural integrity",
  filingDate: "05 Nov 2025",
  publicationDate: "28 Nov 2025",
  journalRef: "The Patent Office Journal No. 48/2025",
  status: "Published Application · Awaiting Request for Examination (Not Granted)",
  coInventors: [
    "Mr. Thivaharan S. (Faculty Mentor, CSE, KPRIET)",
    "Sachin Kanna M",
    "Nitheesh M",
    "Santhosh M",
    "Ritesh S",
    "Nithilan B",
  ],
  projectContext:
    'Published IPO filing carries the structural-integrity title ("Advanced crack detection using AI and IoT for structural integrity") alongside the following verbatim IPO Journal No. 48/2025 Abstract (28 Nov 2025) describing TerraFarm: "The present invention is an advanced crack detection using AI and IoT for structural integrity. An urbanization has significantly reduced the availability of cultivable land, creating challenges for farming within city environments. A large amounts of terrace space remain underutilized in urban areas and TerraFarm, a mobile-based application modeled on hotel and room booking platforms, designed specifically to connect terrace owners with aspiring urban farmers and the system enables terrace owners to register their unused spaces, define rental terms, and manage availability, while farmers can browse, book, and cultivate suitable terraces based on location, cost, and preferences."',
  documentFile: "/documents/certificates/patent-202541107144A-journal.pdf",
  disclaimer:
    "Published patent application in the Official Journal of the Patent Office (India); status is Awaiting Request for Examination and patent publication is not a granted patent.",
};

export interface PublicCredentialHighlight {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export const TOTAL_CREDENTIALS_COUNT = credentials.length;

export const HACKATHON_AND_EVENTS = credentials.filter(
  (c) => c.category === "Hackathons & Events"
);

export const PROOF_STRIP_HIGHLIGHTS: readonly PublicCredentialHighlight[] = [
  "mongodb-ai-powered-search",
  "meta-backend-dev",
  "samsung-sic-ai",
  "iit-delhi-raksham",
]
  .map((id) => credentials.find((c) => c.id === id))
  .filter((c): c is CredentialItem => Boolean(c))
  .map(({ id, name, issuer, date }) => ({ id, name, issuer, date }));

export interface PublicPatentSummary {
  applicationNumber: string;
  title: string;
  publicationDate: string;
  journalRef: string;
  disclaimer: string;
}

export const PUBLIC_PATENT_SUMMARY: PublicPatentSummary = {
  applicationNumber: publishedPatent.applicationNumber,
  title: publishedPatent.title,
  publicationDate: publishedPatent.publicationDate,
  journalRef: publishedPatent.journalRef,
  disclaimer: publishedPatent.disclaimer,
};
