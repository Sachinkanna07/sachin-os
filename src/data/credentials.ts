export type CredentialCategoryGroup =
  | "University & Academic Courses"
  | "NPTEL"
  | "AI & Machine Learning"
  | "Backend & Full-Stack"
  | "Cloud & DevOps"
  | "Cybersecurity"
  | "Developer Tools";

export type CredentialType =
  | "Course Completion"
  | "Learning Badge"
  | "Job Simulation";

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
];

export const credentials: CredentialItem[] = [
  // University & Academic Courses
  {
    id: "kpriet-cse",
    name: "B.E. Computer Science and Engineering (Core Curriculum)",
    issuer: "KPR Institute of Engineering and Technology",
    date: "2024–2028",
    result: "Overall CGPA: 8.20 / 10 (Semester 6)",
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
    result: "100% Completion",
    credentialId: null,
    credentialUrl: null,
    certificateFile: "/documents/certificates/mathworks-matlab-onramp-2025.pdf",
    certificateImage: null,
    category: "University & Academic Courses",
    type: "Course Completion",
  },

  // NPTEL
  {
    id: "nptel-digital-transformation",
    name: "Digital Transformation and Technological Innovation",
    issuer: "NPTEL (12-Week Course)",
    date: "Oct 2026",
    result: "Elite · 70%",
    credentialId: "NPTEL26CS93S172100286",
    credentialUrl: null,
    certificateFile: "/documents/certificates/nptel-digital-transformation-2026.pdf",
    certificateImage: null,
    category: "NPTEL",
    type: "Course Completion",
  },
  {
    id: "nptel-industry-4-iiot",
    name: "Introduction to Industry 4.0 and Industrial Internet of Things",
    issuer: "NPTEL (12-Week Course)",
    date: "Apr 2025",
    result: "Elite · 62%",
    credentialId: "NPTEL25CS43S243603519",
    credentialUrl: null,
    certificateFile: "/documents/certificates/nptel-industry-4-iiot-2025.pdf",
    certificateImage: null,
    category: "NPTEL",
    type: "Course Completion",
  },
  {
    id: "nptel-privacy-security-social-media",
    name: "Privacy and Security in Online Social Media",
    issuer: "NPTEL (12-Week Course)",
    date: "Oct 2025",
    result: "56% (Completed)",
    credentialId: "NPTEL25CS117S154300359",
    credentialUrl: null,
    certificateFile: "/documents/certificates/nptel-privacy-security-social-media-2025.pdf",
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
    result: "Completed (Jan–Mar 2026)",
    credentialId: "SIC24367",
    credentialUrl: null,
    certificateFile: "/documents/certificates/samsung-innovation-campus-ai-2026.pdf",
    certificateImage: null,
    category: "AI & Machine Learning",
    type: "Course Completion",
  },
  {
    id: "udacity-aws-ai",
    name: "AWS AI Practitioner Challenge",
    issuer: "Udacity",
    date: "Apr 2026",
    result: "Verified Completion",
    credentialId: "7df8b562-3945-11f1-9b32-f3a53a9ada69",
    credentialUrl:
      "https://www.udacity.com/certificate/e/7df8b562-3945-11f1-9b32-f3a53a9ada69",
    certificateFile: "/documents/certificates/udacity-aws-ai-practitioner-2026.pdf",
    certificateImage: "/images/certificates/udacity-ai-app.jpg",
    category: "AI & Machine Learning",
    type: "Course Completion",
  },
  {
    id: "mongodb-vector-search-fundamentals",
    name: "Vector Search Fundamentals",
    issuer: "MongoDB",
    date: "Oct 2025",
    result: "Skill Badge",
    credentialId: "MDBseinctar90",
    credentialUrl: null,
    certificateFile: "/documents/certificates/mongodb-vector-search-fundamentals-2025.pdf",
    certificateImage: null,
    category: "AI & Machine Learning",
    type: "Learning Badge",
  },
  {
    id: "mongodb-ai-powered-search",
    name: "Building AI-Powered Search with MongoDB Vector Search",
    issuer: "MongoDB",
    date: "Oct 2025",
    result: "Credly Skill Badge",
    credentialId: "0a464be5-1c29-43d3-9c9b-312679dda69a",
    credentialUrl:
      "https://www.credly.com/badges/0a464be5-1c29-43d3-9c9b-312679dda69a",
    certificateFile: "/documents/certificates/mongodb-ai-powered-search-2025.pdf",
    certificateImage: "/images/certificates/mongodb-vector-search-badge.png",
    category: "AI & Machine Learning",
    type: "Learning Badge",
  },
  {
    id: "mongodb-deploying-evaluating-genai",
    name: "Deploying and Evaluating GenAI Apps with MongoDB",
    issuer: "MongoDB",
    date: "Oct 2025",
    result: "Assessment Badge",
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
    result: "Verified Completion",
    credentialId: "5WHDGJBQAG6Q",
    credentialUrl: "https://coursera.org/verify/5WHDGJBQAG6Q",
    certificateFile: "/documents/certificates/meta-coursera-backend-2024.pdf",
    certificateImage: null,
    category: "Backend & Full-Stack",
    type: "Course Completion",
  },
  {
    id: "infosys-springboard-web",
    name: "HTML5, CSS3 and JavaScript",
    issuer: "Infosys Springboard",
    date: "Aug 2026",
    result: "3 Courses Completed",
    credentialId: null,
    credentialUrl: "https://verify.onwingspan.com",
    certificateFile: "/documents/certificates/infosys-springboard-web-2026.pdf",
    certificateImage: null,
    category: "Backend & Full-Stack",
    type: "Course Completion",
  },
  {
    id: "codetantra-java",
    name: "Java Programming (U21CSG04)",
    issuer: "CodeTantra",
    date: "Nov 2025",
    result: "Verified Record",
    credentialId: "CT1853-uReQqZZ-cbm",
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
    result: "4 Hours · Completed",
    credentialId: "#42,080,510",
    credentialUrl: null,
    certificateFile: "/documents/certificates/datacamp-intro-python-2025.pdf",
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
    result: "2 Hours · Completed",
    credentialId: "#42,080,671",
    credentialUrl: null,
    certificateFile: "/documents/certificates/datacamp-cloud-computing-2025.pdf",
    certificateImage: "/images/certificates/datacamp-cloud-badge.png",
    category: "Cloud & DevOps",
    type: "Course Completion",
  },
  {
    id: "forage-aws-solutions-architecture",
    name: "Solutions Architecture Job Simulation",
    issuer: "AWS (via Forage)",
    date: "Jul 2025",
    result: "Completed Simulation",
    credentialId: "nKY8HX8h8zgPzvdoG",
    credentialUrl: null,
    certificateFile: "/documents/certificates/forage-aws-solutions-architecture-2025.pdf",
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
    result: "Dec 2025 – Jan 2026 (Training)",
    credentialId: null,
    credentialUrl: null,
    certificateFile: "/documents/certificates/vsecure-internship-certificate.pdf",
    certificateImage: null,
    category: "Cybersecurity",
    type: "Course Completion",
  },
  {
    id: "forage-tata-cybersecurity",
    name: "Cybersecurity Analyst Job Simulation",
    issuer: "Tata (via Forage)",
    date: "Aug 2025",
    result: "Completed Simulation",
    credentialId: "7Qvn4SxmFaCM8LpgQ",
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
    result: "Completed",
    credentialId: "3874-2567-0458",
    credentialUrl: null,
    certificateFile: "/documents/certificates/uniathena-power-bi-2025.pdf",
    certificateImage: null,
    category: "Developer Tools",
    type: "Course Completion",
  },
];

export const publishedPatent: PatentRecord = {
  applicationNumber: "202541107144 A",
  title: "Advanced crack detection using AI and IoT for structural integrity",
  filingDate: "05 Nov 2025",
  publicationDate: "28 Nov 2025",
  journalRef: "The Patent Office Journal No. 48/2025",
  status: "Published Application · Awaiting Request for Examination (Grant Not Established)",
  coInventors: [
    "Mr. Thivaharan S. (Faculty Mentor, CSE, KPRIET)",
    "Sachin Kanna M",
    "Nitheesh M",
    "Santhosh M",
    "Ritesh S",
    "Nithilan B",
  ],
  projectContext:
    'IPO Journal No. 48/2025 Abstract (28 Nov 2025): "The present invention is an advanced crack detection using AI and IoT for structural integrity. An urbanization has significantly reduced the availability of cultivable land, creating challenges for farming within city environments. A large amounts of terrace space remain underutilized in urban areas and TerraFarm, a mobile-based application modeled on hotel and room booking platforms, designed specifically to connect terrace owners with aspiring urban farmers and the system enables terrace owners to register their unused spaces, define rental terms, and manage availability, while farmers can browse, book, and cultivate suitable terraces based on location, cost, and preferences."',
  documentFile: "/documents/certificates/patent-202541107144A-journal.pdf",
  disclaimer:
    "Published patent application in the Official Journal of the Patent Office (India); patent publication is not a granted patent.",
};

export interface PublicCredentialHighlight {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export const TOTAL_CREDENTIALS_COUNT = credentials.length;

export const PROOF_STRIP_HIGHLIGHTS: readonly PublicCredentialHighlight[] = [
  "mongodb-ai-powered-search",
  "meta-backend-dev",
  "samsung-sic-ai",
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
