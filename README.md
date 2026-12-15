# SACHIN.OS — Personal Engineering Environment

Interactive software engineering and applied AI portfolio of **Sachin Kanna M**.

## Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4
- Motion & Lucide React
- React Hook Form + Zod

## Routes

- `/` — Editorial split hero & portrait, 5-Flagship Systems Index, Featured Project Showcase (3-level technical depth & SVG architecture), 5-Tab Engineering Playground preview, Engineering Archive (06–11), Experience Timeline, Journal, Credentials/Résumé, and Contact
- `/about` — Academic profile, `Person` schema, & project-backed vs. studied skill inventory
- `/systems` — Engineering Control Centre, lazy-loaded 5-lab Engineering Playground (`ContextOS`, `AgentShield`, `KISH Tamil/English`, `Giggle Gallery`, `Civora`), Flagship Comparison Matrix, Technology Dependency Graph, and Activity Log
- `/projects` & `/projects/[slug]` — Filterable explorer and full 12-section case studies with interactive SVG diagrams, data flows, trade-offs, and verified assets for all 11 projects
- `/experience` — Chronological timeline & VSecure Networks cybersecurity internship report
- `/credentials` — 7-category verified credential explorer & published Indian patent application `202541107144 A`
- `/journal` & `/journal/[slug]` — 6 grounded engineering articles with pipeline diagrams, code snippets, and prev/next navigation
- `/resume` — 3-track printable HTML résumé switcher & 1-page ATS PDF downloads (`sachin-software-engineering.pdf`, `sachin-ai-engineering.pdf`, `sachin-cybersecurity.pdf`)
- `/contact` — Direct channels and validated email-draft composer
- Machine-readable & SEO routes: `/profile.json`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/icon.svg`

## Reference Analysis

See [docs/REFERENCE_ANALYSIS.md](docs/REFERENCE_ANALYSIS.md) for the UX and engineering benchmark analysis.

## Local Development & Verification

```bash
npm install
npm run dev
```

Run quality checks before deploying:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

To regenerate the 3 targeted 1-page ATS PDFs in `public/documents/`:

```bash
python scripts/generate-resumes.py
```

## Vercel Preview Deployment

Configure `NEXT_PUBLIC_SITE_URL` (see `.env.example`) once a Vercel URL or custom domain is verified. To create an unlisted Vercel **preview** deployment without publishing publicly to a production domain:

```bash
npx vercel
```
