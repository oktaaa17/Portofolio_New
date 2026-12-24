# Spec: Portfolio v2 — UI/UX Redesign, `/work` Overhaul & Browser Score Optimization

> **Status:** Implemented (Pending User Approval for Optional Dep Cleanup & Site URL)
> **Base Commit:** `a396393` (Post Nuxt 3 LTS Upgrade / Phase 4 baseline)
> **Target Stack:** Nuxt 3.21 LTS · Vue 3 · TypeScript · Tailwind CSS 3.4 LTS · `@nuxt/content` v2 · `@nuxt/image` · `@nuxt/icon` · `@nuxtjs/seo`

---

## 1. Assumptions Surfaced Upfront

Before finalizing architecture or writing implementation code, this specification operates under the following assumptions — **please correct any that do not match your intent:**

1. **Framework & Ecosystem Stability:** We stay on **Nuxt 3.21 LTS**, **Tailwind CSS 3.4**, and **`@nuxt/content` v2** (no breaking Nuxt 4 / Tailwind v4 / Content v3 migration during v2 UI/UX work).
2. **Primary Language & Copy:** Site copy remains primarily **Indonesian** (with standard English tech/UI labels like `Work`, `Stack`, `Live Preview`, `Source Code`), while fixing typos and replacing leftover dummy English text (`longDescription`, `Sample Author`, `Gonzalo Hirsch`).
3. **Production Deployment & Site URL:** The portfolio supports both SSR (`yarn build`) and static generation (`yarn generate`). A canonical production URL will be configured via `NUXT_PUBLIC_SITE_URL` (replacing `https://example.com` and enabling `@nuxtjs/seo` sitemaps/canonicals).
4. **Browser Support:** Modern evergreen browsers (Chrome, Edge, Firefox, Safari — last 2 versions) supporting CSS Custom Properties, `:has()`, `aspect-ratio`, and `prefers-reduced-motion`. Touch devices gracefully degrade cursor-tracking effects with zero wasted event listeners.
5. **Project Case Study UX (`/work`):** Projects open an enhanced, accessible detail modal/drawer synced with URL query (`?project=<slug>`) — *or optionally dedicated `/work/[slug]` pages if preferred (see Open Questions)*.
6. **Zero New Heavy Dependencies:** Cursor spotlight/shadow effects, segmented controls, search/filter UI, and responsive background visuals will be implemented with **native Vue 3 + Tailwind CSS + CSS variables** (no Framer Motion / Three.js / GSAP bloat) to preserve a 95–100 Lighthouse Performance score.

---

## 2. Objective

Transform the existing `realdms` Nuxt 3 portfolio into a **production-grade v2 showcase** that:

1. **Overhauls `pages/work/index.vue`** from a broken, narrow, client-only project list into an interactive, SSR-rendered, searchable, filterable portfolio showcase with rich Grid & Timeline views, curated tech tags, live/repo actions, and an accessible case-study modal with working media previews.
2. **Introduces a Nuxt.com-inspired Cursor Spotlight & Surface Glow UI system** — GPU-composited ambient cursor shadow/glow and interactive card border/surface spotlights that elevate polish in both dark and light modes while respecting touch devices and `prefers-reduced-motion`.
3. **Maximizes Browser / Lighthouse Scores** (Performance, Accessibility, Best Practices, SEO) by eliminating measured bottlenecks: 840 KB background SVGs, 76 KB inline `<style>` dumps per HTML page, empty SSR render on `/work`, `<ClientOnly>` blog body, unscoped carousel CSS, duplicate Nuxt modules, missing image dimensions, and broken heading/ARIA hierarchy.
4. **Establishes a Consistent, Non-Generic Design System** across all pages (`/`, `/work`, `/timeline`, `/stack`, `/about`, `/story`, `/blog`) through a unified `layouts/default.vue`, semantic color tokens, real web typography, and mobile-first responsiveness (`320px` to `1440px+`).

---

## 3. Codebase Audit & Verified Baseline Measurements

All findings below were directly observed in source files and the current `.output/public` build artifacts.

### 3.1 Measured Performance Baseline (Current Build)

| Metric / Asset | Current Measured Value | Root Cause Observed |
|---|---|---|
| `public/img/Dark-bg.svg` | **840.67 KB** | Embeds 512×512 base64 PNG noise + 5 `<feGaussianBlur stdDeviation="70..100">` filters |
| `public/img/Darkmb.svg` | **840.74 KB** | Same embedded PNG + heavy SVG blur filters, loaded via `.pages` CSS on every page |
| `public/img/Lightmb.svg` | **840.74 KB** | Same embedded PNG + heavy SVG blur filters in light mode |
| `public/img/profil.png` | **820.25 KB** | Uncompressed PNG rendered as `w-24` avatar with `quality="100"` in blog post |
| `public/img/Hexagon.svg` | **252.04 KB** | Unused oversized SVG in `public/img/` |
| Inline `<style>` in `/work/index.html` | **76.03 KB** (76,030 chars) | Global CSS (`vue-final-modal`, `vue3-carousel`, `prism-atom-dark.css`, dead FormKit CSS, Tailwind) inlined into every HTML file |
| Prerendered HTML size per route | **87.3 KB – 157.8 KB** | `/work`: 95.76 KB, `/`: 96.53 KB, `/stack`: 157.81 KB, `/blog/...`: 131.49 KB |
| Client JS bundle (`.output/public/_nuxt`) | **594.28 KB** total (84 chunks); largest chunk `B--RcNvZ.js` = **274.72 KB** | Eager `vue-final-modal` plugin, `prismjs` client highlight, `vue3-carousel`, duplicated `@vueuse/nuxt` |
| `/work` SSR project items | **0 items** (`Oktamindjourney` absent in HTML) | `projectsResult` starts `[]`; `fetchSortedWorks` runs only in `onMounted` → severe CLS & empty SEO |
| `<h1>` count per page | **8** on `/`, **3** on `/work` | Navbar logo, footer brand, section titles, and every project/stack/blog card use `<h1>` |

### 3.2 Critical Defects by Area

#### A. `pages/work/index.vue` & Work Components
| File | Observed Defect | Impact |
|---|---|---|
| `pages/work/index.vue` & `composables/timelineStore.ts` | `projectsResult` defaults to `[]`; sorted list is populated only inside `onMounted()` (or when `?sort=` exists). | **Zero SSR content**, severe **CLS** jump on hydration, broken search indexing. |
| `pages/work/index.vue` | `watch(() => route.query.slug, ...)` has no `immediate: true` and never initializes `currentModalProject`. | Refreshing or sharing `/work?slug=Oktamindjourney` fails to open the modal. |
| `pages/work/index.vue` | `watchEffect` strips `?sort` whenever grid view is enabled; grid view renders raw unsorted `projects`. | Sort filter disappears and breaks when switching to Grid view. |
| `components/project/index.vue` | Grid cards have `cursor-pointer` but **no click handler, no link, no description, no tech tags, no live/GitHub links**, plus unused dummy arrays `workOne`/`workTwo`. | Grid view on `/work` and featured cards on `/` are dead UI. |
| `components/button/grid-flex.vue` | Both List and Grid buttons emit the same toggle action without passing target mode; no active state, no `aria-label`, no `aria-pressed`, `size="3rem"` with `hover:-rotate-45`. | Clicking the already-active icon flips to the opposite view; fails WCAG keyboard/SR checks. |
| `components/input/dropdown.vue` | Displays raw slugs (`most-recent`, `most-complex`), lacks active indicator, click-outside close, Escape key close, and reactive `aria-expanded`. | Poor UX & keyboard accessibility. |
| `components/stepper/index.vue` | `<ol>` has `sm:max-w-xs` (320px) never overridden on `md:`/`lg:`; `Latest` badge tied to `index === 0` (wrong when sorted by complexity); `<ClientOnly>` around dates causes shift; `tech.length` shown instead of `tech.length - 6` (`"77 more.."`); omits `links`, `level`, `picture`, dates from `@view` emit. | Desktop timeline squished to 320px; inaccurate badges & counts; missing direct project links. |
| `composables/timelineStore.ts` | `longDescription` contains placeholder English copy (`"overhaul of an outdated e-commerce website"`, `"mobile healthcare application"`); `Oktamindjourney.tech` dumps 77 raw `package.json` deps; description has raw `**Best AI Model**` markdown asterisks; `fetchContent()` calls `useAsyncData()` inside a `watch` handler; duplicate `id: 2` in `MSTSKP` images. | Unprofessional data presentation, hydration warnings, Vue duplicate-key issues. |
| `components/modal/index.vue` | `hideOverlay: true` removes backdrop; references missing `solar:video-library-outline` & `solar:gallery-outline` icons (removed in Phase 4); close button lacks `aria-label`; no loading/error states; `console.log(newData)` left in production. | Broken modal contrast, missing/remote icon timeout, poor UX. |
| `components/slide/carousel.vue` | **Unscoped `<style>`** sets `:root { background-color: #242424; }` and global `img { width: 100%; border-radius: 8px; }` + mobile media query globally; uses raw `<img>` without dimensions or Cloudinary transforms. | Pollutes global light-mode background & image styles across the entire app. |
| `components/video/cloudinary.vue` | Uses `process.env.CLOUDINARY_CLOUD_NAME` client-side (undefined in browser); forces `c_scale,h_2160` (4K!) into a `600×400` player; hardcodes Data Entry chapters (`3000: "Auth"`); prop typo `pictureInPictureToogle`. | Broken/unusable video playback & massive bandwidth waste. |

#### B. Site-Wide Performance, Architecture, Accessibility & SEO
| File | Observed Defect | Impact |
|---|---|---|
| `nuxt.config.ts` | `'@vueuse/nuxt'` listed twice; `experimental.payloadExtraction: false`; `site.url` commented out; `prism-atom-dark.css` & `vue-final-modal/style.css` loaded globally on all routes. | Bloated HTML/JS, missing sitemap URL, redundant module init. |
| `assets/css/tailwind.css` | ~80 lines of dead FormKit CSS (`@formkit` not installed); `Inter` / `Tilt Prism` fonts referenced but commented out; `.scrolling` (`h-screen overflow-y-scroll`) traps page scroll on desktop; `.rotate-*` page transition animates `filter: blur()`. | Wasted CSS, fallback system fonts, broken `window.scrollTo` & sticky behavior, animation repaints. |
| `plugins/router.scrollBehaviour.js` | Typo `behaviour: "smooth"` (should be `behavior`), ineffective while `.lg:scrolling` traps scroll. | Scroll restoration and hash navigation broken on desktop. |
| `components/content/ProseCode.vue` | Imports `prismjs` + `prism.min.css` and runs `Prism.highlightAll()` client-side while `@nuxt/content` already runs Shiki highlighting. | Double highlighting + avoidable client JS/CSS weight. |
| `pages/blog/[...slug].vue` | Wraps entire article in `<ClientOnly>`; hardcodes `baseUrl = 'https://example.com'` and `publisher: authorData['Gonzalo Hirsch']`; duplicates broken mobile header instead of shared `<Navbar>`; omits footer. | Zero SSR content for SEO/LCP; invalid JSON-LD structured data. |
| `components/navbar/index.vue` | GitHub link labeled `"Kunjungi Instagram saya"`; LinkedIn typo `"Kunjungi ;inkedin saya"`; hardcoded `aria-expanded="false"`; hardcoded `aria-current="page"` on every link; `to="./"` broken on nested routes. | Severe accessibility & navigation defects. |
| `components/footerr/index.vue` | Uses `<div>` instead of `<footer>`; relative `./about` links break on `/blog/*`; hardcoded `px-[128px] mx-[128px]` overflows mobile; static quote wrapped in `<button>`. | Broken links on nested routes, mobile overflow, poor semantics. |
| `components/tech/index.vue`, `accordion/index.vue`, `artikel/index.vue`, `storytxt/index.vue`, `blog/list.vue` | Fixed `w-[500px]` containers overflow 320px–425px screens; low-contrast opacity colors (`opacity-60`, `/70`); fake `<button>` badges; empty `<NuxtLink :to="undefined">` in accordion. | Mobile horizontal overflow, WCAG AA contrast failures. |
| `layouts/default.vue` & all `pages/**` | Every page repeats `<div class="pages lg:scrolling"><navbar /><main>...</main></div>`; unused components (`components/forms/index.vue`, `components/slide/index.vue`, `components/progres/index.vue`, `components/main/index.vue`); stale root `.log` files. | High maintenance overhead and inconsistent page chrome. |

---

## 4. Reframed Measurable Success Criteria

Vague goals ("improve UI/UX", "improve browser score", "add Nuxt-like cursor shadow") are reframed into testable gates:

### 4.1 Browser Score & Core Web Vitals Budgets (Lighthouse Mobile & Desktop)
| Category / Metric | Target (Mobile Throttled 4G) | Target (Desktop) |
|---|---|---|
| **Lighthouse Performance** | **≥ 92** | **≥ 98** |
| **Lighthouse Accessibility** | **≥ 96** (WCAG 2.1 AA) | **≥ 96** |
| **Lighthouse Best Practices** | **100** | **100** |
| **Lighthouse SEO** | **100** | **100** |
| **LCP** (Largest Contentful Paint) | **≤ 2.2s** | **≤ 1.2s** |
| **INP** (Interaction to Next Paint) | **≤ 100ms** | **≤ 50ms** |
| **CLS** (Cumulative Layout Shift) | **≤ 0.05** | **≤ 0.02** |
| **Background visual CSS weight** | **≤ 5 KB** (down from 840 KB SVG) | **≤ 5 KB** |
| **HTML document size (`/`, `/work`)** | **≤ 35 KB** uncompressed (down from ~96 KB) | **≤ 35 KB** |
| **Initial JS payload (entry)** | **≤ 150 KB gzipped** | **≤ 150 KB gzipped** |

### 4.2 `/work` Page Functional & UX Acceptance Criteria
- **SSR & Zero CLS:** `curl` / `.output/public/work/index.html` contains all rendered project cards/timeline items, titles, summaries, and links on first byte.
- **Unified Data Source:** Project metadata lives cleanly in a single typed source (e.g., `content/work/*.md` frontmatter or `data/projects.ts` mapped 1:1 to `content/work/*.md`) with curated core stack tags (`<= 6` highlighted) and expandable full stack, zero raw markdown asterisks, and zero dummy English placeholder copy.
- **Interactive Toolbar with URL Sync:**
  - Instant search input (title, summary, tech stack)
  - Complexity filter chips (`All`, `High`, `Medium`, `Basic`) + optional Tech filter
  - Accessible Sort dropdown (`Most Recent`, `Most Complex`, `Oldest`) showing active option, supporting keyboard navigation, click-outside, and `Escape`
  - Segmented View Toggle (`Grid` | `Timeline`) with explicit `aria-pressed` and preserved sort/filter query state (`?view=grid&sort=most-recent&level=all`)
  - Result count indicator + meaningful Empty State with "Reset filters" button when 0 projects match
- **Grid View (Default):** Responsive `grid-cols-1 md:grid-cols-2` (or Bento with featured flagship card spanning 2 cols) using `<UiSpotlightCard>`, 16:10 Cloudinary `<NuxtImg>` with explicit `width`/`height`/`sizes`, complexity badge, timeframe, summary, curated tech badges, Live Preview & GitHub buttons, and click-to-open Case Study Modal.
- **Timeline View:** Full readable width (`max-w-3xl`), accurate `Latest` badge tied strictly to the most recent `dateEnd` (not `index === 0`), SSR-safe formatted dates (no `<ClientOnly>`), inline thumbnail + direct links + "Read Case Study" trigger.
- **Case Study Modal / Drawer:** Blurred backdrop overlay, `role="dialog"`, `aria-modal="true"`, focus management, `Escape` & backdrop close, deep-link hydration on direct load of `/work?project=<slug>`, loading skeleton & error state, scoped responsive image gallery (`<NuxtImg>`), lazy-loaded Cloudinary video player using `useRuntimeConfig()` and `h_720,q_auto,f_auto`, and valid installed `@nuxt/icon` icons (`mdi:*` / `material-symbols:*`).

### 4.3 Cursor Spotlight & Shadow Movement Acceptance Criteria (Nuxt.com Style)
- **Ambient Page Glow (`UiCursorGlow`):** Fixed, `pointer-events-none`, low-opacity radial gradient tracking pointer position smoothly across the page background using CSS variables (`--cursor-x`, `--cursor-y`) updated inside `requestAnimationFrame`.
- **Card Spotlight & Border Illumination (`UiSpotlightCard`):** Hovering interactive cards (Work cards, Home featured cards, Tech Stack cards, Timeline entries, Blog cards, Contact CTA) illuminates a crisp `1px` cursor-following border highlight and soft inner radial surface glow (emerald/indigo-violet in dark mode matching portfolio identity, subtle tinted shadow-glow in light mode).
- **Performance & Accessibility Guardrails:**
  - Zero forced synchronous layouts (`getBoundingClientRect` cached or throttled per `pointerenter`/scroll/resize + `rAF`).
  - Automatically disabled on touch / coarse-pointer devices (`@media (hover: hover) and (pointer: fine)`).
  - Automatically disabled when `prefers-reduced-motion: reduce` is enabled.
  - Causes **0 ms** regression in Lighthouse TBT/INP.

### 4.4 Site-Wide UI/UX, Accessibility & SEO Acceptance Criteria
- Exactly **one `<h1>`** per route; strictly sequential heading levels (`h1 → h2 → h3`).
- Shared `<NuxtLayout>` (`layouts/default.vue`) provides semantic `<header>` (`Navbar`), `<main id="main-content">` (with Skip-to-Content link), and `<footer>` (`SiteFooter`), removing `.lg:scrolling` scroll trap.
- Zero horizontal overflow at **320px, 768px, 1024px, and 1440px** across all routes.
- All text/icon contrast meets **WCAG 2.1 AA** (≥ 4.5:1 normal text, ≥ 3:1 large text/UI icons) in both Light and Dark modes.
- Every route sets unique `<title>`, `<meta name="description">`, Open Graph metadata, and valid canonical URL via `useSeoMeta()` + `site.url`.
- Blog detail page (`/blog/[...slug]`) renders full SSR HTML (no outer `<ClientOnly>`), real author metadata, working Table of Contents, and Shiki-only code blocks with accessible copy button.

---

## 5. Tech Stack & Executable Commands

### 5.1 Tech Stack
- **Framework:** Nuxt `^3.21.11` (Vue 3, Vite, Nitro)
- **Language:** TypeScript `^5.7.2`
- **Styling:** Tailwind CSS `^3.4.19`, `@tailwindcss/typography`, `tailwind-scrollbar`
- **Content & Media:** `@nuxt/content ^2.9.0`, `@nuxt/image ^1.11.0` (Cloudinary provider), `@nuxtjs/cloudinary ^4.0.0` (lazy video only)
- **UI Utilities:** `@nuxt/icon ^1.15.0` (installed local Iconify sets: `codicon`, `logos`, `material-symbols`, `mdi`, `simple-icons`, `skill-icons`, `teenyicons`), `@nuxtjs/color-mode ^3.5.2`, `@vueuse/nuxt ^13.9.0`, `vue-final-modal ^4.3.1` (or native `<dialog>` / Teleport modal — see Recommendations)
- **SEO:** `@nuxtjs/seo 3.0.3`
- **Fonts (Recommended addition — Ask First):** `@nuxt/fonts` (or self-hosted `@fontsource-variable/inter` + `@fontsource-variable/plus-jakarta-sans`) for zero-CLS local font loading.

### 5.2 Commands
```powershell
# Install dependencies & prepare Nuxt types
yarn install

# Development server (http://localhost:3000)
yarn dev

# TypeScript check (requires yarn install / nuxt prepare first)
npx nuxi typecheck

# Production SSR build
yarn build

# Static site generation (validates all prerendered routes & link checker)
yarn generate

# Preview production build
yarn preview

# Synthetic Lighthouse measurement (after starting preview server)
npx lighthouse http://localhost:3000/ --output=json --output-path=./.lighthouse-home.json --chrome-flags="--headless"
npx lighthouse http://localhost:3000/work --output=json --output-path=./.lighthouse-work.json --chrome-flags="--headless"
```

---

## 6. Target v2 Project Structure & Architecture

```text
├── app.vue                         # Root shell (<NuxtRouteAnnouncer>, <NuxtLayout>, <NuxtPage>)
├── layouts/
│   └── default.vue                 # Unified page shell: SkipLink, Ambient CSS Mesh, UiCursorGlow, Navbar, <main>, SiteFooter
├── assets/
│   └── css/
│       └── tailwind.css            # Clean Tailwind layers, semantic CSS tokens, spotlight utilities, reduced-motion rules
├── composables/
│   ├── useCursorSpotlight.ts       # rAF-throttled pointer tracker (pointer:fine + reduced-motion safe)
│   ├── useProjects.ts              # Unified SSR-safe project queries, sorting, filtering, & case-study loader
│   ├── useTimeline.ts              # Typed Work & Education timeline data & content loader
│   └── useTechStack.ts             # Typed tech stack & learning items (replaces untyped uiState.js)
├── components/
│   ├── ui/                         # Reusable Design System Primitives (composition-first)
│   │   ├── CursorGlow.vue          # Subtle ambient page-level cursor spotlight
│   │   ├── SpotlightCard.vue       # Nuxt-style card with reactive border + inner radial cursor glow
│   │   ├── PageHeader.vue          # Consistent editorial page hero (replaces duplicated workme/stack/timelineme/storyme)
│   │   ├── Badge.vue               # Semantic status/tech/complexity pill (not fake <button>)
│   │   ├── EmptyState.vue          # Accessible empty/zero-result state with recovery CTA
│   │   └── Skeleton.vue            # Shimmer loading placeholder
│   ├── layout/
│   │   ├── Navbar.vue              # Fixed glass header, active route state, accessible mobile menu, theme toggle
│   │   └── SiteFooter.vue          # Semantic <footer>, absolute links, mobile-safe layout
│   ├── work/                       # Dedicated /work domain components (<200 lines each)
│   │   ├── WorkToolbar.vue         # Search, complexity chips, accessible sort dropdown, segmented Grid/Timeline toggle
│   │   ├── WorkGrid.vue            # Responsive spotlight card grid (also reusable for Home Featured Works)
│   │   ├── WorkCard.vue            # Individual project spotlight card (thumbnail, meta, curated tech, links, CTA)
│   │   ├── WorkTimeline.vue        # Full-width readable timeline view with SSR dates & accurate Latest badge
│   │   ├── WorkDetailModal.vue     # Lazy-loaded accessible dialog with gallery, video toggle, & Markdown case study
│   │   └── WorkMediaViewer.vue     # Scoped NuxtImg gallery + lazy Cloudinary video player
│   ├── home/                       # Home hero & contact CTA (with SpotlightCard)
│   ├── stack/                      # Filterable tech stack grid/list
│   ├── blog/                       # SSR blog list, TOC, pagination, clean ProseCode (Shiki-only)
│   └── content/                    # Nuxt Content Prose overrides (ProseCode.vue without prismjs, ProseImg.vue)
├── content/
│   ├── work/*.md                   # Project case studies (enriched frontmatter as single source of truth)
│   ├── timeline/*.md               # Career milestone details
│   ├── blog/*.md                   # Blog posts
│   └── authors.json                # Real author profile (Dimas Oktavian)
├── pages/
│   ├── index.vue                   # Home (Hero, Featured WorkGrid w/ Spotlight, Contact CTA)
│   ├── work/index.vue              # Overhauled /work page (SSR-first, URL-synced filters/modal)
│   ├── timeline/index.vue          # Experience & Education timeline
│   ├── stack/index.vue             # Tech stack & current learning
│   ├── about/index.vue             # About profile, story & accessible FAQ
│   ├── story/index.vue             # External writings & Medium stories
│   └── blog/                       # SSR blog index, pagination, & [...slug] article view
└── types/
    ├── project.ts                  # Project, ProjectLink, ProjectMedia, ProjectLevel, WorkQueryState
    └── timeline.ts                 # TimelineEntry, TechStackItem
```

---

## 7. Detailed Recommendations (UI/UX, Visual Design & Optimization)

### 7.1 Visual Direction & Design System (Avoiding Generic "AI Look")
- **Refined Surface Hierarchy (Inspired by Nuxt.com):**
  - **Dark Mode Canvas:** Deep obsidian-slate `#090B11` with elevated cards `#0F131D/80`, subtle hairline borders `border-white/10`, crisp primary text `#F8FAFC`, readable muted text `#94A3B8` (contrast ≥ 6.5:1).
  - **Light Mode Canvas:** Crisp off-white `#FAFAFC` with pure white elevated cards `#FFFFFF`, hairline borders `border-slate-200/80`, primary ink `#0F172A`, muted ink `#475569` (contrast ≥ 6.4:1).
  - **Intentional Accent System:** Retain the portfolio's existing signature **violet-blue / rose-magenta** brand identity in a restrained way — used for subtle ambient radial mesh, spotlight borders, active navigation pills, and primary focus rings rather than washing every card in heavy pink/blue gradients.
- **Typography:** Load **Inter** (UI & body) + **Plus Jakarta Sans** (display headings) + **JetBrains Mono** (tech tags, dates, code blocks) with `font-display: swap` and tight display tracking (`tracking-tight`).
- **Corner Radius & Spacing Scale:** Standardized tokens (`rounded-xl` for cards, `rounded-lg` for buttons/inputs, `rounded-full` for filter pills; strict 4px/Tailwind spacing scale; container max-width upgraded from cramped `max-w-3xl` to `max-w-5xl` for work/grid pages while keeping `max-w-3xl` for reading/blog prose).

### 7.2 Nuxt-Style Cursor Shadow / Spotlight Engineering
How to achieve the authentic Nuxt.com spotlight effect with **60fps and near-zero JS cost**:

1. **Page Ambient Cursor Glow (`UiCursorGlow.vue`):**
   - Single fixed `div` (`inset-0 -z-10 pointer-events-none`) using CSS radial gradient:
     ```css
     background: radial-gradient(
       650px circle at var(--cursor-x, 50%) var(--cursor-y, -200px),
       var(--spotlight-ambient),
       transparent 70%
     );
     ```
   - Updated via a single global `pointermove` listener gated by `requestAnimationFrame`, active only when `window.matchMedia('(hover: hover) and (pointer: fine)').matches` and `!prefersReducedMotion`.
2. **Card Border + Surface Spotlight (`UiSpotlightCard.vue`):**
   - Uses a `1px` outer border wrapper (`p-px rounded-xl relative overflow-hidden`) with a pseudo-element or overlay div tracking local card coordinates (`--card-x`, `--card-y`):
     - **Outer border glow:** `radial-gradient(280px circle at var(--card-x) var(--card-y), var(--spotlight-border), transparent 70%)`
     - **Inner surface glow:** `radial-gradient(360px circle at var(--card-x) var(--card-y), var(--spotlight-surface), transparent 70%)`
     - **Light mode twist:** Instead of neon glow (which looks washed out on white), light mode combines a subtle tinted surface sheen with a soft elevated shadow on hover (`shadow-lg shadow-slate-900/5`).
   - Optionally supports **group proximity glow** (like Nuxt's `UPageGrid`): listening on the grid container so adjacent card borders subtly catch the cursor edge before you even enter the card!

### 7.3 `pages/work/index.vue` Specific Recommendations
1. **Promote `Grid` (with Spotlight Cards) to Default View** (with instant switch to `Timeline` view) — recruiters and clients scan visual thumbnails, titles, core tech, and live links in 3 seconds, whereas the current default narrow timeline hides every screenshot inside a modal!
2. **Flagship Hero Card / Featured Slot:** Highlight the flagship `High`-complexity project (**Oktamindjourney**) with a wider featured layout or clear `Featured` + `Latest` badges so the strongest work leads immediately.
3. **Curate Tech Stack Display:** Split each project's tech stack into `coreTech` (4–6 recognizable technologies, e.g. `Vue 3`, `TypeScript`, `Hono.js`, `Prisma`, `Tailwind CSS`, `Pusher`) shown on the card, plus an optional expandable `allTech` list inside the case study modal.
4. **Replace `vue-final-modal` + `vue3-carousel` Weight (Optional Recommendation — Ask First):**
   - **Option A (Leanest — Best Lighthouse Score):** Replace `vue-final-modal` + `vue3-carousel` with a lightweight native `<dialog>` / `<Teleport>` modal (~90 lines, zero external CSS) and CSS scroll-snap + thumbnail gallery (~70 lines). Removes **~45 KB+ JS/CSS** and eliminates the global `vue-final-modal` plugin and `vue3-carousel` module!
   - **Option B (Minimal Churn):** Keep `vue-final-modal` but lazy-load the modal component, fix `hideOverlay: false`, remove `vue3-carousel`'s unscoped global CSS, and keep existing dependencies intact.
5. **Direct Case Study Deep Links:** Support `/work?project=oktamindjourney` (opens modal automatically on SSR/hydration) AND consider upgrading to dedicated `/work/[slug]` routes in a follow-up if SEO indexing per project case study is desired.

### 7.4 High-Impact Browser Score Quick Wins
1. **Replace 3× 840 KB SVGs (`Dark-bg.svg`, `Darkmb.svg`, `Lightmb.svg`)** with a **~1.5 KB pure CSS ambient mesh + subtle radial dot grid** in `layouts/default.vue`. Saves **~840 KB** per page view and eliminates 5 heavy SVG gaussian blur filter passes.
2. **Eliminate `prismjs` + `prism-atom-dark.css`:** `@nuxt/content` already highlights code blocks via Shiki (`github-dark`). Updating `ProseCode.vue` to wrap Shiki's `<slot />` with only the copy button & language label removes `prismjs` and two Prism CSS stylesheets from the client bundle.
3. **Clean `nuxt.config.ts`:**
   - Remove duplicate `'@vueuse/nuxt'`
   - Set `experimental.payloadExtraction: true`
   - Configure `site.url` via env var (`process.env.NUXT_PUBLIC_SITE_URL`)
   - Add `image.presets` (e.g., `projectCard`, `projectHero`, `avatar`) with `format: 'webp'`, `quality: 80`
   - Add `nitro.routeRules` for long-term immutable caching of static assets and SWR/prerender rules
4. **Image Discipline:** Add explicit `width`, `height`, `sizes`, and `aspect-*` containers on every `<NuxtImg>`; set `loading="eager" fetchpriority="high"` on LCP images and `loading="lazy" decoding="async"` below the fold; replace 820 KB `public/img/profil.png` with an optimized WebP/AVIF (< 25 KB) and delete unused `Hexagon.svg`.
5. **Fix Scroll & Transitions:** Remove `.lg:scrolling` (`h-screen overflow-y-scroll`) so native window scrolling, scroll restoration, hash anchors, and mobile viewport bars work properly; replace `filter: blur()` route transition with fast compositor-only `opacity` + `translateY(6px)` (`150ms`).
6. **Delete Stale Root Logs & Dead Code:** Remove `build-p4*.log`, `generate-p4*.log`, `install-p4*.log`, `preview*.log`, `serve*.log`, empty `components/forms/index.vue`, and orphaned `components/slide/index.vue` / `components/progres/index.vue` (after confirming unused).

### 7.5 Bonus Portfolio UX Recommendations (Optional Scope)
- **Home Page Hero & Featured Projects:** Make the 3 featured projects on `/` clickable (navigating directly to `/work?project=<slug>`) and reuse `<WorkGrid>` with spotlight cards.
- **Blog Detail Polish:** Remove `<ClientOnly>`, re-enable the existing `<BlogTableOfContents>` as a sticky desktop sidebar, add a thin top reading-progress bar, and share the unified `<Navbar>` + `<SiteFooter>`.
- **Tech Stack Page (`/stack`):** Add category filter pills (`All`, `Frontend`, `Backend`, `Database`, `DevOps`) and apply `<UiSpotlightCard>` to both grid and list modes.
- **Quick Command Palette (`Ctrl+K` / `⌘K`):** Optional lightweight jump menu to search pages, projects, blog posts, and toggle Dark/Light mode (classic Nuxt developer-portfolio delight).

---

## 8. Code Style & Reference Implementation Pattern

Conventions for all v2 code:
- `<script setup lang="ts">` with strict TypeScript interfaces from `~/types/`.
- Composition over configuration; keep every `.vue` component focused and **< 200 lines**.
- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`, `<button type="button">`).
- No unscoped `<style>` blocks in components; prefer Tailwind utility classes and CSS custom properties defined in `assets/css/tailwind.css`.
- Always provide `aria-label` for icon-only buttons, `rel="noopener noreferrer"` on external links, and explicit `width`/`height` on images.

### Example: `components/ui/SpotlightCard.vue` (Idiomatic v2 Pattern)

```vue
<script setup lang="ts">
interface Props {
  as?: 'div' | 'article' | 'li' | 'section';
  interactive?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  as: 'article',
  interactive: true,
});

const cardRef = ref<HTMLElement | null>(null);
const isHovered = ref(false);
const coords = reactive({ x: 0, y: 0 });
let rafId: number | null = null;

const canTrackPointer = () =>
  import.meta.client &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const handlePointerMove = (event: PointerEvent) => {
  if (!props.interactive || !cardRef.value || !canTrackPointer()) return;
  const rect = cardRef.value.getBoundingClientRect();
  const nextX = event.clientX - rect.left;
  const nextY = event.clientY - rect.top;

  if (rafId !== null) return;
  rafId = requestAnimationFrame(() => {
    coords.x = nextX;
    coords.y = nextY;
    rafId = null;
  });
};

onBeforeUnmount(() => {
  if (rafId !== null) cancelAnimationFrame(rafId);
});
</script>

<template>
  <component
    :is="as"
    ref="cardRef"
    class="spotlight-card group relative overflow-hidden rounded-xl border border-slate-200/80 bg-white/80 p-px transition-colors duration-200 dark:border-white/10 dark:bg-slate-900/60"
    :style="isHovered ? { '--card-x': `${coords.x}px`, '--card-y': `${coords.y}px` } : undefined"
    @pointerenter="isHovered = true"
    @pointerleave="isHovered = false"
    @pointermove="handlePointerMove"
  >
    <!-- Cursor-following spotlight surface overlay -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
      style="background: radial-gradient(320px circle at var(--card-x, 50%) var(--card-y, 50%), var(--spotlight-surface), transparent 70%);"
    />
    <div class="relative z-10 h-full rounded-[11px]">
      <slot />
    </div>
  </component>
</template>
```

---

## 9. Testing & Verification Strategy

Because the repository currently has no unit/E2E test suite, verification relies on **strict multi-layer automated build + runtime + synthetic audit gates**:

| Gate | Command / Method | Pass Requirement |
|---|---|---|
| **Type Safety** | `npx nuxi typecheck` | Zero TypeScript errors across pages, composables, and components |
| **SSR Build** | `yarn build` | Completes with 0 errors and 0 unresolved icon/module warnings |
| **Static Prerender** | `yarn generate` | All routes prerender cleanly; `/work/index.html` & `/blog/.../index.html` contain full SSR content |
| **Lighthouse Audit** | Chrome DevTools / `npx lighthouse` against `yarn preview` (Mobile & Desktop) | Performance ≥ 92/98, Accessibility ≥ 96, Best Practices 100, SEO 100; LCP ≤ 2.2s, CLS ≤ 0.05, INP ≤ 100ms |
| **Responsive Matrix** | Visual & DOM overflow check at `320px`, `768px`, `1024px`, `1440px` (Light & Dark) | `document.documentElement.scrollWidth <= window.innerWidth` on every route |
| **Keyboard & A11y** | Tab-only walkthrough + Escape modal close + `prefers-reduced-motion` emulation | All controls reachable, visible focus rings, 1 `<h1>` per page, zero console errors |
| **Optional Smoke Tests** | Lightweight Playwright or Vitest check *(Ask First before adding test deps)* | Verifies `/`, `/work` (search, filter, sort, toggle, modal deep-link), `/blog/*` |

---

## 10. Boundaries

### Always Do
- Measure baseline metrics before optimization and capture before/after numbers for every performance phase.
- Run `yarn build` and `yarn generate` after each completed phase before moving on.
- Verify both **Light** and **Dark** modes across mobile (`320px`) and desktop (`1440px`).
- Guard all cursor-tracking effects behind `(hover: hover) and (pointer: fine)` and `prefers-reduced-motion: reduce`.
- Use only installed Iconify icon collections (`mdi`, `material-symbols`, `codicon`, `logos`, `skill-icons`, `simple-icons`, `teenyicons`).
- Keep `SPEC_V2.md` updated whenever architectural decisions change.

### Ask First
- Adding any new npm dependency (e.g., `@nuxt/fonts`, Playwright, Vitest).
- Removing existing dependencies (`vue-final-modal`, `vue3-carousel-nuxt`, `prismjs`).
- Changing public URL routes (e.g., adding `/work/[slug]` pages vs. keeping `/work?project=<slug>` modal deep links).
- Deleting legacy files/assets (`public/img/Dark-bg.svg`, `Hexagon.svg`, root `*.log` files, `components/slide/index.vue`).
- Updating or rewriting personal portfolio bio/project copy beyond fixing typos and removing English dummy placeholders.

### Never Do
- Commit `.env` secrets, API keys, or `.data/content/contents.sqlite`.
- Add unscoped global element styles (`:root`, `img`) inside component `<style>` blocks.
- Wrap SEO-critical page bodies (`/work`, `/blog/[...slug]`) in `<ClientOnly>`.
- Break existing Cloudinary image URLs or the `@nuxtjs/cloudinary` patch without replacement verification.
- Upgrade to Nuxt 4, Tailwind CSS v4, or `@nuxt/content` v3 inside this v2 UI/UX sprint.

---

## 11. Proposed High-Level Implementation Phases (Preview for Phase 2 Plan)

Once this spec is approved, we will break these phases into discrete, verified tasks (`<= 5` files per task):

1. **Phase 0 — Baseline Capture:** Run `yarn preview` + Lighthouse baseline on `/`, `/work`, `/blog/avoid-props-hell-with-provide-inject` and record real starting scores (LCP, CLS, INP, Performance, A11y, Best Practices, SEO).
2. **Phase 1 — Architecture & Performance Foundation:** Fix `nuxt.config.ts`, replace 840 KB SVG backgrounds with CSS ambient mesh, build unified `layouts/default.vue` + accessible `Navbar` + `SiteFooter`, remove `.lg:scrolling` & FormKit dead CSS, remove `prismjs` double-highlighting, fix image dimensions & fonts.
3. **Phase 2 — Nuxt-Style Design System & Cursor Spotlight:** Build `useCursorSpotlight`, `UiCursorGlow`, `UiSpotlightCard`, `UiPageHeader`, `UiBadge`, `UiEmptyState`, `UiSkeleton`.
4. **Phase 3 — `/work` Page Complete Overhaul:** Unify project data, fix SSR rendering & URL-synced filters/search/sort/toggle, build `WorkGrid`, `WorkCard`, `WorkTimeline`, `WorkDetailModal` (deep-linkable, accessible, scoped gallery, fixed Cloudinary video).
5. **Phase 4 — Site-Wide Polish (`/`, `/timeline`, `/stack`, `/about`, `/story`, `/blog`):** Apply `UiSpotlightCard`, fix `w-[500px]` mobile overflows, fix blog SSR + TOC + author JSON-LD, connect Home featured projects to `/work?project=...`.
6. **Phase 5 — Verification & Before/After Audit:** Run `nuxi typecheck`, `yarn build`, `yarn generate`, full Lighthouse comparison, responsive/keyboard/reduced-motion audit, and produce a v2 Verification Report.

---

## 12. Open Questions (Needs Your Decision Before Phase 2 Planning)

1. **Project Case Study Navigation (`/work`):** Keep enhanced **Modal/Drawer with URL deep-link** (`/work?project=oktamindjourney`), or migrate to **dedicated pages** (`/work/oktamindjourney`) for richer per-project SEO and shareable OG cards (or hybrid: quick-preview modal + "Open full page" link)?
2. **Modal & Carousel Dependencies:** Prefer **Option A** (replace `vue-final-modal` + `vue3-carousel` with lightweight native `<dialog>` & CSS scroll-snap gallery for maximum Lighthouse score & smaller JS/CSS) or **Option B** (keep both packages and optimize/lazy-load them)?
3. **Web Fonts:** Approve adding **`@nuxt/fonts`** (zero-config local/optimized `Inter` + `Plus Jakarta Sans` + `JetBrains Mono` with zero CLS) or stick to a curated system UI font stack for zero font download bytes?
4. **Optional v2 Extras:** Which extras should be **IN scope** for v2?
   - `Ctrl+K` / `⌘K` Command Palette (quick navigate + theme switch)
   - Re-enable lightweight Contact Form on `/about` (native Vue validation without FormKit)
   - Interactive Category Filter on `/stack` + Sticky Table of Contents & Reading Progress Bar on `/blog/*`
5. **Production `site.url`:** What is your live portfolio domain (e.g., `https://realdms.vercel.app` or custom domain) so we can configure `@nuxtjs/seo`, sitemaps, and canonical URLs accurately?
