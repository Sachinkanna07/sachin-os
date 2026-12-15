# SACHIN.OS — Personal Engineering Environment

Interactive software engineering and applied AI portfolio of **Sachin Kanna M**.

## Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4
- Motion & Lucide React
- React Hook Form + Zod

## Routes

- `/` — Personal identity, Engineering Control Centre, featured systems, expertise, internship, credentials, journal, and contact
- `/about` — Academic profile, `Person` schema, & project-backed vs. studied skill inventory
- `/systems` — Interactive project explorer, ContextOS playground, AgentShield policy simulator, and documented engineering activity log
- `/projects` & `/projects/[slug]` — Filterable explorer and full 12-section case studies (with trade-offs, architecture diagrams, and verified assets) for all 11 projects
- `/grillme` — **GRILLME — The Engineering Interrogation Room** (`7` interview modes, `4` difficulty levels, server-side `/api/grillme` rubric evaluator with optional `GEMINI_API_KEY`/`OPENAI_API_KEY` provider abstraction, timed mock mode, local browser persistence, and exportable `.md`/`.json` reports)
- `/experience` — VSecure Networks cybersecurity internship report
- `/credentials` — Verified course completions, learning badges, Forage simulations, and published Indian patent application `202541107144 A`
- `/journal` & `/journal/[slug]` — Engineering notes with pipeline flow diagrams and linked case studies
- `/resume` — Resume Centre with 3 one-page ATS PDFs (`sachin-software-engineering.pdf`, `sachin-ai-engineering.pdf`, `sachin-cybersecurity.pdf`)
- `/contact` — Direct channels and validated email-draft composer
- Machine-readable & SEO routes: `/profile.json`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/icon.svg`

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

## Environment Variables & Vercel Preview Deployment

See `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — Public base URL used by `sitemap.xml`, `robots.txt`, canonical links, and JSON-LD schemas.
- `GEMINI_API_KEY` or `OPENAI_API_KEY` *(optional, server-only)* — Enables server-side AI grading in `/api/grillme`. When omitted, `/api/grillme` uses its deterministic rule-based evaluator and transparently labels responses as such.

To create a Vercel **preview** deployment (without publishing to a custom domain):

```bash
npx vercel
```
