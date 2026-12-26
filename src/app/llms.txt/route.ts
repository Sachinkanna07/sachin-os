import { profile, SITE_URL } from "@/data/profile";
import {
  archiveProjects,
  flagshipProjects,
  type PortfolioProject,
} from "@/data/projects";
import { internshipExperience } from "@/data/experience";
import { HACKATHON_AND_EVENTS, publishedPatent } from "@/data/credentials";

function formatProjectLine(p: PortfolioProject): string {
  const links: string[] = [];

  if (p.deploymentVisibility === "public-live" && p.demoUrl) {
    links.push(`demo: ${p.demoUrl}`);
  } else if (p.deploymentVisibility === "sso-protected") {
    links.push("preview: SSO-protected");
  }

  if (p.repoVisibility === "public" && p.repoUrl) {
    links.push(`repo: ${p.repoUrl}`);
  } else {
    links.push("repo: private");
  }

  if (p.releaseUrl) {
    links.push(`release: ${p.releaseUrl}`);
  }

  links.push(`caseStudy: ${SITE_URL}/projects/${p.slug}`);

  return `- ${p.index}. ${p.name} [statusKind: ${p.statusKind} | deploymentVisibility: ${p.deploymentVisibility} | repoVisibility: ${p.repoVisibility}] — ${p.problemLine} ${p.builtLine} (${links.join(" | ")})`;
}

export function GET() {
  const lines = [
    `# ${profile.brand} — ${profile.name}`,
    `> ${profile.tagline}`,
    "",
    `- Role: ${profile.headline}`,
    `- Location: ${profile.location}`,
    `- Education: ${profile.education.degree} (${profile.education.period}) · ${profile.education.shortInstitution} (${profile.education.cgpaVerificationNote})`,
    `- Internship: ${internshipExperience.displayTitle} — guided cybersecurity training & Zabbix NOC / Seceon SOC lab exposure (${internshipExperience.fullPeriod}; supervised by ${internshipExperience.supervisor}; not production penetration testing or SOC employment)`,
    `- Patent Application: ${publishedPatent.applicationNumber} (Filed ${publishedPatent.filingDate}, Published ${publishedPatent.publicationDate}, ${publishedPatent.journalRef}; ${publishedPatent.status}; IPO title: "${publishedPatent.title}" with TerraFarm abstract; public journal PDF: ${SITE_URL}${publishedPatent.documentFile})`,
    `- Contact: ${SITE_URL}/contact`,
    `- GitHub: ${profile.contact.github}`,
    `- LinkedIn: ${profile.contact.linkedin}`,
    `- LeetCode: ${profile.contact.leetcode}`,
    "",
    "## Routes",
    `- Home: ${SITE_URL}/`,
    `- About: ${SITE_URL}/about`,
    `- Engineering Playground & Systems: ${SITE_URL}/systems`,
    `- Project Explorer (All 11): ${SITE_URL}/projects`,
    `- Experience & Timeline: ${SITE_URL}/experience`,
    `- Credentials & Patent: ${SITE_URL}/credentials`,
    `- Engineering Journal: ${SITE_URL}/journal`,
    `- HTML & PDF Résumé Centre: ${SITE_URL}/resume`,
    `- Contact: ${SITE_URL}/contact`,
    `- Structured JSON: ${SITE_URL}/profile.json`,
    "",
    "## Featured Projects (01–05)",
    ...flagshipProjects.map(formatProjectLine),
    "",
    "## Archive Projects (06–11)",
    ...archiveProjects.map(formatProjectLine),
    "",
    "## Hackathons & Events (Participation Records)",
    ...HACKATHON_AND_EVENTS.map(
      (h) => `- ${h.name} — ${h.issuer} (${h.date} · ${h.result})`
    ),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
