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
    `- Internship: ${internshipExperience.role} at ${internshipExperience.company} (${internshipExperience.period})`,
    `- Email: ${profile.contact.email}`,
    `- GitHub: ${profile.contact.github}`,
    `- LinkedIn: ${profile.contact.linkedin}`,
    `- LeetCode: ${profile.contact.leetcode}`,
    "",
    "## Routes",
    `- Home: ${SITE_URL}/`,
    `- About: ${SITE_URL}/about`,
    `- Systems Control Centre: ${SITE_URL}/systems`,
    `- Projects: ${SITE_URL}/projects`,
    `- Engineering Interrogation Room (/grillme): ${SITE_URL}/grillme`,
    `- Experience: ${SITE_URL}/experience`,
    `- Credentials: ${SITE_URL}/credentials`,
    `- Engineering Journal: ${SITE_URL}/journal`,
    `- Resume Centre: ${SITE_URL}/resume`,
    `- Contact: ${SITE_URL}/contact`,
    `- Structured JSON: ${SITE_URL}/profile.json`,
    "",
    "## Projects",
    ...projects.map(
      (p) => `- ${p.index}. ${p.name} (${p.statusLabel}): ${p.summary} [${p.repoUrl}]`
    ),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
