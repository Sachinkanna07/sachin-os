import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/profile";
import { projects } from "@/data/projects";
import { journalArticles } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/systems",
    "/projects",
    "/grillme",
    "/experience",
    "/credentials",
    "/journal",
    "/resume",
    "/contact",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date("2026-12-15"),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${SITE_URL}/projects/${p.slug}`,
    lastModified: new Date("2026-12-15"),
    changeFrequency: "monthly" as const,
    priority: p.tier === "featured" ? 0.85 : 0.75,
  }));

  const journalRoutes = journalArticles
    .filter((a) => a.status === "published")
    .map((a) => ({
      url: `${SITE_URL}/journal/${a.slug}`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  return [...staticRoutes, ...projectRoutes, ...journalRoutes];
}
