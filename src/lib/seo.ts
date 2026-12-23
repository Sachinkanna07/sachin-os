import type { Metadata } from "next";
import { profile, SITE_URL } from "@/data/profile";

export function buildMetadata({
  title,
  description,
  path = "/",
}: {
  title?: string;
  description?: string;
  path?: string;
}): Metadata {
  const fullTitle = title
    ? `${title} — ${profile.brand}`
    : `${profile.brand} — ${profile.name} | ${profile.shortRole}`;
  const desc = description ?? profile.heroSubtitle;
  const canonical = `${SITE_URL}${path === "/" ? "" : path}`;

  return {
    title: title ?? { absolute: fullTitle },
    description: desc,
    alternates: {
      canonical,
    },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: canonical,
      siteName: profile.brand,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: ["/opengraph-image"],
    },
  };
}
