import { NextResponse } from "next/server";
import { profile, SITE_URL } from "@/data/profile";
import { projects } from "@/data/projects";
import { internshipExperience } from "@/data/experience";
import { CREDENTIAL_CATEGORIES, credentials, publishedPatent } from "@/data/credentials";

export function GET() {
  const payload = {
    brand: profile.brand,
    name: profile.name,
    role: profile.shortRole,
    headline: profile.headline,
    tagline: profile.tagline,
    location: profile.location,
    url: SITE_URL,
    education: {
      degree: profile.education.degree,
      institution: profile.education.institution,
      period: profile.education.period,
      cgpa: profile.education.cgpaNumeric,
    },
    profiles: {
      email: profile.contact.email,
      github: profile.contact.github,
      linkedin: profile.contact.linkedin,
      leetcode: profile.contact.leetcode,
    },
    internship: {
      company: internshipExperience.company,
      role: internshipExperience.role,
      period: internshipExperience.period,
      certificateRef: internshipExperience.certificateRef,
      framing: "Cybersecurity internship training & lab exposure",
    },
    flagshipProjects: projects
      .filter((p) => p.isFlagship)
      .map((p) => ({
        name: p.name,
        slug: p.slug,
        caseStudyUrl: `${SITE_URL}/projects/${p.slug}`,
        category: p.category,
        status: p.statusLabel,
        stack: p.stack,
        repoUrl: p.repoUrl,
        demoUrl: p.demoUrl ?? null,
        labUrl: p.labAnchor ? `${SITE_URL}${p.labAnchor}` : null,
      })),
    archiveProjects: projects
      .filter((p) => !p.isFlagship)
      .map((p) => ({
        name: p.name,
        slug: p.slug,
        caseStudyUrl: `${SITE_URL}/projects/${p.slug}`,
        stack: p.stack,
        repoUrl: p.repoUrl,
      })),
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
