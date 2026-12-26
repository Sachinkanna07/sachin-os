---
name: web-accessibility
description: WCAG 2.2 AA compliance, Axe audit rules, keyboard focus management, inert offscreen panels, and hydration-safe reduced motion for SACHIN.OS.
---

# SACHIN.OS Web Accessibility Skill

## Standards & Verification Gate
- Target **WCAG 2.2 Level AA** across all 26+ routes (`Lighthouse Accessibility = 100`, `0` critical/serious `@axe-core/playwright` violations).
- Verify semantic landmarks on every page: single `<header>`, single `<main id="main-content">`, `<nav aria-label="...">`, single `<h1>` per page, and logical `<h2>`/`<h3>` hierarchy without skipped levels.
- Keep a visible `"Skip to main content"` link as the first focusable element on every route.

## Critical SACHIN.OS Accessibility Invariants
1. **Hydration-Safe Reduced Motion (Audit #06)**:
   - NEVER branch JSX structure, inline styles, or initial animation props on `window.matchMedia('(prefers-reduced-motion: reduce)')` during SSR or first client render.
   - Use `useSafeReducedMotion()` returning `false` during SSR & initial hydration, updating inside `useEffect` (plus `<MotionConfig reducedMotion="user">` and CSS `@media (prefers-reduced-motion: reduce)` / `motion-reduce:*`).
2. **Inert Offscreen Pinned Panels (Audit #03)**:
   - When desktop horizontal showcase spreads are pinned, apply `inert` (and `aria-hidden="true"`) to all non-active panels so `Tab` / `Shift+Tab` never enters offscreen translated DOM (`x < 0` or `x >= viewportWidth`).
   - If the currently focused element sits inside a panel that becomes inactive, transfer focus safely to the active chapter tab or active panel container.
   - When stacked vertically (mobile, short viewports, or reduced motion), remove `inert` from every panel so all content is normally navigable.
3. **Custom Cursor Pointer Gate (Audit #07)**:
   - Never apply `cursor: none` outside `@media (min-width: 768px) and (hover: hover) and (pointer: fine)`.
   - Immediately restore the native cursor on viewport resize below `768px`, touch input, high zoom, and inside `input`, `textarea`, `select`, and `[contenteditable]`.
4. **Command Palette Dialog & Accessible Names (Audit #10)**:
   - Implement `role="dialog"`, `aria-modal="true"`, strict `Tab`/`Shift+Tab` focus trap, `Escape` close restoring focus to the exact triggering button, `scrollIntoView({ block: "nearest" })` on keyboard selection, and a polite `aria-live="polite"` region announcing the active command item.
   - Desktop Search trigger `aria-label` or visible text MUST satisfy `label-content-name-mismatch` (include `"Search"` in accessible name when `"Search"` text is visible).
5. **Forms, Status & Media**:
   - Pair every form field with a programmatic `<label>`, `aria-invalid`, and `aria-describedby` error text; announce validation/submission state in `role="status"` / `aria-live="polite"`.
   - Split kinetic headline letters must place `aria-hidden="true"` on visual spans and `aria-label` (or `.sr-only` text) on the semantic heading so screen readers never read letter-by-letter.
   - Every video preview needs captions (`<track kind="captions">`) or decorative/muted non-essential framing with an explicit accessible Play/Pause control.
