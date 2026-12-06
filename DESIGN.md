# Design system and progress notes

Redesign of amrut.is-a.dev, December 2026. Branch `redesign/editorial-2026`; the previous site is tagged `pre-redesign-checkpoint`.

## Concept: both sides of the screen

Amrut works on systems nobody sees (health insurance claims software) and on interfaces everyone does (storefronts, clinic sites, a video product). The site is a surface with something underneath it. Its one signature moment is the hero lens, which cuts through to an x-ray of the page: the grid, the type spec and the real stack.

## Tokens

Colours are CSS variables (RGB channels) in `globals.css` and flip under `html.dark`. Light values first, dark values in brackets.

| Token | Value | Use |
| --- | --- | --- |
| studio | `#D6D7D6` (`#16181B`) | Page ground. Matched to the portrait's studio backdrop, so the cut-out portrait stands in the page |
| paper | `#ECEDEB` (`#1F2226`) | Raised ground (the Craft section) |
| ink | `#1B1D21` (`#E6E7E4`) | Text, buttons |
| slate | `#575B62` (`#9A9EA4`) | Secondary text (4.7:1 on studio) |
| night | `#1E2124` (`#0E0F11`) | Dark chapters: work, contact, footer, loader, menu |
| xray / xray-ink / xray-accent | opposite of the surface | The hero x-ray: dark under the light theme, light under the dark theme. The accent darkens to `#965800` on the light x-ray for contrast |
| night-ink / night-slate | `#E9EAE7` / `#9A9EA4` | Text on night |
| marigold | `#E2981A` | The only accent: lens ring, active dot, scroll progress, selection, focus ring. Never body text on light grounds |

Type: **Zodiak** (Fontshare) for display, light weight, tracking −0.03em. **Switzer** (Fontshare) for everything else. Both load from the Fontshare CSS API.

Layout: a 12-column grid with gutter `clamp(20px, 4.2vw, 64px)`, a `.shell` max width of 1600px, and left-column section headings (the editorial margin) instead of eyebrow labels.

## Dark and light themes

`next-themes` sets `class="dark"` before paint, follows the system until the visitor picks a theme, and stores the choice. The toggle sits in the nav (desktop and mobile). In the dark theme the cut-out portrait gets a soft grey spotlight so the matte edge reads as light, not as a halo.

## Motion rules

- One orchestrated entrance: a loader (once per session), then the name rises, the portrait wipes up and the intro fades in.
- Everything else answers the visitor: the lens, the cursor states, magnetic buttons, the Craft plates, the scroll-read About statement, and the journey line drawing as you scroll.
- `prefers-reduced-motion` turns off Lenis, the loader, page curtains, parallax and reveals. The lens snaps instead of easing.
- The custom cursor only exists on `(hover: hover) and (pointer: fine)`. Elements opt in with `data-cursor="view|look|link"` and `data-cursor-label`.

## Structure

- Next.js 16 App Router in `src/app`: `layout.tsx` (metadata, JSON-LD, fonts, analytics, providers), `page.tsx`, `template.tsx` (page curtain), `work/[slug]/page.tsx` (static case pages with their own metadata), `not-found.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts`.
- `src/data/site.ts` holds all content. Add a project there and it appears on the home page, gets a statically generated case page at `/work/<slug>`, and is added to the sitemap and JSON-LD.
- `src/components/`: `Hero` (surface and x-ray layers drawn from one layout), `Work` (one spread per project), `About`, `Craft` (isometric layer stack), `Journey`, `Contact` (EmailJS with a mailto fallback), `Chrome` (nav, theme toggle, loader, progress, page curtain, footer), `Providers`, `CaseStudyView`, `Cursor`, `Motion` (reveal primitives, images through `next/image`).
- `src/lib/`: `smooth.tsx` (Lenis provider), `hooks.ts`, `nav.ts`.
- Images: `src/assets/work/*.webp` were captured from the live sites in December 2026. `portrait-cut.webp` is an alpha matte generated from `Profile_Image.jpg`.

## Libraries, and what was left out

Now: Next.js 16, React 19, Tailwind 3, framer-motion, Lenis, next-themes, EmailJS. Moved off Vite and React Router so every page ships as real HTML with its own metadata, and images are served as AVIF/WebP at the right size.
Removed: canvas-confetti, react-hot-toast, react-icons, `env`, plus the CLI terminal, Web Audio effects, particle canvas, command palette and the old theme toggle (a new, quieter one came back with the Next.js move). They were the "too technical" layer the brief asked to drop.
Not used: GSAP, Three.js or Spline, Aceternity, Magic UI, React Bits, 21st.dev. Motion already covers the interactions, and none of these fit an editorial direction without adding weight.

## Content decisions to confirm

- Only live projects are shown: OIASPL, PeerFlux, The Illume by REGA and OptivaCare. Invoice, CeramicsHeaven, MediSync, Dattakrupa, FreakDevs and Notes were removed at the owner's request; their history stays in the Journey and Craft text.
- OIASPL's role ("Design and front-end build") and context ("Company website") were written from the live site and still need the owner's confirmation.
- PeerFlux, The Illume by REGA and OptivaCare previously reused screenshots from other projects. They now use real captures.
- Kept from the old copy: MediSync's 5th national rank (in Off screen and Journey).
- Dropped as unmeasurable: "75% security increase", "70% brand presence", "50% engagement".
- The old "Interactive CLI portfolio" project was removed. It described the site being replaced.

## Verification (December 2026)

After the Next.js move: `next build` (all pages static), `tsc` and ESLint (0 warnings) pass. Checked in headless Chrome in both themes at 1440×900 and 390×844, plus the theme toggle, mobile menu, the OIASPL case page, the 404 page (HTTP 404), `sitemap.xml`, `robots.txt` and per-page title, description and canonical.

Before the move: Checked with headless Chrome at 1440×900, 1080×800, 820×1180 and 390×844: no horizontal overflow and no console errors. Hero lens, toggle, deep links (`/#contact`), click-through to case pages and the 404 route all checked. `tsc`, ESLint (0 warnings), `vite build` and Impeccable `detect` (0 findings) all pass.
