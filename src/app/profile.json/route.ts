import { NextResponse } from "next/server";
import { profile, SITE_URL } from "@/data/profile";
import {
  archiveProjects,
  flagshipProjects,
  projects,
  type PortfolioProject,
} from "@/data/projects";
import { internshipExperience } from "@/data/experience";
import {
  CREDENTIAL_CATEGORIES,
  credentials,
  HACKATHON_AND_EVENTS,
  publishedPatent,
} from "@/data/credentials";

function serializeProject(p: PortfolioProject) {
  return {
    index: p.index,
    name: p.name,
    slug: p.slug,
    caseStudyUrl: `${SITE_URL}/projects/${p.slug}`,
    category: p.category,
    status: p.statusLabel,
    statusKind: p.statusKind,
    repoVisibility: p.repoVisibility,
    deploymentVisibility: p.deploymentVisibility,
    problemLine: p.problemLine,
    builtLine: p.builtLine,
    stack: p.stack,
    repoUrl: p.repoVisibility === "public" && p.repoUrl ? p.repoUrl : null,
    demoUrl:
      p.deploymentVisibility === "public-live" && p.demoUrl ? p.demoUrl : null,
    releaseUrl: p.releaseUrl ?? null,
    labUrl: p.labAnchor ? `${SITE_URL}${p.labAnchor}` : null,
  };
}

export function GET() {
  const featured = flagshipProjects.map(serializeProject);

  const payload = {
    brand: profile.brand,
    name: profile.name,
    role: profile.shortRole,
    headline: profile.headline,
    tagline: profile.tagline,
    location: profile.location,
    url: SITE_URL,
    contact: `${SITE_URL}/contact`,
    education: {
      degree: profile.education.degree,
      institution: profile.education.institution,
      period: profile.education.period,
      cgpa: profile.education.cgpaNumeric,
      cgpaVerifiedSem3: 8.12,
      cgpaVerificationNote: profile.education.cgpaVerificationNote,
    },
    profiles: {
      contact: `${SITE_URL}/contact`,
      github: profile.contact.github,
      linkedin: profile.contact.linkedin,
      leetcode: profile.contact.leetcode,
    },
    internship: {
      title: internshipExperience.displayTitle,
      company: internshipExperience.company,
      location: internshipExperience.location,
      role: internshipExperience.role,
      period: internshipExperience.period,
      fullPeriod: internshipExperience.fullPeriod,
      supervisor: internshipExperience.supervisor,
      trainers: internshipExperience.trainers,
      projectsCompleted: internshipExperience.projectsCompleted,
      framing:
        "Guided cybersecurity internship training & Zabbix/Seceon monitoring lab exposure; not production penetration testing or SOC employment.",
    },
    featuredProjects: featured,
    flagshipProjects: featured,
    archiveProjects: archiveProjects.map(serializeProject),
    totalProjectsCount: projects.length,
    credentialCategories: CREDENTIAL_CATEGORIES,
    verifiedCredentialsCount: credentials.length,
    publicVerificationUrls: credentials
      .filter((c) => Boolean(c.credentialUrl))
      .map((c) => ({
        id: c.id,
        name: c.name,
        issuer: c.issuer,
        verificationUrl: c.credentialUrl,
      })),
    hackathonsAndEvents: HACKATHON_AND_EVENTS.map((h) => ({
      id: h.id,
      name: h.name,
      issuer: h.issuer,
      date: h.date,
      result: h.result,
    })),
    publishedPatentApplication: {
      applicationNumber: publishedPatent.applicationNumber,
      title: publishedPatent.title,
      filingDate: publishedPatent.filingDate,
      publicationDate: publishedPatent.publicationDate,
      journalRef: publishedPatent.journalRef,
      status: publishedPatent.status,
      documentUrl: `${SITE_URL}${publishedPatent.documentFile}`,
      note: "Official IPO publication carries the structural-integrity title above alongside a TerraFarm urban terrace farming abstract; awaiting request for examination (not granted).",
    },
  };

  return NextResponse.json(payload);
}
