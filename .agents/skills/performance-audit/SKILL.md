---
name: performance-audit
description: Lighthouse >= 95, CLS = 0, RSC-first bundle discipline, lazy GSAP/Three.js loading, font subsetting, and media gating rules for SACHIN.OS.
---

# SACHIN.OS Performance Audit Skill

## Quantitative Targets
- **Lighthouse (Mobile default & `--preset=desktop`)** across `/`, `/projects`, `/systems`, `/resume`, `/contact`:
  - `Performance >= 95`
  - `Accessibility = 100`
  - `SEO = 100`
  - `CLS = 0` (`<= 0.01` absolute ceiling)
  - `LCP <= 2.5s` (target `<= 1.8s`), `TBT <= 150ms`

## Architectural & Bundle Rules
1. **RSC-First Route Boundaries**:
   - Keep `src/app/**/page.tsx`, data imports, and static copy rendering in Server Components.
   - Push `"use client"` down to small interactive leaves (chapter controller, command palette, playgrounds, contact form, canvas/film triggers).
2. **Code-Splitting Heavy Libraries**:
   - Dynamically import `gsap` / `ScrollTrigger` only inside `useEffect` on desktop/interactive sections that actually require scroll orchestration; never block initial hero paint on GSAP execution.
   - Any Three.js / WebGL scene (only used where it clearly outperforms Canvas 2D/CSS 3D) MUST load via `next/dynamic(..., { ssr: false })`, pause via `IntersectionObserver` + `document.visibilityState`, and dispose `renderer`, `geometry`, `material`, and event listeners on unmount.
3. **Zero-CLS Hero & Typography**:
   - Self-host `.woff2` subsets via `next/font/local` with `display: "swap"` and fallback metrics matching to prevent font-swap layout shifts.
   - Do NOT use JS-dependent `opacity: 0` or `clip-path` hiding on above-the-fold hero headings/CTAs (ensures fast LCP and Audit #08 compliance).
4. **Media & Video Discipline**:
   - Every `<video>` preview MUST use `preload="none"` + lightweight static `poster` (`next/image` or sized WebP/PNG) and stream/play only on explicit hover/focus/tap activation.
   - Use `next/image` with explicit `width`/`height` (or `fill` inside fixed aspect-ratio box) and `priority` ONLY on the single LCP hero visual if present.
5. **Canvas & Animation Loops**:
   - Cap `devicePixelRatio` (`Math.min(window.devicePixelRatio || 1, 2)`) on Canvas 2D / WebGL scenes; halt `requestAnimationFrame` when offscreen, hidden (`document.hidden`), or when `prefers-reduced-motion: reduce` is active.
6. **Verify via Real Lighthouse Runs**:
   - Run `npx --yes lighthouse http://127.0.0.1:3000<route> --output=json --chrome-flags="--headless=new"` (mobile + `--preset=desktop`) against production `next start` and inspect `audits` diagnostics before sign-off.
