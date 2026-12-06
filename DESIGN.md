# Design system and progress notes

Second redesign of amrut.is-a.dev, December 2026, on branch `redesign/editorial-2026`.
- The editorial version before it is commit `d119b3c`, tagged `checkpoint-before-fullstack`.
- The original site is tagged `pre-redesign-checkpoint`.

## Concept: the signal path

Amrut builds whole products: the interface, the API, the services, the database, and sometimes native code down to the GPU. The site shows that instead of listing it. One motif runs through every section: a thin cyan-to-violet signal travelling through a real system.
- **Hero:** a system map. A request travels from a browser, phone or desktop client, through the API and a service, into a database. The map cycles on its own, and pointing at or focusing any node traces its path. A caption explains each route in plain English, for non-technical visitors.
- **Capabilities:** six kinds of software (websites, SaaS, APIs and backends, desktop apps, data, mobile and devices). Each one opens a working diagram, the tools with a one-line plain-English job each, and links to the work that proves it.
- **PrismDesk:** the featured product. It shows the live site, the real dashboard, true facts from the repository, and its actual frame pipeline (phone encoder → USB tunnel → Media Foundation GPU decode → BT.709 shader → D3D11 flip-model swapchain).

## Tokens

Colours are RGB-channel CSS variables in `globals.css`, flipped by `html.dark`. Dark is the default theme. Light is the daylight version of the same system.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| bg | `#0E1016` | `#F3F4F7` | Page |
| surface | `#151820` | `#FFFFFF` | Panels, nodes |
| raised | `#1C202B` | `#EAECF1` | Frames inside panels |
| fg | `#ECEEF3` | `#10131A` | Text, primary buttons |
| muted / faint | `#969DAC` / `#666D7D` | `#545B6A` / `#848B9A` | Secondary text, captions |
| line | fg at 8–16% | fg at 8–16% | Hairlines |
| cyan / violet | `#5EE3D5` / `#9B8CFF` | `#089184` / `#6754E6` | The signal only: active paths, packets, focus, progress |

**Type:** Geist and Geist Mono, self-hosted through `next/font`.
- Display is 600 weight with −0.045em tracking.
- Mono is used only for real technical values: stack names, codecs, column names.

**Layout:** a 1320px shell, a single panel style (16px radius, hairline border), and a faint 32px engineering grid behind diagrams only.

## Motion rules

- One entrance on load: the hero text rises in sequence while the map draws its edges.
- Everything else either shows a system working (packets on paths, pipeline frames, the request lifecycle) or answers the visitor (tabs, timeline, hover lifts, magnetic primary button).
- `prefers-reduced-motion` stops Lenis, the auto-cycling, packets and travelling frames. Every diagram then shows its finished state.

## Structure

- `src/app`: `layout.tsx` (fonts, metadata, JSON-LD, analytics, providers), `page.tsx`, `template.tsx` (page fade), `work/[slug]` (static case pages), `not-found.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts`.
- `src/components`: `Hero`, `Capabilities`, `Work` (PrismDesk spotlight and project tiles), `Experience` (interactive timeline and about), `Contact` (EmailJS with a mailto fallback), `CaseStudyView`, `Diagrams` (system map, pipeline, responsive frame, WebRTC call, request flow, schema, device link), `Chrome`, `Providers`, `Motion`.
- `src/data/site.ts` holds every word of content: person, projects, capabilities, journey.
- Portrait: `src/assets/imgs/portrait-studio.webp` is the professional white-shirt photo, cropped and lightly graded (contrast, a cool shadow tint, vignette, gentle sharpening) with nothing about the face altered. It anchors the Experience section; a 192px crop, `avatar.webp`, sits beside the email in Contact. The traditional photo is deliberately not used.
- Hosting: `output: 'export'` in `next.config.ts`; `npm run deploy` publishes `out/` to the `gh-pages` branch.
- Images: `src/assets/work/*.webp` are captures of the live sites. The PrismDesk ones are from its GitHub Pages site, December 2026.
- Libraries: Next.js 16, React 19, Tailwind 3, framer-motion, Lenis, next-themes, lucide-react (icons), EmailJS. GSAP and React Bits were left out, because framer-motion and SVG already cover every interaction here.

## Hydration warning (`cz-shortcut-listen`)

The cause was verified, not guessed:
- A clean headless Chrome hydrated every route with no warnings.
- Injecting `cz-shortcut-listen="true"` on `<body>` before hydration reproduced the warning exactly. That attribute comes from the ColorZilla extension.

The fix is `suppressHydrationWarning` on `<body>`. It covers only that element's own attributes, so a real mismatch anywhere inside the page would still be reported. `<html>` keeps it for next-themes, which sets the theme class before hydration.

## Content decisions

- **PrismDesk:** every claim comes from its README, source tree, commits and v0.1.0 release.
- **PeerFlux:** features now match what peerflux.in says (WebRTC, end-to-end encryption, adaptive bitrate, screen sharing, chat, recording, participant controls). The earlier copy about clinics, claims and an SFU is gone, because the live product doesn't show it.
- **Mobile:** listed honestly as mobile-first interfaces plus Android device work through PrismDesk. There is no native mobile app in the portfolio yet.
- **Projects:** only live ones are shown. Projects that only exist as repositories (Hostelian, MediSync, CeramicsHeaven, FreakDevs Invoice) appear as evidence in text, not as showcases.
- **Still to confirm with the owner:**
  - OIASPL's role wording.
  - The 2026 start date at Health India TPA. The CV in `public/` is older and still lists Alphonsol as the current job.

## Verification (December 2026)

- `next build`: all 11 routes static. `tsc` and ESLint pass with 0 warnings.
- Headless Chrome at 1440, 1080, 820 and 390 widths, dark and light: no console errors and no horizontal overflow on `/`, all five case pages and the 404.
- All six capability tabs, the timeline, the mobile menu and the theme toggle were exercised.
