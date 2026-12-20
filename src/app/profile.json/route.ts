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
      role: internshipExperience.role,
      period: internshipExperience.period,
      framing:
        "Guided cybersecurity internship training & Zabbix/Seceon monitoring exposure; not production penetration testing or SOC employment.",
    },
    featuredProjects: featured,
    flagshipProjects: featured,
    archiveProjects: archiveProjects.map(serializeProject),
    totalProjectsCount: projects.length,
    credentialCategories: CREDENTIAL_CATEGORIES,
    verifiedCredentialsCount: credentials.length,
    publishedPatentApplication: {
      applicationNumber: publishedPatent.applicationNumber,
      title: publishedPatent.title,
      publicationDate: publishedPatent.publicationDate,
      status: publishedPatent.status,
    },
  };

  return NextResponse.json(payload);
}
