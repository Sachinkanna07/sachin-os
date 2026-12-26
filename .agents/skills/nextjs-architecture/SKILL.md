---
name: nextjs-architecture
description: Next.js 16.5.3 App Router architecture, Server Components, metadata/canonical SEO, static params, route transitions, and machine endpoints for SACHIN.OS.
---

# SACHIN.OS Next.js 16 Architecture Skill

## Stack & Version Baseline
- **Framework**: Next.js `16.5.3` (App Router, Turbopack), React `19.3.1`, TypeScript `5`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`).
- **Build Gate**: Every milestone touching `src/` must pass `npx tsc --noEmit`, `npm run lint`, and `npm run build` cleanly.

## Route Inventory Contract (Must Preserve HTTP 200)
- **Pages**: `/`, `/about`, `/systems`, `/projects`, `/projects/[slug]` (11 slugs), `/experience`, `/credentials`, `/journal`, `/journal/[slug]` (6 published slugs), `/resume`, `/contact`.
- **Machine & Utility Endpoints**: `/profile.json`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/api/contact`.

## SEO & Metadata Invariant (Audit #15)
- `src/app/layout.tsx` defines `title: { default: ..., template: "%s — SACHIN.OS" }`.
- `src/lib/seo.ts` `buildMetadata({ title, description, path })` MUST pass the **bare** `title` string to `metadata.title` (so `layout.tsx` appends `— SACHIN.OS` once—NEVER pass `${title} — SACHIN.OS` into `metadata.title`, which causes double-append `— SACHIN.OS — SACHIN.OS`), while passing `fullTitle` to `openGraph.title` and `twitter.title`.
- Every route—including `/`—MUST emit an explicit `alternates.canonical` matching `${SITE_URL}${path === "/" ? "" : path}`.
- Keep `src/app/sitemap.ts` synchronized with all public routes, project slugs, and published journal slugs.

## Routing, Scroll & Boundary Rules
- **Top-of-Page Route Transitions (Audit #01)**: Do not set `scroll-behavior: smooth` on `html` in `globals.css`. Keep route changes and Back/Forward history opening at `scrollY = 0` on frame 1; route transition wipes (`template.tsx`) must be fast (`<= 320ms`), non-blocking (`pointer-events: none`), and never hide initial SSR text.
- **No Unbounded Client Roots**: Keep `RootLayout` lean; wrap only minimal providers (`MotionProvider`, `Navbar`, `Footer`, `CustomCursor`) as client leaves while keeping page route shells (`page.tsx`) as Server Components exporting `metadata` / `generateMetadata` / `generateStaticParams`.
- **Dynamic Imports**: Isolate optional heavy client labs, Three.js canvases, or Chart/SVG overlays behind `ViewportDefer` or `next/dynamic(..., { ssr: false })` only where non-SSR rendering is strictly required.
