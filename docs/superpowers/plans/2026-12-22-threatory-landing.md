# Threatory Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A single-page, statically exported Threatory Technologies website with fluid scroll and motion, deployed to `https://threatory-tech.github.io/`.

**Architecture:** Next.js App Router with `output: 'export'`; one page composed of section components; all copy/service data in `lib/content.ts`; Lenis smooth scroll wraps the page; Motion handles scroll-linked and reveal animations; a GitHub Action builds `out/` and deploys to Pages.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS 4, `motion` (import from `motion/react`), `lenis`, `lucide-react`, `geist` font, pnpm, Node's built-in `node:test` for checks against the exported HTML.

**Spec:** `docs/superpowers/specs/2026-12-22-threatory-landing-design.md`

## Global Constraints
- Static export only (`output: 'export'`, `images.unoptimized: true`, no `basePath`); `public/.nojekyll` present.
- Repo `threatory-tech/threatory-tech.github.io`, public, deployed by GitHub Actions Pages.
- No invented numbers, client logos, testimonials, or certifications. No `alert(` / "(Demo)" anywhere.
- Every in-page `href="#x"` resolves to an element with `id="x"`.
- All motion respects `prefers-reduced-motion` (Lenis disabled, reveals render static).
- Contact email placeholder `contact@threatory.com`, defined once in `lib/content.ts`.
- Dark navy base, single teal/cyan accent, Geist typography.

## Review Focus
1. Reduced-motion visitors: content must be fully visible with no animation and native scrolling — test asserts reveal content is not hidden by default in exported HTML (no `opacity:0` SSR inline style on section headings).
2. Anchor clicks with Lenis active: nav links must scroll to sections, accounting for the sticky header — `scroll-margin-top` on sections; verified in the browser in Task 5.
3. Mobile widths (375px): no horizontal overflow, pinned CQSafe story degrades to stacked steps — browser check in Task 5.
4. JS disabled / slow hydration: all copy present in static HTML — test asserts every service title and CQSafe step title appears in `out/index.html`.
5. Adding a service: a new entry in `services` renders a card without other edits — test counts cards equal to `services.length`.

---

### Task 1: Scaffold, content data, motion primitives, test harness

**Files:**
- Create: `package.json`, `next.config.mjs`, `tsconfig.json`, `postcss.config.mjs`, `.gitignore`, `public/.nojekyll`
- Create: `app/layout.tsx`, `app/globals.css`, `app/page.tsx` (temporary)
- Create: `lib/content.ts`, `components/smooth-scroll.tsx`, `components/reveal.tsx`
- Test: `tests/site.test.mjs`

**Interfaces:**
- Produces: `site: { name: string; email: string; tagline: string }`, `nav: { label: string; href: string }[]`, `services: Service[]` where `Service = { id: string; title: string; summary: string; points: string[]; icon: LucideIconName }`, `cqsafeSteps: { title: string; body: string }[]` (Discover, Assess, Migrate), `approachSteps: { title: string; body: string }[]` (Scope, Test, Report, Retest), `principles: { title: string; body: string }[]` — all from `lib/content.ts`.
- Produces: `<SmoothScroll>{children}</SmoothScroll>` (client; Lenis, disabled under reduced motion; intercepts `a[href^="#"]` clicks and calls `lenis.scrollTo(target, { offset: -80 })`).
- Produces: `<Reveal delay?: number as?: 'div'|'li'>` (client; fade+rise via `whileInView`, `once: true`; under reduced motion renders children with no transform).

- [ ] **Step 1:** Write `tests/site.test.mjs` with `node:test` reading `out/index.html`; first test `exports index.html with title containing "Threatory"`.
- [ ] **Step 2:** Run `pnpm build && node --test tests/` — expect FAIL (no project yet).
- [ ] **Step 3:** Create the scaffold and files above; script `"test": "next build && node --test tests/"`.
- [ ] **Step 4:** Run `pnpm test` — expect PASS.
- [ ] **Step 5:** `git init`, commit "chore: scaffold Threatory site".

### Task 2: Header, Hero, Footer

**Files:** Create `components/logo.tsx`, `components/site-header.tsx`, `components/hero.tsx`, `components/site-footer.tsx`; modify `app/page.tsx`; extend `tests/site.test.mjs`.

**Interfaces:** Consumes `site`, `nav`. Hero has `id="top"`, three highlight tiles: "Quantum-safe products", "Offensive security", "Security training".

- [ ] **Step 1:** Tests: `header has nav links for each nav item`, `hero contains the three highlight tile titles`, `footer contains © current year and site.email`.
- [ ] **Step 2:** Run `pnpm test` — FAIL.
- [ ] **Step 3:** Implement. Header goes translucent+blurred after 24px scroll, mobile menu toggles. Hero: animated grid/glow background, word-staggered headline, scroll-linked parallax fade (`useScroll`/`useTransform`). Footer: only real in-page links + mailto.
- [ ] **Step 4:** `pnpm test` — PASS. Commit "feat: header, hero, footer".

### Task 3: CQSafe, Services, Approach

**Files:** Create `components/cqsafe.tsx` (`id="products"`), `components/services.tsx` (`id="services"`), `components/approach.tsx` (`id="approach"`); modify `app/page.tsx`; extend tests.

- [ ] **Step 1:** Tests: `every cqsafeSteps title appears`, `services card count equals services.length (data-service attribute)`, `every approachSteps title appears`, `"early access" CTA links to #contact`.
- [ ] **Step 2:** `pnpm test` — FAIL.
- [ ] **Step 3:** Implement. CQSafe: on ≥lg a tall section with sticky panel; active step driven by `useScroll` progress; on mobile stacked steps. Services: cards with cursor-follow glow, staggered reveal, plus a "More services coming soon" card. Approach: four steps with a progress line whose `scaleX`/`scaleY` follows scroll.
- [ ] **Step 4:** `pnpm test` — PASS. Commit "feat: products, services, approach".

### Task 4: Why Threatory + contact, CTA band, page-wide checks

**Files:** Create `components/why-contact.tsx` (`id="contact"`), `components/cta-band.tsx`; modify `app/page.tsx`; extend tests.

- [ ] **Step 1:** Tests: `every in-page href target exists`, `no "(Demo)" or "alert(" in output`, `contact form action/ handler builds mailto to site.email` (assert `mailto:contact@threatory.com` present), `no opacity:0 inline style on h1/h2`.
- [ ] **Step 2:** `pnpm test` — FAIL.
- [ ] **Step 3:** Implement. Form fields name, email, company, message; submit builds `mailto:` with subject/body via `encodeURIComponent`. Three principles. CTA band: "Find your weaknesses before attackers do" → `#contact`.
- [ ] **Step 4:** `pnpm test` — PASS. Commit "feat: contact and CTA".

### Task 5: Browser verification and deploy

**Files:** Create `.github/workflows/deploy.yml`, `README.md`.

- [ ] **Step 1:** `pnpm build && npx serve out`; in Playwright check desktop (1440) and mobile (375): nav anchors land correctly under header, no horizontal overflow, CQSafe steps advance, emulate `prefers-reduced-motion: reduce` and confirm all content visible. No console errors.
- [ ] **Step 2:** Workflow: on push to `main`, pnpm install, `pnpm build`, `actions/upload-pages-artifact` (path `out`), `actions/deploy-pages`.
- [ ] **Step 3:** `gh repo create threatory-tech/threatory-tech.github.io --public --source . --push`; enable Pages with build type `workflow` (`gh api -X POST repos/threatory-tech/threatory-tech.github.io/pages -f build_type=workflow`).
- [ ] **Step 4:** Watch the run (`gh run watch`) and `curl -I https://threatory-tech.github.io/` → 200.
