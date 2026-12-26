---
name: frontend-design
description: Art-directed visual design system, typography scale, spatial hierarchy, color contrast, and responsive grid rules for SACHIN.OS. Use during M2 Stitch exploration and M3-M6 UI implementation.
---

# SACHIN.OS Frontend Design Skill

## Core Mandate
Build a bespoke, editorial-grade engineering portfolio (`SACHIN.OS`) with a clear point of view—never a generic dark neon SaaS dashboard, never template chrome, and never blindly copying any reference site.

## Visual Direction & Token Governance
- **Source of Truth**: Follow `DESIGN_SYSTEM.md` (created in M2 via multi-direction Google Stitch exploration) for final surface, ink, accent, border, and typography tokens.
- **No Unreviewed Defaults**: Do not retain the pre-redesign warm ivory/charcoal palette (`#F6F3EC` / `#141413`) out of habit—only use tokens explicitly justified and ratified in `DESIGN_SYSTEM.md`.
- **Contrast Floor**: Every body text and small mono label pair MUST achieve `>= 4.5:1` contrast (WCAG AA) and target `>= 7:1` (AAA) for primary reading copy; large display headings (`>= 24px` or `>= 18.66px` bold) MUST achieve `>= 3.0:1`.
- **Hairline & Elevation Discipline**: Use crisp `1px` architectural hairlines and deliberate tonal surface stepping instead of uniform blurred SaaS drop shadows or identical rounded cards everywhere.

## Typography & Reading Measure
- **Voice Pairing**: Pair a distinctive editorial display voice with crisp neo-grotesque body copy (`<= 75ch` line length) and monospace technical identifiers (`JetBrains Mono`).
- **Fluid Scale**: Use `clamp()` across display (`h1`), section (`h2`), card/panel (`h3`), body, and technical micro-labels so text scales smoothly between `390px` mobile and `1440px` desktop without overflowing containers.
- **Italic & Ascender Protection**: When using slanted/italic display spans inside overflow-clipped containers, add inline padding + compensating negative margin so ascenders/descenders never clip.
- **No Template Tells**: Avoid repetitive all-caps eyebrow badges above every heading, middle-dot meta spam (`A · B · C`), or decorative `01 / 02 / 03` numbers on non-sequential content.

## Layout & Responsive Grid Rules
- **12-Column Desktop / 4-Column Mobile**: Align major sections to a consistent `max-w-7xl` / `12-column` desktop grid (`1440px`) and `4-column` mobile rhythm (`390px`).
- **Short-Viewport & Zoom Resilience**: Test layouts at `1280x600`, `1024x650`, `667x375` landscape, and `200%` browser zoom. Never allow sticky headers, floating chapter bars, or fixed heights to clip bottom action buttons or overlap body copy.
- **Full-Bleed Stage Integrity**: Any dark or tinted showcase panel MUST use `min-h-full` / full container height so contrasting bands never end prematurely above the bottom edge.
- **Factual Truthfulness**: Every metric, badge, patent status, and internship title in UI copy must match `PROFILE_EVIDENCE_AUDIT.md` and `src/data/*`.
