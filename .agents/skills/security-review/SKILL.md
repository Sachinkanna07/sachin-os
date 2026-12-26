---
name: security-review
description: Security headers, CSP, /api/contact hardening, PII/secret redaction, certificate privacy, and .gitignore enforcement for SACHIN.OS.
---

# SACHIN.OS Security & Privacy Review Skill

## Strict Privacy & Redaction Rules (Mandatory)
- **Zero Personal Identifiers**: Never commit, render, or expose in `src/`, `public/`, `scripts/`, `profile.json`, `llms.txt`, or generated PDFs:
  - Phone numbers (e.g., `+91 72008 13160`)
  - College Roll/Register numbers, `APAAR ID`, `@kpriet.ac.in` institutional emails, DOB, parent names
  - GATE enrollment/transaction IDs, internal HR reference numbers (`Ref: VSN/HRD/...`)
  - Raw `credentialId` strings (use only safe public verification URLs + public IPO Patent Application `202541107144 A`)
- **Unredacted Certificate PDFs**: Do NOT ship unredacted personal certificate PDFs in `public/documents/certificates/`. Keep only verified public-safe artifacts (e.g., `patent-202541107144A-journal.pdf`) and set `certificateFile: null` on personal certificates and VSecure internship data.
- **Evidence Folder Protection**: Keep `E:\certificates` and `E:\certificates\resume\*` (including `recheck.cjs` and `routes.json`) strictly **read-only**.

## HTTP Security Headers & CSP (`next.config.ts`)
- Enforce `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`.
- Keep `Content-Security-Policy` locked to `'self'` (`object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self' mailto:`). Never add external third-party CDNs or unsafe remote script origins.
- Serve `/documents/:path*` with `X-Robots-Tag: noindex, nofollow, noarchive`.

## `/api/contact` Hardening
- Enforce request size ceiling (`<= 16KB`), strict Zod schema bounds, hidden `companyWebsite` honeypot rejection, control-character/CRLF header-injection stripping (`stripControlChars`), bounded in-memory IP rate limit (`Map` eviction ceiling), and `AbortSignal.timeout(5000)` on optional Resend relay.
- Never leak `RESEND_API_KEY` or stack traces in JSON error responses.
- Keep `rel="noopener noreferrer"` on every `target="_blank"` external link.

## Pre-Release Scan & `.gitignore`
- Run regex scans across `src/`, `public/`, `scripts/`, and extracted text from `public/documents/*.pdf` for API keys (`sk_`, `re_`, `AIza`, `ghp_`), phone numbers, Roll/APAAR numbers, `@kpriet.ac.in`, and `credentialId`.
- Ensure `.gitignore` excludes `.env*`, `qa-screenshots/`, `playwright-report/`, `test-results/`, `.audit-tmp/`, `private-certificates/`, while keeping `DESIGN_SYSTEM.md`, `PROFILE_EVIDENCE_AUDIT.md`, `REFERENCE_ANALYSIS.md`, `SKILL_USAGE_REPORT.md`, and `.agents/skills/` trackable.
- Never execute `git commit`, `git push`, `git merge`, or `git deploy` without explicit user approval.
