# Spec: Portfolio v2.1 — Motion System, Cursor Inertia Aura & Brand Polish

> **Status:** Active Implementation (Follow-up to [SPEC_V2.md](./SPEC_V2.md))
> **Scope:** Frontend UI/UX, GPU-composited motion, Nuxt-style cursor shadow motion, navbar wordmark cleanup, and atmospheric background route/tab transitions.

---

## 1. Objective

Elevate the v2 portfolio from clean-but-static to a **fluid, alive, signature frontend experience** while preserving v2's SSR, accessibility, and Core Web Vitals gains:

1. **Cursor Shadow Motion Effect (Trailing Background Aura):** Replace the faint, snapping cursor radial gradient with a clearly visible, smooth **inertia/lerp-trailing dual-layer cursor aura** (`transform: translate3d`) that follows the cursor naturally across the viewport in both dark and light modes.
2. **Signature Background Transition ("Kedip" / Glow Pulse):** Restore the atmospheric pre-refactor transition vibe — a smooth **blur-fade route transition** paired with a **~1.2s ambient background pulse/shimmer** on route changes, plus smooth cross-fade transitions when switching inner tabs/views (`/work` Grid ↔ Timeline, `/timeline` Work ↔ Education, `/stack` List ↔ Grid).
3. **Navbar Wordmark Simplification:** Remove the square `R` logo icon in `<Navbar>` and display solely the stylized **`realdms`** gradient wordmark (as a `<span>` inside `<NuxtLink>`, preserving the single-`<h1>` rule).
4. **Cohesive Motion Language:** Add gentle ambient mesh drift, staggered entrance reveals (`fade-up`), and crisp hover/active micro-interactions across pages — zero new dependencies and 100% `prefers-reduced-motion` compliant.

---

## 2. Commands

```powershell
# Dev server (already used for live preview)
yarn dev

# Production static build & prerender (stop nuxt dev first to avoid .nuxt race)
yarn generate

# Production SSR build
yarn build
```

---

## 3. Architecture & File Changes

| File | Responsibility |
|---|---|
| `composables/useCursorSpotlight.ts` | Self-pausing `rAF` physics loop with lerp trailing (`trailX`, `trailY`), instant pointer (`x`, `y`), pressed state, and `(hover: hover) and (pointer: fine)` + `prefers-reduced-motion` gating |
| `components/ui/CursorGlow.vue` | Dual-layer GPU-composited cursor background (`translate3d`): outer soft trailing shadow aura + inner focused glow + subtle click pulse |
| `components/ui/BgTransitionPulse.vue` | Listens to Nuxt `page:start` / `page:finish` hooks to trigger a non-blocking **1.2s ambient background blink/pulse** during route navigation |
| `layouts/default.vue` | Mounts ambient drifting mesh layer, `<UiBgTransitionPulse />`, and `<UiCursorGlow />` beneath `<Navbar>`, `<main>`, `<Footerr>` |
| `components/navbar/index.vue` | Removes `R` icon badge; displays clean gradient `realdms` wordmark with subtle hover glow |
| `assets/css/tailwind.css` | Restores refined `page` blur-fade transition (`opacity` + soft `blur(6px)`), adds `view-switch` tab transition, `ambient-drift` keyframes, `bg-pulse` (~1.2s) keyframes, staggered `reveal-up` animation, and calibrated light/dark spotlight tokens |
| `pages/work/index.vue`, `pages/timeline/index.vue`, `components/tech/index.vue` | Wrap view/tab switches in `<Transition name="view-switch" mode="out-in">` + subtle background pulse feedback |

---

## 4. Motion Tokens & Code Style

```css
/* Timing & Easing */
--ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1);
--dur-fast: 160ms;       /* button/chip/hover */
--dur-tab: 260ms;        /* inner view/tab switch */
--dur-page: 380ms;       /* route blur-fade out-in (keeps navigation snappy) */
--dur-bg-pulse: 1200ms;  /* non-blocking ambient bg glow pulse on route/tab change */
--dur-drift: 18s;        /* subtle ambient background mesh breathing */
```

- **GPU-only cursor motion:** Move fixed radial-gradient orbs with `transform: translate3d(x, y, 0)` instead of recalculating `background: radial-gradient(... at x y)` strings every frame.
- **Self-pausing `rAF`:** Stop the animation loop automatically once the trailing orb settles within `< 0.5px` of the pointer (0% idle CPU).
- **Non-blocking atmospheric blink:** Let the route transition feel crisp (~380ms) while the ambient background pulse visually sweeps/blinks for ~1.2s without freezing clicks or hiding content for 2 seconds.

---

## 5. Testing Strategy & Success Criteria

- **Visual Motion Check (Live Dev / Preview):**
  - Moving the mouse slowly and quickly produces a clearly visible, smooth trailing shadow/glow behind the cursor in both **Dark** and **Light** modes.
  - Clicking adds a subtle aura expansion response.
  - Navbar shows only the gradient **`realdms`** wordmark (no `R` square icon).
  - Navigating between routes (`/` → `/work` → `/timeline` → `/stack` → `/about`) triggers the soft **blur-fade + ~1.2s ambient background pulse**.
  - Switching tabs inside `/work`, `/timeline`, and `/stack` triggers smooth `view-switch` transitions and subtle pulse feedback.
- **Accessibility & Performance Guardrails:**
  - `prefers-reduced-motion: reduce` disables cursor trail, drift, pulse, and blur transitions.
  - Touch/coarse-pointer devices disable cursor listeners completely.
  - Still strictly **1 `<h1>`** per route; zero new npm dependencies; zero horizontal overflow on `320px`.

---

## 6. Boundaries

- **Always:** Keep `prefers-reduced-motion` and `(hover: hover) and (pointer: fine)` guards active; keep GPU-composited properties for continuous loops; preserve single-`<h1>` semantics.
- **Ask First:** Adding motion libraries (`framer-motion`, `gsap`, `lenis`), changing route paths, or uninstalling legacy packages (`vue-final-modal`, `vue3-carousel-nuxt`, `prismjs`).
- **Never:** Block route interactivity with artificial `setTimeout` delays > 500ms; re-introduce the 840 KB SVG background files; run `yarn generate` concurrently while `nuxt dev --watch` is mutating `.nuxt/`.

---

## 7. Next Frontend Upgrade Roadmap (Post-v2.1 Recommendations)

1. **Dedicated Case Study Routes (`/work/[slug]`)**: Full SEO-indexed project pages with unique OG images & next/prev project navigation (while keeping quick-preview modal optional).
2. **`⌘K` / `Ctrl+K` Command Palette**: Instant keyboard jump menu to routes, projects, blog articles, and Dark/Light theme toggle.
3. **Scroll-Linked Reveal Composable (`useScrollReveal`)**: IntersectionObserver-powered staggered entrance for long lists (`/stack`, `/timeline`, `/work`) without external libs.
4. **Live Web Vitals + Real Domain (`@nuxt/fonts` + `NUXT_PUBLIC_SITE_URL`)**: Pair clean self-hosted `Plus Jakarta Sans` + `Inter` + `JetBrains Mono` with Lighthouse CI budgets.
5. **Cleanup Unused Legacy Packages**: Remove `vue-final-modal`, `vue3-carousel-nuxt`, and `prismjs` once you approve `package.json` cleanup.
