# SACHIN.OS — Performance Report

**Measurement Runtime**: Headless Lighthouse (`mobile` + `desktop`) against local production server (`next start -p 3109`), Google Chrome `159.0.8154.113`
**Raw Artifacts**: `lh-final/summary.json` and per-route JSON reports in session scratch (`lh-final/{home,projects,systems,resume,contact}-{mobile,desktop}.json`)

---

## 1. Measured Lighthouse Matrix (Post-Optimization Final Run)

| Route | Mode | Performance | Accessibility | Best Practices | SEO | CLS | LCP | TBT |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | Mobile | **96** | 100 | 100 | 100 | `0` | `1186 ms` | `218 ms` |
| `/` | Desktop | **100** | 100 | 100 | 100 | `0` | `403 ms` | `0 ms` |
| `/projects` | Mobile | **100** | 100 | 100 | 100 | `0` | `1079 ms` | `45 ms` |
| `/projects` | Desktop | **100** | 100 | 100 | 100 | `0` | `475 ms` | `0 ms` |
| `/systems` | Mobile | **98** | 100 | 100 | 100 | `0` | `1097 ms` | `164 ms` |
| `/systems` | Desktop | **100** | 100 | 100 | 100 | `0` | `300 ms` | `0 ms` |
| `/resume` | Mobile | **99** | 100 | 100 | 100 | `0` | `915 ms` | `102 ms` |
| `/resume` | Desktop | **100** | 100 | 100 | 100 | `0` | `255 ms` | `0 ms` |
| `/contact` | Mobile | **99** | 100 | 100 | 100 | `0` | `914 ms` | `116 ms` |
| `/contact` | Desktop | **100** | 100 | 100 | 100 | `0` | `255 ms` | `0 ms` |

---

## 2. Core Engineering Performance Improvements & Before/After Delta

1. **`/projects` Mobile Main-Thread & LCP Optimization**:
   - **Root Cause Observed**: Eager full-bundle `motion` import + synchronous `layout` / `layoutId` DOM projection on filterable archive/card titles caused high main-thread blocking on mobile hydration (`Perf: 87`, `TBT: 500 ms` prior to fix).
   - **Fix Applied (`src/components/projects/ProjectShowcase.tsx`)**: Switched to lightweight `m` under `<LazyMotion>` + GPU-composited CSS transitions and added `priority={isWide}` to the wide flagship LCP cover image.
   - **Measured Result**: Mobile Performance jumped from `87` (`TBT: 500 ms`) to **`100`** (`TBT: 45 ms`, `LCP: 1079 ms`, `CLS: 0`).
2. **`/contact` CLS & Best Practices Elimination**:
   - **Root Cause Observed**: Client-side state initialization mismatch around mail relay readiness created minor layout shift (`0.0172`), while Zod v4 default JIT schema compilation triggered a CSP `kEvalViolation` (`BP: 96`).
   - **Fix Applied**: Server-computed `initialRelayConfigured` prop + `z.config({ jitless: true })` + explicit `autoComplete` attributes.
   - **Measured Result**: `/contact` reached **`CLS: 0`** and **`Best Practices: 100`** on both mobile and desktop.
3. **Homepage & `/systems` Lazy Hydration Discipline**:
   - Below-the-fold home sections (`HomeLazyIslands`), heavy `/systems` interactive labs (`ViewportLabSlot` + `next/dynamic`), and `gsap`/`ScrollTrigger` initialize dynamically outside the critical hero paint path, keeping desktop `TBT` at `0 ms` across every route and mobile `LCP` consistently under `1.2s` (well below the `2.5s` Core Web Vitals budget).
   - Flagship `<video>` previews keep `preload="none"` and static poster imagery until explicitly activated by user interaction.

---

## 3. Target Threshold Compliance

- **LCP <= `2500 ms`**: Passed (`255 ms - 475 ms` desktop; `914 ms - 1186 ms` mobile).
- **CLS <= `0.1`**: Passed (`0` on all 10 measured Lighthouse runs).
- **TBT / Main-Thread Interactivity**: Passed desktop `0 ms` on all 5 routes; mobile `45 ms - 164 ms` on `/projects`, `/systems`, `/resume`, `/contact`, and `218 ms` on `/` (`Perf: 96` mobile, `100` desktop).
