# SACHIN.OS — Visual QA Report

**Inspection Date**: December 2026
**Target**: Local production server (`next start -p 3109`, headless Google Chrome `159.0.8154.113`)
**Screenshot Directory (gitignored)**: `qa-screenshots/` (`21` refreshed full-page captures)

---

## 1. Visual Design Verification

Inspected refreshed screenshots directly via image inspection (`home-desktop.png`, `home-mobile.png`, `projects-desktop.png`, `project-contextos-desktop.png`, `systems-desktop.png`, `about-desktop.png`, `experience-desktop.png`, `credentials-mobile.png`, `journal-desktop.png`, `resume-desktop.png`, `contact-desktop.png`, `nav-landscape-mobile.png`):

1. **Color Polarity & Surface Rhythm**:
   - Editorial light routes (`/` hero/sections, `/projects`, `/about`, `/experience`, `/credentials`, `/journal`, `/resume`, `/contact`) maintain consistent Cool Alabaster (`#F3F5F8`) canvas + Blueprint White (`#FFFFFF`) elevated cards + `1px` crisp hairline `#CBD2DF` borders.
   - Dark contrast bands (`EditorialFlagshipShowcases`, `/systems` stage, `06 // PROOF` / patent highlights, and global footer) anchor on Deep Slate Graphite (`#0F141C` / `#161D28`) with high-contrast typography and persimmon (`#FF7A59`) / cobalt (`#7AA2FF`) signaling.
2. **Typography & Editorial Hierarchy**:
   - `Bricolage Grotesque` headlines pair cleanly with optical `Newsreader` italic accents (`"intelligent"`, `"Diagrams"`, `"Internship Training"`, `"reliability"`) without ascender or descender clipping.
   - `JetBrains Mono` pill indices (`01 // HERO` through `06 // THE ENGINEERING JOURNAL`) provide uniform editorial wayfinding across every route.
3. **Specific Visual Fixes Confirmed on Refreshed Renders**:
   - **Journal Dates (`journal-desktop.png`)**: Essays `04` and `05` render full month + year (`"04 · Sep 2026 · 6 min read"`, `"05 · Oct 2026 · 5 min read"`) cleanly with zero collapsed tokens.
   - **About & Experience Alignment (`about-desktop.png`, `experience-desktop.png`)**: DigiLocker Sem I-III CGPA (`8.12 / 10`) and Sem 6 self-reported standing (`8.20 / 10`) render side-by-side cleanly; VSecure training card lists supervisor and trainers clearly with zero unredacted PDF links.
   - **Credentials Mobile (`credentials-mobile.png`)**: All gallery badges (including Udacity AWS AI & ML Scholars, MongoDB Vector Search, and DataCamp Understanding Cloud Computing) render cleanly with zero blank lazy-image boxes or text clipping, and Hackathons & Events cards explicitly show `Participation Only`.
   - **Landscape Navigation Drawer (`nav-landscape-mobile.png`)**: At `667x375`, scrollable drawer container (`max-height: calc(100dvh - 56px)`) cleanly reveals `02 SYSTEMS` down to `08 CONTACT` (`lastLinkReachable: true`).
   - **Resume & Contact (`resume-desktop.png`, `contact-desktop.png`)**: Centered `794px` A4 sheet renders single-page print layout cleanly; Contact form renders crisp labeled fields (`name`, `email`, `inquiry`, presets) with zero layout collision.

---

## 2. Responsive & Overflow Matrix (`60/60` Viewport Checks Passed)

Horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) and console/page runtime error checks passed `0px` overflow across **60 route × viewport combinations**:

- **Gate 1 Matrix (`40/40` checks across `/`, `/projects`, `/systems`, `/resume`, `/contact`)**:
  - `1440x900` (Standard Desktop): `5/5` passed (`scrollWidth === 1440`)
  - `1366x768` (Laptop): `5/5` passed (`scrollWidth === 1366`)
  - `1280x600` (Short Wide Laptop — flagship unpinned fallback): `5/5` passed (`scrollWidth === 1280`)
  - `1024x650` (Short Laptop — flagship unpinned fallback): `5/5` passed (`scrollWidth === 1024`)
  - `768x1024` (Tablet Portrait): `5/5` passed (`scrollWidth === 768`)
  - `390x844` (Mobile Portrait): `5/5` passed (`scrollWidth === 390`)
  - `667x375` (Mobile Landscape): `5/5` passed (`scrollWidth === 667`)
  - Plus `680x710` / `200%` zoom coverage verified in `gate1-verify.cjs` (`overflowFailures: []`).
- **Additional Edge Viewport Matrix (`20/20` checks across `/`, `/projects`, `/systems`, `/contact`, `/resume`)**:
  - `360x780` (Compact Mobile): `5/5` `overflow: false`, `errors: 0`
  - `767x900` (Pre-tablet Breakpoint): `5/5` `overflow: false`, `errors: 0`
  - `768x900` (Tablet Breakpoint): `5/5` `overflow: false`, `errors: 0`
  - `1920x1080` (Full HD Wide Desktop): `5/5` `overflow: false`, `errors: 0`
