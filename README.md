# Amrut Gawade, portfolio

Personal site of Amrut Gawade, software engineer in Mumbai. Live at [amrut.is-a.dev](https://amrut.is-a.dev/).

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, framer-motion, Lenis, next-themes and lucide-react, exported as static HTML and hosted on GitHub Pages. Dark-first, with a light theme. The design system, motion rules and content decisions are in [DESIGN.md](DESIGN.md).

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export to out/; every page is plain HTML
npm run lint
npm run type-check
npm run deploy       # build, then publish out/ to the gh-pages branch (goes live at amrut.is-a.dev)
```

The contact form uses EmailJS. Copy `.env.example` to `.env.local` and fill in the three `NEXT_PUBLIC_EMAILJS_*` values. If sending fails, the form opens the visitor's email app instead.

## Editing content

All copy, projects, career history and links live in `src/data/site.ts`. A new project there gets a home-page tile, a static case page at `/work/<slug>` with its own title, description and preview image, and an entry in `sitemap.xml`.

## Deploying

The live site is GitHub Pages, serving the `gh-pages` branch at amrut.is-a.dev. `npm run deploy` builds the static export and pushes it there, keeping `CNAME` and `.nojekyll`. Pages takes a minute or two to update. EmailJS values come from `.env.local` at build time, so build on a machine that has it.

### Moving to Vercel later

The same static build runs on Vercel unchanged.

1. Push the repo to GitHub, then import it at vercel.com/new. The framework is detected as Next.js; no build settings need changing.
2. In the project's Settings → Environment Variables, add `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`, then redeploy.
3. In Settings → Domains, add `amrut.is-a.dev`. Vercel shows the DNS record it expects, normally a CNAME to `cname.vercel-dns.com`.
4. is-a.dev subdomains are managed in the [is-a-dev/register](https://github.com/is-a-dev/register) repository. Open a pull request that edits `domains/amrut.json`, replacing the GitHub Pages entry under `records` with `"CNAME": "cname.vercel-dns.com"`. If Vercel asks for a TXT verification record, add it to the same file. Once it merges, Vercel issues the HTTPS certificate.
5. Turn off GitHub Pages for the repo so the old build stops publishing.

## Search

The site sends a title, description, canonical URL, Open Graph and Twitter cards, and `Person`, `WebSite` and `ProfilePage` structured data that links the GitHub, LinkedIn and Instagram profiles. `sitemap.xml` and `robots.txt` are generated from the project list. Add the site in Google Search Console and submit `https://amrut.is-a.dev/sitemap.xml`.

## License

MIT
