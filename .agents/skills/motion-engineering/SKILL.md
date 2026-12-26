---
name: motion-engineering
description: GSAP 3.15 ScrollTrigger and Motion 15 choreography, zero scroll-hijacking, deterministic chapter state, SSR-visible text, and GPU-only compositing for SACHIN.OS.
---

# SACHIN.OS Motion Engineering Skill

## Core Philosophy
Motion in `SACHIN.OS` serves spatial comprehension and editorial rhythm—never delaying first-paint readability, never hijacking native scroll, and never trapping keyboard or touch users.

## Non-Negotiable Motion Invariants
1. **SSR-Visible Above-the-Fold Text (Audit #08)**:
   - Initial SSR HTML and first CSS frame MUST render H1, hero subtitle, CTAs, and header links at `opacity: 1` and `clip-path: none`.
   - NEVER use `animation-fill-mode: backwards` with `opacity: 0` or `clip-path: inset(0 0 100% 0)` during `animation-delay`.
   - Entrance animations run progressively post-mount via subtle non-hiding GPU transforms (`translate3d` settle or `opacity` dipping no lower than `0.94` if animated).
2. **No Global Smooth Scroll Traps (Audit #01)**:
   - Keep `html { scroll-behavior: auto; }` (do not rely on global CSS smooth scrolling that hijacks Next.js App Router route transitions and Back/Forward history).
   - Every route change (`<Link>`, `router.push`, browser Back/Forward) MUST open at `window.scrollY === 0` on frame 1.
3. **Safe Desktop Pinning Gate (Audit #04)**:
   - Pinned horizontal or stepped showcase sections may activate **ONLY** when ALL three hold:
     1. `window.matchMedia("(min-width: 1024px)").matches`
     2. `!prefersReducedMotion`
     3. `availableStageHeight >= tallestPanelHeight` (measured below sticky header + chapter bar)
   - On `1280x600`, `1024x650`, `200%` zoom, mobile (`390x844`), or `prefers-reduced-motion: reduce`, render a clean vertical stacked layout with `ScrollTrigger` killed and inline transforms cleared.
4. **Single-Source Chapter Controller (Audit #02)**:
   - Separate `requestedChapterIndex` (updated immediately on click / `ArrowLeft` / `ArrowRight`) from `renderedProgress`.
   - Cancel any in-flight scroll tween before starting a new target tween ("last requested wins"); ignore intermediate scroll-spy events while programmatic navigation is settling so chapter indicators never flicker (`01→05→01→02...`).
5. **Bidirectional Scroll-Spy (Audit #05)**:
   - Every top-level homepage section uses a stable semantic `id` (`#hero`, `#flagship`, `#systems-preview`, `#archive`, `#credentials-proof`, `#writing`, `#contact-cta`).
   - Scroll-spy computes active section geometrically in both scroll directions and resets cleanly on breakpoint transitions.
6. **GPU-Only Compositing & Cleanup**:
   - Animate only `transform`, `opacity`, and `clip-path` (progressive reveal only on below-the-fold elements, with `opacity: 1` fallback if GSAP fails).
   - Wrap all GSAP setups in `gsap.context(() => { ... }, containerRef)` and revert on unmount / breakpoint change.
