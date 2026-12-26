# SACHIN.OS — Accessibility Report (WCAG 2.2 AA)

**Verification Standards**: `axe-core` automated audits, Lighthouse Accessibility (`10/10` runs), Playwright keyboard/focus/reduced-motion/SSR probes
**Target Server**: Local production build (`next start -p 3109`, headless Google Chrome `159.0.8154.113`)

---

## 1. Automated Score & Violation Summary

- **`axe-core` Audit (`gate1-verify.cjs`)**: `0` violations (`axeTotalViolations: 0`) across `10` tested routes:
  - `/`, `/projects`, `/projects/contextos`, `/projects/giggle-gallery`, `/systems`, `/about`, `/experience`, `/credentials`, `/resume`, `/contact`
- **Lighthouse Accessibility Scores (`lh-final/summary.json`)**: `100 / 100` on **all 10 runs** (`5` routes × `mobile` & `desktop`: `/`, `/projects`, `/systems`, `/resume`, `/contact`).

---

## 2. Remediated Accessibility Findings & Behavioral Invariants

1. **`label-content-name-mismatch` (Resolved)**:
   - Aligned visible button/link text with accessible names across `CommandPalette` (explicit `"Search"` in opener label), `EditorialFlagshipShowcases`, `ProjectShowcase`, and `ArchitectureDiagram`.
2. **`target-size` on `/resume` (Resolved)**:
   - Interactive role selector/print controls satisfy interactive screen target size (`>= 24px` screen min-height) while preserving compact single-page A4 print layout (`print:min-h-0`).
3. **`heading-order` on `/contact` (Resolved)**:
   - Corrected section hierarchy in `ContactPanel` so sub-sections descend sequentially from `<h1>` to `<h2>` without skipped heading levels.
4. **Offscreen Pinned Panel Focus Isolation (`Audit #03`)**:
   - Non-active slides inside `EditorialFlagshipShowcases` receive the HTML `inert` attribute, preventing keyboard `Tab` focus from entering offscreen translated cards and keeping focus synchronized with visible content.
5. **Command Palette (`⌘K`) Keyboard & Screen Reader Contract (`Audit #10`)**:
   - Tested and verified in `gate1-verify.cjs`: modal `dialog` opens visibly, maintains `Tab`/`Shift+Tab` focus trap, updates polite `aria-live` announcements (`"14 MATCHES. Active: ..."`), scrolls active option into view (`activeInView: true`), and restores focus back to the trigger button upon closing.
6. **Reduced Motion & SSR No-JS Resilience (`Audit #06` & `#08`)**:
   - `prefers-reduced-motion: reduce` test across `/`, `/projects`, and `/systems` logged `0` console/page errors and unpinned horizontal scroll tracks into natural vertical flow (`useSafeReducedMotion()` prevents hydration mismatch).
   - JavaScript-blocked SSR test verified hero `<h1>`, role/education summary, CTA, and navigation links all render immediately at `opacity: 1`, `visibility: visible`, `clipPath: none`.
7. **Pointer Visibility & Native Cursor Protection (`Audit #07`)**:
   - Custom cursor indicator activates strictly under `(min-width: 768px) and (hover: hover) and (pointer: fine)` and restores native `auto` / `text` cursors on touch/narrow viewports and inputs.
8. **Form Autocomplete & Error Clarity**:
   - Added semantic `autoComplete="name"`, `autoComplete="email"`, and `autoComplete="off"` on `/contact` inputs (`0` Chrome DevTools form/autocomplete issues in CDP `Audits.enable`).
9. **Video Accessibility**:
   - Flagship demonstration videos expose explicit Play/Pause `"Preview"` toggles (`preload="none"` until triggered), poster imagery, and WebVTT captions (`CONTEXTOS-WEBVTT (.VTT)` and sibling `.vtt` caption tracks).
