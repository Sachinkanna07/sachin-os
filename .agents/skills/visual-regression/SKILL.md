---
name: visual-regression
description: Desktop, mobile, short-viewport, and A4 print visual inspection workflow using Playwright captures in qa-screenshots/ and read_file review for SACHIN.OS.
---

# SACHIN.OS Visual Regression Skill

## Capture Matrix & Storage Rules
- Store all verification screenshots inside `qa-screenshots/` at the repo root (`gitignored` in `.gitignore` so git status stays clean).
- Visually inspect every generated screenshot directly with `read_file`—never assume layout, contrast, or clipping correctness from DOM checks alone.

## Required Screenshot Set (M7 & Post-UI Milestones)
1. **Desktop (`1440x900`)**:
   - `/` (above-the-fold hero, flagship pinned spread, systems preview, archive, footer)
   - `/projects`, `/projects/contextos`, `/systems`, `/about`, `/experience`, `/credentials`, `/journal`, `/resume`, `/contact`
2. **Mobile (`390x844`)**:
   - `/` (hero, stacked flagship cards, footer), `/projects`, `/systems`, `/resume`, `/contact`
   - Mobile open navigation drawer at `390x844` and `667x375` landscape
3. **Edge Viewports**:
   - `/` Flagship Showcases at `1280x600` and `1024x650` (proving zero clipped CTAs and full-bleed background height)
   - `/` at `200%` zoom (proving zero horizontal overflow and readable typography)
   - Command Palette (`⌘K`) open on desktop with keyboard focus highlight visible inside viewport
4. **A4 Print Verification (Audit #13)**:
   - Capture headless Chrome `page.pdf({ format: "A4", printBackground: true })` for all 3 HTML résumé tracks (`Software Engineering`, `AI Engineering`, `Cybersecurity`) on `/resume` and assert `pageCount === 1` for every edition via `pypdf` / PDF page inspection, plus visual inspection of rendered pages.

## Visual Defect Checklist During `read_file` Inspection
- Zero horizontal scrollbars or clipped display italics at viewport edges.
- Zero text overlapping sticky headers, badges, or background accents.
- Zero blank placeholder boxes (e.g., verify TerraFarm visual renders cleanly without blank-box diagram PNG).
- Consistent border weights, alignment to 12/4-column grid, and clear active/focus ring visibility on interactive controls.
