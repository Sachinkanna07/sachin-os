# SACHIN.OS — Live-Browser Reference Engineering Analysis

**Inspection Date**: December 25, 2026
**Browser Runtime**: Headless Google Chrome (`159.0.8154.113`) via Playwright across Desktop (`1440×900`), Mobile (`390×844`, touch enabled), and `prefers-reduced-motion: reduce` (`1440×900`).
**Constraint**: Behavioral and architectural study only—**zero** copied source code, brand identities, copy, or visual assets.

---

## 1. Live-Browser Telemetry Matrix

| Reference | Final URL (Status) | Palette & Type Voice | Desktop (`1440×900`) Metrics | Mobile (`390×844`) Metrics | Reduced Motion (`1440×900`) & Key Findings |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Dylan Brouwer** | `https://www.dylanbrouwer.com/` (`.design` redirects `200`) | `#F1F1F1` / `#3C3A3E` · `ABC Gravity Variable`, `Die Grotesk B`, `IBM Plex Mono` | `scrollH: 8305px`, `overflowX: false`, `h1: 273.75px`, `header: fixed 60px`, `1` canvas, `7` videos (`preload="none"` on 5+), `DCL: 2388ms` | `scrollH: 5535px`, `overflowX: false`, `h1: 84.68px`, `header: absolute 65px` | `h1` stays `opacity: 1, clip-path: none` on load; `html` `scroll-behavior: auto`. Gap: `hasSkipLink: false`, `mainCount: 0`. |
| **Lando Norris** | `https://landonorris.com/` (`200`) | `#282C20` / `#F4F4ED` · `Mona Sans Variable`, `Brier` | `scrollH: 11338px`, `overflowX: false`, `20` canvases, `85` SVGs, `DCL: 1522ms` | `scrollH: 10081px`, `overflowX: false`, `scrollY: 3528` unlocked | Desktop normal mode blocked programmatic `window.scrollTo` (`scrollY: 0`), whereas `reducedMotion: reduce` unlocked native scroll (`scrollY: 3968`). Semantic `h1` hidden with `clip-path: inset(50%)`. |
| **Guillaume Zhu** | `https://guillaumezhu.com/` (`200`) | `#F5E7DF` / `#000000` · `Cabinet Grotesk`, `Satoshi` | `scrollH: 25245px`, `overflowX: false`, `header: fixed 124px`, `4` canvases | `scrollH: 25689px`, `overflowX: false`, `header: fixed 100px` | `reducedMotion: reduce` cleanly unpins horizontal stages into vertical flow (`scrollH` expands to `28565px`). Semantic `h1` hidden at `16px` via `inset(50%)`; missing skip link. |
| **Dennis Snellenberg** | `https://dennissnellenberg.com/` (`200`) | `#1C1D20` · `Dennis Sans` | `scrollH: 900px` locked during intro curtain, `bodyCursor: "wait"`, `h1: 216px` | `scrollH: 3690px`, `overflowX: false`, `h1: 144px` | Preloader curtain locks desktop `scrollHeight` and sets `cursor: wait` on initial load (`DCL: 3553ms`). Strong full-width oversized display typography, weak initial interactivity. |
| **Rauno Freiberg** | `https://rauno.me/` (`200`) | `#EDEDED` / `#000000` · Custom Sans + `JetBrains Mono` | `scrollH: 6108px`, `h1: 32px` visible, `DCL: 1159ms`, `load: 1162ms` | `scrollH: 844px`, `overflowX: true` (`scrollW: 2994`) | Fastest load & clearest immediate value proposition (`h1` visible on frame 1), but horizontal track triggers `overflowX: true` (`scrollW: 6648` desktop / `2994` mobile). |

---

## 2. Detailed Behavioral Observations by Dimension

### 2.1 Hero Pacing & First-Paint Visibility
- **What Works**:
  - **Dylan Brouwer** renders an immediate, unmistakable display statement (`h1` `273.75px` desktop / `84.68px` mobile) at `opacity: 1` and `clip-path: none` on initial paint without blocking the fold behind a multi-second splash preloader.
  - **Rauno Freiberg** achieves a `1.16s` full load and puts a crisp, legible identity statement in the visible `<h1>` immediately on frame 1.
- **What Fails (Rejected for SACHIN.OS)**:
  - **Dennis Snellenberg** sets `body { cursor: wait }` and traps desktop `scrollHeight` at `900px` behind an intro curtain (`3.55s` DCL).
  - **Lando Norris** and **Guillaume Zhu** hide the semantic `<h1>` inside `clip-path: inset(50%)` while using decorative canvases/SVGs for the hero visual.
  - **SACHIN.OS Rule**: Never ship a blocking splash preloader or `cursor: wait`. Keep the real semantic `<h1>`, role/education identity, primary CTAs, and header navigation at `opacity: 1` and `clip-path: none` in initial SSR HTML + CSS even if JS is blocked or delayed `1.2s+`.

### 2.2 Typography Reveals & Italic Mask Protection
- **Observed Craft**:
  - **Dylan Brouwer**: Uses variable/split display typography with `translate3d` / `rotateX` / blur-resolution entrances. Crucially, slanted/italic inline glyphs use `padding-inline` + compensating negative `margin-inline` inside overflow masks so ascenders and descenders never clip.
  - **Lando Norris**: Pairs line-level `clip-path` reveals with solid block-color sweep overlays (`transform-origin: right center`, `scaleX(1 -> 0)`), giving mechanical editorial precision rather than generic fade-ups.
  - **Guillaume Zhu**: Combines scrubbed horizontal `mask-image` text unveils with active-item font-weight transitions.
- **SACHIN.OS Rule**: Apply progressive kinetic typography post-hydration (never hiding SSR initial text via `animation-fill-mode: backwards`), include horizontal italic mask buffers in typographic primitives, and keep split visual glyph spans `aria-hidden="true"` inside an accessible `aria-label` / `.sr-only` heading.

### 2.3 Scroll Choreography & Reduced-Motion Reflow
- **Observed Craft**:
  - **All 3 primary references (`dylanbrouwer.com`, `landonorris.com`, `guillaumezhu.com`)** keep `html { scroll-behavior: auto; }`—they do **not** apply global CSS `scroll-behavior: smooth` on `<html>`, avoiding Next.js/SPA route scroll-reset traps.
  - **Guillaume Zhu** unpins horizontal scroll-linked tracks automatically under `prefers-reduced-motion: reduce` (`scrollHeight` expands from `25,245px` to `28,565px`), proving vertical stacking is the right reduced-motion contract.
  - **Dylan Brouwer** drops desktop sticky/fixed chrome (`header: fixed -> absolute`) and compresses total vertical scroll height by 33% (`8305px -> 5535px`) on `390×844` mobile.
- **What Fails (Rejected for SACHIN.OS)**:
  - **Lando Norris** locked native `window.scrollTo` on desktop normal motion (`scrollY` stayed `0`), and **Guillaume Zhu** stretches a single page past `25,000px`.
  - **SACHIN.OS Rule**: Never hijack native vertical scroll. Pin desktop flagship spreads **only** when `(min-width: 1024px)`, `prefers-reduced-motion: no-preference`, and `availableStageHeight >= tallestPanelHeight`; stack cleanly everywhere else (`1280×600`, `1024×650`, `200%` zoom, `390×844`). Mark offscreen pinned panels `inert` so `Tab` never enters translated offscreen DOM.

### 2.4 Cursor, Hover & Media Gating
- **Observed Craft**:
  - **Dylan Brouwer**: Scopes directional pill/underline hover sweeps strictly behind `@media (hover: hover) and (pointer: fine)` with instant `:active` touch feedback, and gates below-the-fold project videos with `preload="none"` + explicit touch triggers on mobile.
  - **Guillaume Zhu**: Provides keyboard (`ArrowLeft`/`ArrowRight`) + pointer drag + `aria-describedby` screen-reader instructions on interactive 3D showcase cards.
- **SACHIN.OS Rule**: Gate `cursor: none` and custom pointer tracking behind `(min-width: 768px) and (hover: hover) and (pointer: fine)` so native cursors never vanish on narrow/touch/input contexts. Keep all `<video>` previews at `preload="none"` with static posters and make mobile taps toggle preview playback directly instead of hijacking navigation.

### 2.5 Performance, Accessibility & Viewport Overflow Lessons
- **Accessibility Gaps in References**: Every inspected award site lacked a `"Skip to main content"` link, `dylanbrouwer.com` had `mainCount: 0`, and `rauno.me` triggered `overflowX: true` (`scrollWidth: 6648` desktop / `2994` mobile).
- **SACHIN.OS Rule**: Maintain `100` Lighthouse Accessibility & SEO, `>= 95` Performance, `CLS = 0`, single `<main id="main-content">`, visible skip link, `0px` horizontal overflow (`scrollWidth <= innerWidth`) across all viewports including `200%` zoom, and `⌘K` Command Palette fast-jumping so visitors never endure `25,000px` of linear scroll fatigue.

---

## 3. Original Translation Strategy for the SACHIN.OS Redesign

1. **Fresh Multi-Direction Aesthetic Exploration (M2)**: Do **not** blindly carry over the legacy `#F6F3EC / #141413` ivory/charcoal composition (`feat/motion-ux-perf-sprint`) or the older `#080D18` navy draft (`docs/REFERENCE_ANALYSIS.md`). Explore 3+ distinct art-directed palettes and typographic pairings in Google Stitch before locking `DESIGN_SYSTEM.md`.
2. **Editorial Storytelling + Engineering Proof (Not Agency Fluff)**: Replace generic creative-agency copy and full-screen preloader curtains with immediate systems-engineer clarity—pair Sachin Kanna M's human/academic anchor and interactive systems depth (`ContextOS`, `Giggle Gallery`, `AgentShield`, `Civora`, `KISH`) with tactile Canvas 2D / interactive SVG / selective lazy WebGL architecture visualizations.
3. **Zero Copied Assets or Code**: All components, motion primitives, layout grids, and graphics are engineered natively in Next.js `16.5.3` + React `19` + Tailwind `v4` + GSAP `3.15` + Motion `15`.
