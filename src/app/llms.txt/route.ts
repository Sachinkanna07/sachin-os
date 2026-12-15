import { profile, SITE_URL } from "@/data/profile";
import { projects } from "@/data/projects";
import { internshipExperience } from "@/data/experience";

export function GET() {
  const lines = [
    `# ${profile.brand} — ${profile.name}`,
    `> ${profile.tagline}`,
    "",
    `- Role: ${profile.headline}`,
    `- Location: ${profile.location}`,
    `- Education: ${profile.education.degree}, ${profile.education.institution} (${profile.education.period}), CGPA ${profile.education.cgpa}/${profile.education.scale}`,
    `- Internship: ${internshipExperience.role} at ${internshipExperience.company} (${internshipExperience.period}) — guided cybersecurity training & lab exposure`,
    `- Email: ${profile.contact.email}`,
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
    "## Projects",
    ...projects.map(
      (p) =>
        `- ${p.index}. ${p.name} (${p.statusLabel}): ${p.summary} [${p.repoUrl}] (${SITE_URL}/projects/${p.slug})`
    ),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
