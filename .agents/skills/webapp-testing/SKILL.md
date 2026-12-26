---
name: webapp-testing
description: Real-browser Playwright verification matrix for SACHIN.OS covering viewports, scroll routing, keyboard flows, reduced motion, delayed JS, and all 15 audit invariants.
---

# SACHIN.OS Webapp Testing Skill

## Runtime Setup (Windows)
- Launch Chrome headless via Playwright using:
  - `NODE_PATH="C:\Users\Sachin Kanna M\AppData\Local\npm-cache\_npx\9833c18b2d85bc59\node_modules"` (or project/evidence Playwright install)
  - `executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"`
- Always run against a live production build (`npm run build && npm run start -- -p 3000`) at `http://127.0.0.1:3000`, never only `next dev`.
- Keep `E:\certificates\resume\Sachin-OS-checks\evidence\recheck.cjs` and `routes.json` strictly **read-only**.

## Mandatory Viewport & Environment Matrix
1. **Desktop Wide**: `1440x900`
2. **Laptop Standard**: `1366x768`
3. **Short Laptop**: `1280x600` (check pinned stage clipping & action reachability)
4. **Compact Desktop / Tablet Landscape**: `1024x650`
5. **Narrow Tablet / Below-768 Cursor Boundary**: `680x710` (must keep native cursor visible)
6. **Mobile Portrait**: `390x844` (`hasTouch: true`, `isMobile: true`)
7. **Mobile Landscape**: `667x375` (drawer height `<= 100dvh - headerHeight`, scrollable to final links)
8. **200% Zoom**: `1440x900` scaled / `720x450` effective CSS viewport (`0px` horizontal overflow)
9. **Reduced Motion**: `reducedMotion: "reduce"` across `/`, `/projects`, `/systems`, `/resume` (zero React hydration error `#418`)
10. **Delayed / Blocked JS**: Intercept/delay client script chunks by `1200ms+` or block JS and assert H1, hero role/education copy, CTAs, and nav links render at `opacity: 1` and `clip-path: none`.

## Required Behavioral Checks (15-Defect Gate)
- **Route Scroll Reset (#01)**: Scroll `/` to ~70%, navigate to `/projects`, check `scrollY === 0` on frame 1, click Back/Forward, check `scrollY === 0`.
- **Chapter Controller (#02)**: Rapid-fire 3x `ArrowRight` (~130ms apart), rapid chapter clicks, and direction reversals on Flagship Showcases; `aria-selected` and displayed spread settle monotonically on the final target with zero flicker.
- **Inert Offscreen Panels (#03)**: `Tab` and `Shift+Tab` across Flagship Showcases must never land focus inside hidden/offscreen translated panels (`rect.right <= 0` or `rect.left >= innerWidth`).
- **Scroll-Spy Sync (#05)**: Scroll down and back up on `/` (desktop & mobile) and confirm header section badge and active chapter never keep stale labels.
- **Command Palette (#10)**: Arrow-key past fold (`scrollIntoView({ block: "nearest" })`), `Shift+Tab` wraps inside dialog, `Escape` restores opener focus, desktop Search button accessible name contains `"Search"`.
- **Contact Draft Reset (#11)**: Prepare `mailto:` draft, edit any input or preset, verify `preparedMailto` and stale status clear immediately.
- **Mobile Video Preview (#12)**: On `390x844`, tapping the media preview surface toggles playback without navigating away; separate `"Case Study"` link navigates.
- **Duplicate IDs (#14)**: Mount all 5 `/systems` labs and assert `document.querySelectorAll('[id]').length === new Set([...document.querySelectorAll('[id]')].map(n => n.id)).size`.
- **Console & Hydration Purity**: Fail on any `pageerror`, `console.error`, HTTP `>= 400` asset/route response, or React hydration warning (`#418`, `#423`, `#425`).
