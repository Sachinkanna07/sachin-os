# SACHIN.OS — Kinetic Typography & Dual-Mode Atelier Design Specification

> **Source Reference**: Google Stitch project `SACHIN.OS — Kinetic Typography` (`projects/465476371587200715`), Design System `assets/17361568499066219277`.

---

## 1. Stitch Reference Screens

| # | Screen Title | Stitch Resource Name | Focus |
| :--- | :--- | :--- | :--- |
| 01 | `SACHIN.OS — Homepage Hero` | `projects/465476371587200715/screens/3a241b530d2e48dabcbba1cca6ee6bb8` | Hero typography composition, eyebrows, availability pill, portrait callouts, CTA stack |
| 02 | `SACHIN.OS — Hero Headline Animation States Storyboard` | `projects/465476371587200715/screens/1bf4831bbfc143ce8912ea7f41a020a3` | 4-state hero sequence (`0ms` clip-mask, `168ms` char sweep + tracking, `420ms` SVG stroke, `640ms` settled / reduced motion) |
| 03 | `SACHIN.OS — Project Explorer` | `projects/465476371587200715/screens/41f23d657d924a53b63da2b0fca1dd45` | Dual-mode light/dark exhibition typography, staggered titles, monospace kickers & badges |
| 04 | `SACHIN.OS — ContextOS Case Study Title Transitions` | `projects/465476371587200715/screens/8703ed0e979b4ae7ae6892ce2d83652d` | Route shared-title handoff, scrambled system header, `CaseStudyDepthOverview` 3-state tab morph |
| 05 | `SACHIN.OS — Scroll-Triggered Section Heading Reveals` | `projects/465476371587200715/screens/1414f4fec1ed4266b2b941d2942e5298` | Scroll-driven vermilion hairline draw (`scaleX`), vertical clip-path heading entrance, bidirectional scroll replay |
| 06 | `SACHIN.OS — Navigation & Interactive Typography` | `projects/465476371587200715/screens/3c30ac7a10a24579a33c571c4083371f` | Brand scramble, scroll-spy pill morph, Command Palette live match counter, link states (`+0.02em`), cube face weight shift |

---

## 2. Color Tokens (Dual-Mode Atelier)

| Token Name | Hex | Role |
| :--- | :--- | :--- |
| Warm Ivory (`--bg-ivory`) | `#F6F3EC` | Primary light canvas surface |
| Paper Stone (`--bg-stone`) | `#EFECE3` | Secondary section alternating band & sunken tray |
| Warm Alabaster (`--bg-card`) | `#FAF8F4` | Elevated card, navbar header, command palette dialog |
| Deep Charcoal (`--ink-charcoal`) | `#141413` | Primary editorial ink & dark exhibition plate background |
| Vermilion (`--accent-vermilion`) | `#E84A27` | Primary underline stroke, active rule, focus ring, primary brand mark |
| Vermilion Accessible Ink | `#A82E12` / `#B83214` | WCAG AA (`>= 4.5:1`) vermilion copy on ivory surfaces |
| Electric Lime (`--accent-lime`) | `#C8F135` | Live status telemetry dots, dark-plate highlights |
| Muted Editorial Ink | `#595751` / `#5E5C57` | High-contrast secondary metadata (`>= 4.5:1` on `#F6F3EC`) |
| Hairline Border Light / Dark | `#DAD6CC` / `#2B2A27` | `1px` crisp structural separators replacing blurry shadows |

---

## 3. Typography Scale & Families

Fonts loaded cleanly in Next.js (`src/fonts/`):
- **Primary Display Grotesk**: `Space Grotesk` (`500` medium, `700` bold)
- **Editorial Serif Contrast**: `Instrument Serif` (`400` normal, `400` italic)
- **Technical Monospace**: `JetBrains Mono` (`400` normal, `600` semibold)

| Level | Font | Desktop Size / Line Height | Tracking | Weight |
| :--- | :--- | :--- | :--- | :--- |
| `hero-display` | Space Grotesk + Instrument Serif Italic | `clamp(2.55rem, 5.7vw, 4.95rem)` / `0.98` | `-0.03em` (grotesk), `-0.01em` (serif) | `700` / `400 italic` |
| `display-lg` | Space Grotesk | `56px` / `60px` (`36px` / `40px` mobile) | `-0.03em` | `700` |
| `headline-lg` | Space Grotesk | `32px` / `38px` | `-0.02em` | `700` |
| `headline-md` | Space Grotesk | `24px` / `30px` | `-0.02em` | `500` |
| `headline-sm` | Space Grotesk | `20px` / `26px` | `-0.01em` | `500` |
| `body-lg` / `body-md` / `body-sm` | Space Grotesk | `18px/28px`, `16px/24px`, `14px/20px` | `0em` | `400–500` |
| `label-lg` / `label-md` / `label-sm` | JetBrains Mono | `14px`, `12px`, `11px` | `+0.12em` to `+0.22em` | `400` / `600` |

---

## 4. Layout & Spacing Tokens

- **Grid**: 12-column desktop (`1.5rem` gutter, `2rem` horizontal margin), collapsing cleanly at `< 768px` to 4 columns / single-column editorial stacks (`1.25rem` margin).
- **Spacing scale**: `space-xs: 0.25rem`, `space-sm: 0.5rem`, `space-md: 1rem`, `space-lg: 1.5rem`, `space-xl: 2.5rem`.
- **Elevation**: Zero heavy drop shadows; depth achieved strictly via tonal paper steps (`#F6F3EC` vs `#EFECE3` vs `#FAF8F4` vs `#141413`) and `1px` structural hairline borders (`border-[#DAD6CC]`, `border-[#141413]`).

---

## 5. Kinetic Typography & Motion Specifications

- **Primary Easing Curve**: `cubic-bezier(0.22, 1, 0.36, 1)` (custom exponential settle — zero bouncy overshoot).
- **Motion Durations**:
  - Link hover / tracking shift: `150ms–180ms` (`+0.02em` tracking expansion on pointer hover).
  - State morph (`TextMorph`, `CaseStudyDepthOverview` sliding indicator, nav section indicator): `180ms–220ms`.
  - Section & clip-mask reveal (`MaskedTextReveal`, `SectionHeadingReveal`): `400ms–420ms`.
  - SVG Vermilion hero ink underline stroke (`pathLength: 0 -> 1`): `480ms` starting after headline word sequence settles.
- **Stagger Cadence**:
  - **Character sweep (`SplitTextReveal by="char"`)**: `18ms` per character, paired with optical tracking relaxation (`0.04em -> -0.01em`), automatically capped (`<= 48` chars) to avoid DOM bloat.
  - **Word stagger (`KineticHeadline` / `SplitTextReveal by="word"`)**: `42ms` per word rising out of vertical `clip-path: inset(0 0 100% 0)` masks (`translate3d(0, 72%, 0) -> translate3d(0, 0, 0)`).
  - **Split-line editorial reveal (`SplitLineReveal`)**: `75ms` stagger per line container inside clip bounds (`100% -> 0%`).
  - **Character Scramble (`TextScramble`)**: Hexadecimal engineering glyphs (`0123456789ABCDEF`) preserving delimiters (` `, `/`, `·`) in a direct DOM text ref over `180ms–240ms`.
- **Scroll-Triggered Section Headings**:
  - Powered by dynamic **GSAP + ScrollTrigger** (`onEnter` & `onEnterBack`) so headings animate noticeably when scrolling **down into** a band and replay cleanly when scrolling **back up**, without hiding elements at `opacity: 0` prior to hydration or when loaded mid-page.
- **Route Transitions & Shared Elements**:
  - `CaseStudyTitleReveal` (`<ViewTransition name="project-title-[slug]">`) + Motion `layoutId` continuity + template `view-transition` + `KineticHeadline` mount reveal guarantee smooth non-blanking headings across all direct hits, refreshes, and client transitions.
- **Accessibility & `prefers-reduced-motion`**:
  - Initial HTML always renders full readable copy (`opacity: 1`).
  - Selectable text preserved on headings and copy; screen readers receive unified accessible names (`aria-label` on headings, `.sr-only` static copy inside character/token splits).
  - Under `prefers-reduced-motion: reduce`, all clip-path wipes, transforms, staggers, scrambles, and GSAP timelines are disabled immediately.
