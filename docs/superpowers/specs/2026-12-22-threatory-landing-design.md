# Threatory Technologies — Landing Page Design

## Intent
A single-page company website for Threatory Technologies, a cybersecurity company that builds
products (CQSafe, in development) and delivers services (penetration testing, security training,
more to come). It should feel extremely professional, with fluid scroll-driven motion, and be
hosted on GitHub Pages.

## Goals
- Follow the XEncrypt site's skeleton and working: sticky header → hero with three highlight
  tiles → offerings → "why us" + get-in-touch → CTA band → footer.
- Entirely new visual design: premium, dark, restrained, with smooth scrolling and purposeful
  animation throughout.
- Easy to add services later: services are data (one array), not hand-copied markup.

## Non-goals
- No blog, pricing, login, or multiple pages (for now).
- No backend: GitHub Pages serves static files only.

## Anti-goals (would make it a failure even if it works)
- Invented numbers, client logos, testimonials or certifications. XEncrypt claimed compliance
  levels it may not hold; this site makes no claims Threatory can't back up.
- Buttons that do nothing / "(Demo)" alerts, and footer links to sections that don't exist.
- Motion that makes people feel sick or slows the page: everything respects
  `prefers-reduced-motion`, and the page stays fast.

## Approaches
1. **Next.js static export + Tailwind + Motion + Lenis** (picked). Same stack as XEncrypt,
   exported as static files, deployed by a GitHub Action. Motion gives scroll-linked and
   enter animations; Lenis gives the smooth scroll feel.
2. Plain HTML + GSAP: lightest, but gets messy as services grow.
3. Astro + GSAP: great for content sites, but drops the stack XEncrypt already uses.

## Page structure (mapped to XEncrypt)
| XEncrypt section | Threatory section |
|---|---|
| Header | Sticky, translucent on scroll. Logo, nav (Products, Services, Approach, Contact), "Talk to us" CTA. Mobile menu. |
| Hero + 3 feature bubbles | Big animated headline ("Security for what's next" style), subline, two CTAs, animated background (shifting grid/glow). Three tiles: Quantum-safe products · Offensive security · Security training. |
| Features | **Products → CQSafe**: pinned scroll story in three steps — Discover (find every cryptographic asset), Assess (flag NIST-approved vs deprecated algorithms), Migrate (move to post-quantum algorithms ML-KEM / ML-DSA, hybrid mode). "In development — request early access" CTA. |
| Industry Solutions | **Services**: Penetration Testing (web, mobile, API, network, cloud) and Security Training (secure coding, awareness, hands-on workshops). Cards from a data array, plus a "more services coming" card. |
| — (new) | **Approach**: how an engagement runs — Scope → Test → Report → Retest, animated as a progress line on scroll. |
| About + signup | **Why Threatory** (three principles) + contact form that opens the visitor's email app (mailto). |
| CTA band | "Find your weaknesses before attackers do", one CTA. |
| Footer | Logo, short line, real in-page links, contact email, © year. |

## Visual direction
Deep navy/near-black base, one electric accent (teal/cyan) used sparingly, fine grid and glow
textures, strong sans typography (Geist, as XEncrypt), generous spacing. Logo: a simple SVG
mark + "Threatory" wordmark, built by us until a real logo exists.

## Constraints
- GitHub Pages under `threatory-tech`, repo `threatory-tech.github.io` (user site), served at
  the root `https://threatory-tech.github.io/` — no `basePath`. Local folder: `threatory-website/`.
- Custom domain `threatory.io` (added 2026-12-22): `public/CNAME`, DNS at Namecheap.
- Static export only; no server features.

## Left to the builder
Exact copy wording, animation details, component structure, colours within the direction above.

## Open placeholders (to replace later)
- Contact email: placeholder `contact@threatory.com` until the real one is given.
- Logo: generated SVG until a real one exists.
