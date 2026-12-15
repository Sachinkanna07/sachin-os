import { NextResponse } from "next/server";
import { profile, SITE_URL } from "@/data/profile";
import { projects } from "@/data/projects";
import { internshipExperience } from "@/data/experience";
import { credentials, publishedPatent } from "@/data/credentials";

export function GET() {
  const payload = {
    brand: profile.brand,
    name: profile.name,
    role: profile.shortRole,
    headline: profile.headline,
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
    },
    featuredProjects: projects.slice(0, 5).map((p) => ({
      name: p.name,
      slug: p.slug,
      category: p.category,
      status: p.statusLabel,
      stack: p.stack,
      repoUrl: p.repoUrl,
      demoUrl: p.demoUrl ?? null,
    })),
    totalProjectsCount: projects.length,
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
