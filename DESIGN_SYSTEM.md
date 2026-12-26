# SACHIN.OS — Design System Specification (`DESIGN_SYSTEM.md`)

**Selected Aesthetic**: **Kinetic Swiss Technical Monograph** (Cool Paper Alabaster, Deep Slate Graphite, Blueprint Cobalt & Signal Persimmon)
**Canonical Stitch Project**: `projects/9566699650281298659` (`SACHIN.OS — Canonical 19-Screen Redesign System`)
**Canonical Stitch Design System**: `assets/3315997731156734397` (`SACHIN.OS — Kinetic Swiss Technical Monograph`)
**Exploration Stitch Project**: `projects/11957696809233174162` (`SACHIN.OS — Visual Direction Exploration (3 Directions)`)
**Superseded Legacy Baseline**: `projects/465476371587200715` / `assets/17361568499066219277` (Warm Ivory `#F6F3EC` + Charcoal `#141413` + Vermilion `#E84A27` + Lime `#C8F135` — retired)

---

## 1. Visual Direction Exploration & Selection Rationale

To avoid blindly retaining the prior Warm Ivory `#F6F3EC` / Charcoal `#141413` palette—and to explicitly reject generic dark neon developer dashboards and warm-cream + terracotta AI templates—three genuinely distinct art directions were authored as full `DesignSystem` assets and rendered as 1440px Homepage Hero prototypes inside Stitch project `projects/11957696809233174162`, then visually inspected via downloaded PNG renders:

| Direction | Stitch Design System / Screen | Palette & Typographic Voice | Strengths | Weaknesses / Rejection Reason |
| :--- | :--- | :--- | :--- | :--- |
| **A. Kinetic Swiss Technical Monograph (SELECTED)** | `assets/12822828820700040254` / `screens/a99973fc958d46aeb9c9c4ace4ee7469` | Cool Paper Alabaster `#F3F5F8`, Deep Slate Graphite `#0F141C`, Blueprint Cobalt `#0047FF` (`#0035C5` ink), Signal Persimmon `#C8320F`; `Bricolage Grotesque` + `Newsreader` italic + `IBM Plex Sans` + `JetBrains Mono` | Unmistakable architectural/systems engineering authority; zero warm-cream or neon-cyber clichés; crisp blueprint hairlines make SVG architecture diagrams, `/systems` labs, code blocks, and A4 `/resume` print transitions effortless; dual-polarity `#0F141C` exhibition bands deliver high editorial contrast. | Requires deliberate accessible Cobalt darkening (`#0035C5` on light, `#7AA2FF` on dark) so body/link text never drops below `4.5:1`. Addressed directly in §3. |
| **B. Architectural Mineral Obsidian & Signal Copper** | `assets/13826778326683019982` / `screens/6e46e629cb1442f58c045c9fbd6dcf34` | Volcanic Obsidian `#0D1014`, Brushed Basalt `#151A21`, Alabaster Chalk `#EAEFF5`, Signal Copper `#E06D3B`, Patina Verdigris `#4EA89B`; `Syne` + `Plus Jakarta Sans` + `JetBrains Mono` | Strong foundry drama and disciplined matte dark surfaces without cyan/purple neon glow. | `Syne` display headings wrap heavily to 4 lines at large `clamp()` scales; an all-dark canvas feels visually closer to developer-dashboard conventions and introduces jarring light/dark contrast jumps when switching to A4 print sheets on `/resume`. |
| **C. Tactile Limestone Broadsheet & Forest Blueprint** | `assets/29156158732957050` / `screens/926baaed0a9c4e519ddf7108c8ee7d44` | Warm Limestone `#F1EFE8`, Rag Paper `#FAF9F5`, Deep Forest Pine `#102820`, Burnished Ochre `#B45309`, Botanical Sage `#C9CFC5`; `Newsreader` + `IBM Plex Sans` + `JetBrains Mono` | Calm archival legibility and clean tabular ledger layout. | Warm Limestone `#F1EFE8` remains too visually adjacent to the retired Warm Ivory `#F6F3EC` palette, and full-serif display reads more like a literary broadsheet than a systems/AI engineering runtime environment. |

### Selection Decision
**Direction A — Kinetic Swiss Technical Monograph** is selected as the canonical design system for SACHIN.OS, upgraded with selective **`Newsreader` Italic** contrast words inside `Bricolage Grotesque` display headlines (with explicit italic mask buffers so slanted glyphs never clip) and **dual-polarity Deep Slate Graphite (`#0F141C`) exhibition sections** for flagship showcases, architecture schematics, code blocks, and interactive `/systems` workbenches.

> **Content Truthfulness Rule**: Stitch-generated mockups occasionally synthesize placeholder copy (e.g., `"2025"` copyright, `"18ms P95"` on Giggle Gallery, or `"Rust · TypeScript"` on KISH). During Next.js implementation (M3–M6), **Stitch governs visual tokens, typography, layout rhythm, and component geometry**, while **100% of factual copy, stack labels, project descriptions, metrics, dates, and URLs MUST come strictly from verified `src/data/*` and `PROFILE_EVIDENCE_AUDIT.md`**.

---

## 2. Canonical 19-Screen Stitch Catalog

**Project**: `projects/9566699650281298659` (`SACHIN.OS — Canonical 19-Screen Redesign System`)
**Design System Asset**: `assets/3315997731156734397`
**Base URL Pattern**: `https://stitch.googleapis.com/v1/projects/9566699650281298659/files/<fileId>:download` (accessible via `StitchMCP` `get_screen` / `download_file`)

| # | Screen Title | Screen Resource ID (`projects/9566699650281298659/screens/...`) | Device / Capture (`@2x` px) | Screenshot File ID | HTML File ID |
| :-: | :--- | :--- | :--- | :--- | :--- |
| **01** | `01. Homepage — SACHIN.OS` | `739162ce578f47039d2e1302c45174fd` | `DESKTOP` (`2560×8498`) | `0eb6801ac15248c5b099e3da8eb159c6` | `36852f76d7a64aaea35c1f63de284a02` |
| **02** | `02. Homepage — Tablet (768px)` | `8df94f1bbb0842e48449451c43eff562` | `DESKTOP` (`2560×4718`, 768px stage) | `c0696bc297a24171876f6843ebe08880` | `6e7a890845364d03b7b9b6f713a45117` |
| **03** | `03. Homepage — Mobile (390px)` | `d73f8e26992f4c30a815262c6f6a7ea1` | `MOBILE` (`780×4988`) | `e6cd2b8f4ae242e690f6fb694c23c022` | `3caa6a8463af4c2cae4d6f107d7bec62` |
| **04** | `04. Full Navigation & Command Palette (⌘K)` | `e28fa6ce93044598827cd537a6472f0c` | `DESKTOP` (`2560×2048`) | `3c80f132b52744749a6d962f3475277f` | `a7a322787df142b4ae38345dd0ed2660` |
| **05** | `05. Project Archive (/projects)` | `cadc3de5210347dc9c78fc83113ac551` | `DESKTOP` (`2560×5436`) | `ab3e67c40809499cbd7e64d732d55e77` | `3873d4bb4c7a4f6abd0d319f86f0d521` |
| **06** | `06. Individual Project Case Study (/projects/contextos)` | `7a7b1ee043064fe2aa958941462fe951` | `DESKTOP` (`2560×4162`) | `79ef2e93aeba447491a05c13eec3d1af` | `0fbcaa4ae959423ea96a438568dc23a6` |
| **07** | `07. Systems Engineering Playground (/systems)` | `5e86d61255a6422aa9abb9c6caedef85` | `DESKTOP` (`2560×2856`) | `a2c24b5bde414215b7af51f307166c52` | `45816dd02fe34bc4b969cfcc1aae60b9` |
| **08** | `08. About (/about)` | `3229995b26ea42c09048b41cb22159a3` | `DESKTOP` (`2560×4054`) | `6ae4bf1d25f2457e8425393051630276` | `6a50aaedb8684b2db4d54fad3a8d47b3` |
| **09** | `09. Experience (/experience)` | `56192c2c05554d18bf79b367ead1ffad` | `DESKTOP` (`2560×3528`) | `2d8acbd150084540bf331d239203583f` | `e91f02ba6e584f54b8352e4a3756f6a1` |
| **10** | `10. Credentials (/credentials)` | `57fbd0ba2a3245718a8e37d7d524d700` | `DESKTOP` (`2560×5190`) | `65a5caf2ccf64c18b13017524d594a2a` | `77c665c4ccf142c9b6a0d093e79dc4ad` |
| **11** | `11. Journal Listing (/journal)` | `4987699b2c1544fabc064c137a53388c` | `DESKTOP` (`2560×3346`) | `914fcd5e3c5847249945c924522ff5ce` | `69141f67c64c47c1a85c9b80a5fa4fd1` |
| **12** | `12. Journal Article (/journal/how-i-designed-contextos)` | `f89c47ebc9874a93b9f00adb62500b93` | `DESKTOP` (`2560×7282`) | `866e06798efe4267ae476828fc4de0f2` | `82a6cf727aff48339b1ff28172633782` |
| **13** | `13. Resume (/resume)` | `e637e3e481294039b0efeebdf27400b9` | `DESKTOP` (`2560×2362`) | `f96cd5b7f09b4e0dad0c45a22b7677f3` | `eff88afd362841a5bdbd8f3215e2b2b8` |
| **14** | `14. Contact (/contact)` | `8f73e91420d74cfc802a9ee63942714a` | `DESKTOP` (`2560×2266`) | `427926718e7a402db5d920d1f233a56b` | `6e82a0d35da949169458488de06e6fac` |
| **15** | `15. Loading & Transition States — Desktop Storyboard (1440px)` | `5b2d19172a8a4d6591ac5f1caf54aa91` | `DESKTOP` (`2560×2240`) | `70e9b22428c647d6801595c51e0c326f` | `a28dfac4195b4b8ba8e15ad8ecbba4b9` |
| **16** | `16. Hover & Interactive States — Component Spec Board (1440px)` | `a2633067e4a64e7595fcae1e5b703103` | `DESKTOP` (`2560×4556`) | `7ad55a012d02485a910594605ba7866f` | `f877d15359484006a798cf91bf655932` |
| **17** | `17. Scroll Animation Storyboard — Desktop (1440px)` | `6d21a8873001410e9f4ced1687729223` | `DESKTOP` (`2560×3304`) | `231e6fedd2c044be8bd17e920459f03e` | `7107c130e9cc43489c247415ce0a5726` |
| **18** | `18. Typography Animation Storyboard — Desktop (1440px)` | `b772706c41cb41e6a306e34b97c59e75` | `DESKTOP` (`2560×4612`) | `cbcad3933eb7407b8849d44b7ad613c2` | `481a7e4aa5bc45868ba2c012fdd5ddae` |
| **19** | `19. Mobile Navigation States (Portrait 390x844 & Landscape 667x375 Drawer)` | `060d4ad731f94558a195acb80caf3855` | `DESKTOP` (`2560×2386`) | `c37a4fd446874e99a97e5a068f728cc9` | `77cfaf79a03a46c38778a6efcbd98f3b` |

---

## 3. Color System & WCAG 2.1 AA Contrast Matrix

### 3.1 Semantic CSS Custom Properties (`:root`)

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--bg-alabaster` | `#F3F5F8` | Primary daylight canvas (Cool Paper Alabaster) |
| `--bg-paper` | `#FFFFFF` | Elevated cards, sticky navbar, command palette, A4 resume sheet |
| `--bg-tray` | `#E8ECF2` | Recessed drafting tray, filter bar container, muted chip well |
| `--bg-graphite` | `#0F141C` | Primary ink on light AND dark exhibition band canvas (Flagships, Systems Console, Patent Plate, Code Blocks) |
| `--bg-graphite-card` | `#161D28` | Elevated card inside dark exhibition bands |
| `--ink-primary` | `#0F141C` | Primary headline & body ink on light surfaces |
| `--ink-secondary` | `#46505E` | Secondary descriptions, subtitles, metadata on light surfaces |
| `--ink-inverse` | `#F3F5F8` | Primary text on dark exhibition plates (`#0F141C` / `#161D28`) |
| `--ink-inverse-muted` | `#B3BDCC` | Secondary metadata on dark exhibition plates |
| `--accent-cobalt` | `#0047FF` | Primary button fill, SVG schematic traces, focus ring (`2px solid`), progress hairline, hover sweep |
| `--accent-cobalt-ink` | `#0035C5` | Accessible Cobalt text/links on light surfaces (`#F3F5F8` / `#FFFFFF`) |
| `--accent-cobalt-dark` | `#7AA2FF` | Accessible Cobalt text/links on dark `#0F141C` plates |
| `--accent-persimmon` | `#C8320F` | Live telemetry dot, validation error ink/border, warning/block alert on light |
| `--accent-persimmon-dark` | `#FF7A59` | Alert/telemetry ink on dark `#0F141C` plates |
| `--border-light` | `#CBD2DF` | Crisp `1px` pewter structural hairline & drafting grid line |
| `--border-dark` | `#273142` | Crisp `1px` dark hairline inside `#0F141C` exhibition bands |

### 3.2 Verified WCAG 2.1 Contrast Matrix (Mathematically Computed)

Every interactive and editorial text combination satisfies WCAG AA (`>= 4.5:1` normal text, `>= 3.0:1` UI/large text), with most pairs exceeding WCAG AAA (`>= 7.0:1`):

| Foreground | Background | Ratio | Compliance |
| :--- | :--- | :---: | :--- |
| `#0F141C` (Primary Ink) | `#F3F5F8` (Cool Alabaster) | **16.91 : 1** | AAA |
| `#0F141C` (Primary Ink) | `#FFFFFF` (Crisp Paper) | **18.47 : 1** | AAA |
| `#0F141C` (Primary Ink) | `#E8ECF2` (Recessed Tray) | **15.58 : 1** | AAA |
| `#46505E` (Secondary Slate) | `#F3F5F8` (Cool Alabaster) | **7.48 : 1** | AAA |
| `#46505E` (Secondary Slate) | `#FFFFFF` (Crisp Paper) | **8.17 : 1** | AAA |
| `#0035C5` (Cobalt Ink) | `#F3F5F8` (Cool Alabaster) | **8.30 : 1** | AAA |
| `#0035C5` (Cobalt Ink) | `#FFFFFF` (Crisp Paper) | **9.07 : 1** | AAA |
| `#FFFFFF` (Button Text) | `#0047FF` (Blueprint Cobalt) | **6.28 : 1** | AA+ |
| `#C8320F` (Signal Persimmon) | `#F3F5F8` (Cool Alabaster) | **4.91 : 1** | AA |
| `#C8320F` (Signal Persimmon) | `#FFFFFF` (Crisp Paper) | **5.36 : 1** | AA |
| `#F3F5F8` (Alabaster Ink) | `#0F141C` (Deep Graphite) | **16.91 : 1** | AAA |
| `#F3F5F8` (Alabaster Ink) | `#161D28` (Foundry Card) | **15.50 : 1** | AAA |
| `#B3BDCC` (Muted Fog) | `#0F141C` (Deep Graphite) | **9.73 : 1** | AAA |
| `#7AA2FF` (Bright Cobalt) | `#0F141C` (Deep Graphite) | **7.42 : 1** | AAA |
| `#FF7A59` (Bright Persimmon) | `#0F141C` (Deep Graphite) | **7.19 : 1** | AAA |

---

## 4. Typography Scale & Next.js Font Package Plan

### 4.1 Font Families (`next/font/google` in `src/fonts/index.ts`)

1. **`Bricolage_Grotesque`** (`--font-display`, weights `["600", "700", "800"]`, `display: "swap"`): High-character architectural grotesk for hero headlines, page titles, and exhibition plate headings.
2. **`Newsreader`** (`--font-serif`, weight `["400"]`, style `["normal", "italic"]`, `display: "swap"`): Editorial optical italic accent inside key display phrases (e.g., *"intelligent"* in hero H1) and section sub-emphasis.
3. **`IBM_Plex_Sans`** (`--font-sans`, weights `["400", "500", "600"]`, `display: "swap"`): Precision Swiss body copy, technical tables, and long-form journal prose.
4. **`JetBrains_Mono`** (`--font-mono`, weights `["400", "500", "600"]`, `display: "swap"`): Monospace index tags (`01 // HERO`), telemetry metrics, status pills, keyboard shortcuts (`⌘K`), and code blocks.

### 4.2 Fluid & Fixed Type Scale

| Token | Font Family | Size / Fluid `clamp()` | Line Height | Tracking | Weight |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `display-hero` | Bricolage Grotesque (+ Newsreader Italic accent) | `clamp(2.375rem, 4.8vw, 4.5rem)` (`38px → 72px`) | `1.00` | `-0.03em` (grotesk), `-0.01em` (italic) | `700` / `400 italic` |
| `display-lg` | Bricolage Grotesque | `clamp(2.125rem, 3.6vw, 3.5rem)` (`34px → 56px`) | `1.05` | `-0.03em` | `700` |
| `headline-lg` | Bricolage Grotesque | `clamp(1.75rem, 2.5vw, 2.25rem)` (`28px → 36px`) | `1.15` | `-0.02em` | `700` |
| `headline-md` | Bricolage Grotesque | `1.5rem` (`24px`) | `1.25` | `-0.02em` | `600` |
| `headline-sm` | Bricolage Grotesque | `1.25rem` (`20px`) | `1.30` | `-0.01em` | `600` |
| `body-lg` | IBM Plex Sans | `1.125rem` (`18px`) | `1.60` | `0em` | `400` |
| `body-md` | IBM Plex Sans | `1rem` (`16px`) | `1.55` | `0em` | `400` |
| `body-sm` | IBM Plex Sans | `0.875rem` (`14px`) | `1.50` | `0em` | `400–500` |
| `label-lg` | JetBrains Mono | `0.875rem` (`14px`) | `1.35` | `+0.10em` | `600` |
| `label-md` | JetBrains Mono | `0.75rem` (`12px`) | `1.33` | `+0.14em` | `600` |
| `label-sm` | JetBrains Mono | `0.6875rem` (`11px`) | `1.27` | `+0.18em` | `500` |

> **Italic Ascender Buffer Rule**: Any `Newsreader` italic token inside an overflow-clipped reveal mask MUST carry `padding-inline: 0.08em; margin-inline: -0.08em; padding-block-end: 0.06em` so slanted ascenders (`l`, `t`, `f`) and descenders (`g`, `y`) never clip.

---

## 5. Spacing, Grid, Surfaces & Elevation Rules

- **Container**: `max-w-[1440px] mx-auto` with `2rem` (`32px`) horizontal padding on desktop (`>= 1024px`), `1.5rem` (`24px`) on tablet (`768px–1023px`), and `1rem` (`16px`) on mobile (`< 768px`).
- **Grid**:
  - Desktop (`>= 1024px`): 12 columns, `1.5rem` (`24px`) gutter.
  - Tablet (`768px–1023px`): 8 columns, `1.25rem` (`20px`) gutter.
  - Mobile (`< 768px`): 4 columns, `1rem` (`16px`) gutter.
- **Spacing Scale**: `space-xs: 0.25rem (4px)`, `space-sm: 0.5rem (8px)`, `space-md: 1rem (16px)`, `space-lg: 1.5rem (24px)`, `space-xl: 2.5rem (40px)`, `space-2xl: 4rem (64px)`.
- **Surface & Elevation Discipline**:
  - **Zero blurry drop shadows** on cards or layout bands (exception: subtle crisp structural ring `0 0 0 1px rgba(15, 20, 28, 0.12)` + backdrop scrim for modal Command Palette).
  - Depth is created strictly via tonal surface steps (`#F3F5F8` → `#FFFFFF` → `#E8ECF2`, or `#0F141C` → `#161D28`) and `1px` crisp structural borders (`#CBD2DF` light / `#273142` dark).
  - **Border Radius**: `4px` (`rounded`) for cards, buttons, inputs, and exhibition plates; `9999px` (`rounded-full`) reserved exclusively for status telemetry pills (`01 // HERO`).
  - **Drafting Background Grid**: Subtle `48px × 48px` `1px` `#CBD2DF` (`opacity: 0.35`) architectural drafting grid on light hero/workbench sections (`pointer-events: none`), omitted on long-form `/journal/[slug]` reading columns and `@media print` for maximum prose clarity.

---

## 6. Component Specifications

1. **Sticky `Navbar` & Mobile Navigation Drawer (`Screens 01, 02, 03, 04, 19`)**:
   - Desktop height `64px`, Mobile height `56px`, `1px solid #CBD2DF` bottom rule, `#FFFFFF` (`bg-paper/95 backdrop-blur-sm`).
   - Left: `SACHIN.OS` wordmark + live section spy pill (`01 // HERO` with `#C8320F` dot) updated bidirectionally via geometric + `IntersectionObserver` scroll-spy (`#hero`, `#discipline-ticker`, `#flagship`, `#proof`, `#archive`).
   - Center/Right: All 8 routes (`Projects`, `Systems`, `About`, `Experience`, `Credentials`, `Journal`, `Resume`, `Contact`) + `Search ⌘K` button whose accessible name explicitly includes `"Search"` (fixing Audit #10).
   - Mobile Drawer (`< 1024px`): `48px` minimum touch rows; height capped at `max-height: calc(100dvh - 56px)` with `overflow-y: auto; overscroll-behavior: contain` so `667×375` landscape viewports reach `Journal`, `Resume`, and `Contact` with zero clipping (fixing Audit #09).
2. **Command Palette (`⌘K`) (`Screen 04`)**:
   - Crisp `#FFFFFF` modal (`max-w-[640px]`, `1px solid #0F141C`, `2px solid #0047FF` focus ring).
   - Live match counter badge (`06 MATCHES` in `JetBrains Mono`), polite `aria-live` announcement of active option, `scrollIntoView({ block: "nearest" })` inside bounded scrollable listbox, strict modal `Tab` / `Shift+Tab` focus trap, and focus restoration to the opener button on `Esc` / close (fixing Audit #10).
3. **Swiss Buttons & Directional Links (`Screen 16`)**:
   - Primary CTA: `#0047FF` fill, `#FFFFFF` text, `4px` radius, `min-h-[44px]`, angled `#0F141C` hover sweep scoped strictly to `@media (hover: hover) and (pointer: fine)`.
   - Secondary CTA: `#FFFFFF` fill, `1px solid #0F141C` border, `#0F141C` text.
   - Focus-Visible: `outline: 2px solid #0047FF; outline-offset: 2px` on every interactive control.
   - Pointer Guardrail: Custom pointer indicator (if enabled) gated identically in CSS & JS to `(min-width: 768px) and (hover: hover) and (pointer: fine)` — native cursor is NEVER hidden below `768px` or on touch/inputs (fixing Audit #07).
4. **Dual-Polarity Flagship Exhibition Stage & Chapter Rail (`Screens 01, 02, 03, 17`)**:
   - Deep Slate Graphite `#0F141C` band with `min-h-full` background coverage (preventing early band termination at `1440×900`).
   - Left sticky chapter rail (`01`, `02`, `03`...) + keyboard `ArrowLeft`/`ArrowRight` navigation.
   - **Pinning Guardrail**: Horizontal scroll pinning activates **ONLY** when `(min-width: 1024px)` AND `(prefers-reduced-motion: no-preference)` AND `availableStageHeight >= tallestPanelHeight` (measured below sticky header + chapter bar). Short viewports (`1280×600`, `1024×650`, `200%` zoom) cleanly stack vertically with zero clipped bottom actions (fixing Audit #04).
   - **State & Focus Invariants**: Decoupled `requestedChapter` from rendered progress (rapid clicks/arrow presses settle monotonically on final target; Audit #02); non-active pinned panels carry `inert` so `Tab` never enters offscreen slides (Audit #03).
   - **Media Preview vs Case Study**: Flagship media preview surfaces expose an explicit `"▶ Preview"` toggle that plays/pauses the preview inline (`preload="none"` until triggered), strictly separate from the `"Case Study"` link (fixing Audit #12).
5. **Interactive Systems Workbench & Architecture Diagrams (`Screens 06, 07`)**:
   - Persistent `ViewportLabSlot` anchor wrapper owns each lab's `id` (`contextos-lab`, etc.) with zero duplicate child IDs (Audit #14).
   - SVG architecture diagrams use `#0F141C` plates, `#273142` node borders, `#0047FF` / `#7AA2FF` signal paths, and keyboard-focusable node inspection.
   - Optional WebGL/Canvas 2D scene strictly lazy-loaded (`next/dynamic(..., { ssr: false })`), paused when offscreen or tab-hidden, and fully disposed on unmount.
6. **Single-Page A4 Resume Sheet (`Screen 13`)**:
   - Crisp `#FFFFFF` `794px` A4 sheet centered on `#F3F5F8` workspace.
   - Role switcher (`Software Engineering`, `Applied AI & Systems`, `Full-Stack & Mobile`), `"Cybersecurity Internship (Training)"` heading, zero phone/roll numbers.
   - `@page { size: A4; margin: 10mm; }` + tight `@media print` rules guaranteeing **strictly 1 page** across all 3 editions in headless Chrome A4 PDF export (Audit #13).
7. **Contact Workbench (`Screen 14`)**:
   - Preset pills (`Software Engineering Role`, `AI Systems Collaboration`, `Project Architecture Inquiry`) + labeled accessible inputs.
   - Editing any field or switching presets immediately clears `preparedMailto` and stale submission status (Audit #11).

---

## 7. Animation, Kinetic Typography & SSR Safety Specifications

- **Primary Easing**: `cubic-bezier(0.22, 1, 0.36, 1)` (exponential settle, zero overshoot).
- **Duration Budget**:
  - Hover tracking/underline: `160ms`
  - State morph (`CaseStudyDepthOverview`, nav spy pill): `180ms–200ms`
  - Route transition shutter wipe (`template.tsx`): `280ms` (`4-column` `#0F141C` / `#0047FF` wipe + `2px` top progress line; underlying headings stay `opacity >= 0.94`)
  - Kinetic word stagger: `42ms` per word (`translateY(18% -> 0)`)
  - SVG Cobalt underline draw (`pathLength: 0 -> 1`): `460ms`
  - Hexadecimal scramble (`0123456789ABCDEF`): `180ms–220ms` on nav/index badges
  - Discipline ticker direction skew: `skewX(-8deg)` scroll down / `skewX(+8deg)` scroll up / `0deg` settled
- **CRITICAL SSR & Hydration Invariants (Audit #01, #06, #08)**:
  - **Root Scroll**: `html { scroll-behavior: auto; }` so Next.js client route changes, Back, and Forward always open at `scrollY === 0` on frame 1 (Audit #01).
  - **SSR Immediate Visibility**: Initial HTML + initial CSS paint MUST keep `h1`, role/education copy, CTAs, and nav links at `opacity: 1` and `clip-path: none`—never hide elements behind `opacity: 0` or `animation-fill-mode: backwards` before hydration (Audit #08).
  - **Hydration-Safe Reduced Motion**: Never branch React render markup on `window.matchMedia('(prefers-reduced-motion: reduce)')`; use `useSafeReducedMotion()` (`false` during SSR & initial hydration pass) paired with CSS `@media (prefers-reduced-motion: reduce)` (`animation: none; transition-duration: 0ms;`) (Audit #06).

---

## 8. Responsive Breakpoints Matrix

| Viewport Profile | Width × Height | Grid & Navigation Behavior | Flagship Stage Behavior |
| :--- | :---: | :--- | :--- |
| **Mobile Portrait** | `390 × 844` | 4-col grid, `1rem` margin, `56px` sticky bar, `48px` drawer links, native cursor | Vertical stacked cards, inline tap-to-play preview toggle |
| **Mobile Landscape** | `667 × 375` | `max-height: calc(100dvh - 56px)` scrollable drawer (`overscroll-contain`), all 8 links reachable | Vertical stacked cards |
| **Narrow Tablet / Split** | `680 × 710` | 4/8-col adaptive stack, native cursor preserved (`< 768px`) | Vertical stacked cards |
| **Tablet Portrait** | `768 × 1024` | 8-col grid, `1.5rem` margin, drawer/hamburger nav | Vertical stacked exhibition plates, zero clipping |
| **Short Laptop** | `1024 × 650` | 12-col grid, full desktop sticky navbar | **Unpinned vertical stack** (height check fails `availableStageHeight >= tallestPanelHeight`) |
| **Short Wide Laptop** | `1280 × 600` | 12-col grid, full desktop sticky navbar | **Unpinned vertical stack** (prevents bottom CTA clipping; Audit #04) |
| **Standard Desktop** | `1366 × 768` / `1440 × 900` | 12-col grid (`max-w-[1440px]`), fine-pointer hover/cursor enabled | Pinned chapter rail active when tallest panel fits cleanly; `min-h-full` dark stage |
| **200% Browser Zoom** | `1440 @ 200%` (~`720px` CSS) | Collapses cleanly to mobile/tablet stack with `0px` horizontal overflow | Unpinned vertical stack, zero overlapping controls |

---

## 9. Honest Stitch MCP Observations & Limitations

During M2 exploration and 19-screen generation via `StitchMCP`, the following concrete tool characteristics and limits were observed:
1. **`list_screens` Indexing Lag on New Projects**: Calling `list_screens` on `projects/9566699650281298659` immediately after batch generation returned `{}` despite `get_project` updating the live thumbnail and all 19 `generate_screen_from_text` calls returning valid screen IDs, PNGs, and HTML files (`get_screen` and `download_file` resolved individual screens reliably).
2. **Static Snapshot Rendering**: Stitch generates static HTML/CSS captures (`2560px` `@2x` desktop / `780px` `@2x` mobile). It cannot execute GSAP `ScrollTrigger` pinning, `inert` offscreen panel toggling, interactive RRF slider math, Canvas 2D / WebGL scenes, or short-viewport `1280×600` / `667×375` reflow—those behaviors are specified in Storyboards `15–19` and must be implemented and Playwright-verified in M3–M7.
3. **Font Pairing Enum Constraint**: `create_design_system` allows one `headlineFont`, one `bodyFont`, and one `labelFont` enum (`BRICOLAGE_GROTESQUE`, `IBM_PLEX_SANS`, `JETBRAINS_MONO`), whereas production Next.js mixes `Newsreader` italic inline inside `Bricolage Grotesque` display headlines via `next/font/google`.
4. **Generated Copy Improvisation**: Stitch occasionally substitutes plausible-sounding placeholder metrics or years (e.g., `"2025"` or `"18ms P95"`) inside visual mockups; M3–M6 code must strictly bind to verified `src/data/*` facts.
