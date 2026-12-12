<p align="center">
  <img src="docs/icon.png" alt="Portfolio" width="112" />
</p>

# Tomáš Polánek – Portfolio

Personal portfolio of a Software Development student in Prague: projects pulled from GitHub (plus private ones shown with demo data), a self-hosted homelab, the history of the site itself and a contact form, in Czech and English.

**Live:** [tomaspolanek.dev](https://tomaspolanek.dev)

![Portfolio](docs/screenshots/hero.webp)

## Features

- **One-page CV** with a floating nav pill, in a single dark theme.
- **Dune waves with a cobalt accent** – an amber WebGL line field ([React Bits](https://reactbits.dev) Waves) fixed behind the home page that turns cobalt around the cursor, a matching fluid trail (Splash Cursor) and a cobalt surname in the hero. Both effects switch off with `prefers-reduced-motion` and the trail only runs with a mouse.
- **Two languages** – `/cs` and `/en`, the root redirects by the saved choice or the browser language.
- **Projects from GitHub** – curated list plus any repository with the `portfolio` topic; language, last push and the homepage link refresh daily.
- **Project popup** – a project link opens the full detail (screenshots, why / how / role, stack, links) in a dialog over the page while the URL changes to `/…/projects/<slug>`; Esc or Back closes it. A direct visit or refresh shows the same detail as a full page, so links stay shareable.
- **Private projects** – MED and Subly live in private repositories; they get a "Private repository" badge, no code link and a short landing (why, how, my role) with screenshots of a local copy filled with made-up demo data, marked as such.
- **Skills** – logo loop and blur-in headings, both from React Bits. Each skill links to a project where it was used (or to the homelab / history page).
- **Site history** – `/history` shows every version of the portfolio (first static GitHub Pages CV → bento design → this one) with what I learned building it, over an animated green "no signal" noise.
- **Subpages** – homelab, history and project pages share the nav and footer and sit on a subtle animated grain (React Bits Noise style); unknown URLs get a styled 404.
- **Homelab** – a wireframe 3D model of the Raspberry Pi 5 build (three.js) and a subpage with the services by layer.
- **Contact form** – sent through a Next.js server action and [Resend](https://resend.com), protected by Cloudflare Turnstile.
- **SEO** – sitemap with hreflang, `robots.txt`, generated Open Graph image per language and `Person` JSON-LD.

## Screenshots

| | |
|---|---|
| ![Projects](docs/screenshots/projects.webp) | ![Project popup](docs/screenshots/project-modal.webp) |
| ![Homelab](docs/screenshots/homelab.webp) | ![Site history](docs/screenshots/history.webp) |
| ![Contact](docs/screenshots/contact.webp) | <img src="docs/screenshots/mobile.webp" alt="Mobile layout" width="300"> |

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Cache Components), React 19, TypeScript |
| Styling | Tailwind CSS v4 and plain CSS (`v2-*` classes) |
| Effects | React Bits components (Waves, Splash Cursor, LogoLoop, BlurText, Noise), `motion` |
| 3D | three.js |
| E-mail | Resend |
| Data | GitHub REST API, cached daily |
| Hosting | Vercel |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

### Environment variables

Put them in `.env.local` locally and in Vercel → Project → Settings → Environment Variables in production.

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | for the contact form | Resend API key with sending access to `tomaspolanek.dev`. Without it the form shows an error. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | for the contact form | Cloudflare Turnstile site key (public, inlined at build time – redeploy after changing it). Without it the submit button stays disabled. |
| `TURNSTILE_SECRET_KEY` | for the contact form | Cloudflare Turnstile secret key, checked by the server action. |
| `GITHUB_TOKEN` | no | Raises the GitHub API limit above 60 requests/hour. |

## Editing content

| What | Where |
|---|---|
| All texts (CZ / EN) | `src/content/cs.ts`, `src/content/en.ts` – the English file must match the Czech structure (TypeScript enforces it) |
| Page title and description for search engines | `meta` in `src/content/cs.ts` and `src/content/en.ts` |
| Curated GitHub repos, their order, card icon and tech tags | `src/content/projects.ts` |
| Project screenshots (card, "Preview" button, popup) | `public/projects/*.webp` or a `raw.githubusercontent.com/Tomas-Polanek/…` URL, listed in `projectImages` in `src/content/projects.ts`; extra popup screenshots in the project's `gallery` |
| Which project a skill links to | `src/content/skill-links.ts` |
| Site history (versions, texts, screenshots) | `history` in `src/content/cs.ts` / `en.ts`, images in `public/history/` |
| E-mail, contact form sender, social links, site URL | `src/content/site.ts` |
| Colors | CSS variables at the top of `src/app/globals.css` (`--brand-a` / `--brand-b` = cobalt accent), the hero surname in `.v2-amberName` in `src/styles/base.css`; wave colours and density in `src/components/ui/hero-waves.tsx`, trail colours in `src/components/ui/cursor-splash.tsx` |
| README screenshots | `docs/screenshots/*.webp` (1600 px wide desktop, 1440 × 900 viewport) |

### Adding a project

Two ways:

1. **Opt the repository in** – give it the `portfolio` topic and commit a `portfolio.json` to its root. The site picks it up within a day (`src/lib/projects.ts`, cached daily) and shows it after the curated projects:

   ```json
   {
     "icon": "code",
     "tags": ["TypeScript", "Next.js"],
     "image": "docs/screenshot.png",
     "inProgress": false,
     "team": false,
     "cs": { "title": "Název", "description": "Dvě až tři věty o projektu." },
     "en": { "title": "Title", "description": "Two or three sentences about the project." }
   }
   ```

   `cs` and `en` are required; `icon` is one of `projectIcons` in `src/content/projects.ts` (default `code`), `image` a path inside the repository, `inProgress` shows the "Work in progress" badge, `team` the "team school project" line. A file that doesn't parse is skipped with a warning in the server log.
2. **By hand** – add `{ repo, icon, tags }` to `projects.ts` (plus `owner` for repos outside `Tomas-Polanek`, `teamInProgress: true` for the badge and team line), then a `title` + `description` under `projects.items` in both `cs.ts` and `en.ts`.

**A private project** is added by hand the same way with `private: true`: the site then never calls the GitHub API for it and shows the private badge instead of code links. Give it a landing (why, how, role, private note) in both dictionaries, and only screenshots of a copy with made-up data – the popup prints the demo-data note under them.

## How it works

- **Languages** – routes are `/cs` and `/en` (`src/app/[lang]`). `src/proxy.ts` redirects `/` by the saved choice (`lang` cookie, set by the language switch), then the browser's `Accept-Language` (Slovak → Czech), defaulting to English.
- **SEO** – `src/app/[lang]/layout.tsx` sets title, description, canonical, hreflang alternates (with `x-default` → `/en`), Open Graph, Twitter card and `Person` JSON-LD. `src/app/sitemap.ts` and `src/app/robots.ts` generate `/sitemap.xml` and `/robots.txt`; `src/app/[lang]/opengraph-image.tsx` renders the 1200 × 630 share image per language.
- **GitHub data** – `src/lib/github.ts` fetches stars, language, last push, fork origin and homepage URL per repo, cached for a day (`cacheLife("days")`). A homepage URL set on the GitHub repo shows up as a "Live" button.
- **Contact form** – `src/components/sections/contact-form.tsx` calls the server action `sendContactMessage` (`src/lib/contact-action.ts`), which validates the fields (limits in `src/lib/contact.ts`, mirrored as `maxLength` in the form), verifies the Cloudflare Turnstile token and sends a plain-text e-mail to `site.email` through Resend with the visitor's address as Reply-To and the page language in the body. The Turnstile widget loads only when the form nears the viewport and shows itself only when Cloudflare wants an interaction. The sender (`site.contactFrom`) must be on a domain verified in Resend. A hidden `botcheck` field catches simple bots. For local testing use Cloudflare's [test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) (`1x00000000000000000000AA` / `1x0000000000000000000000000000000AA`).
- **Project popup** – `src/app/[lang]/@modal/(.)projects/[slug]` intercepts in-site navigation to a project and renders the shared `ProjectBody` (`src/components/project/project-detail.tsx`) inside a native `<dialog>` (`project-modal.tsx`: focus stays inside, Esc and the backdrop close it via `router.back()`). `src/app/[lang]/projects/[slug]` renders the same body as a full page for direct visits.
- **Layout and styles** – `src/app/[lang]/page.tsx` composes the sections from `src/components/sections` inside `Shell` (`src/components/layout`: frame, nav, footer). The project popup and page live in `src/components/project`, small shared pieces and effects (3D model, grain, cursor trail, icons) in `src/components/ui`. Design tokens are in `src/app/globals.css`, everything else in `src/styles/*.css` (base, nav, hero, ui, sections, shared, pages; imported in that order in the layout) as plain CSS with `v2-*` class names. CSS modules are not used.
- **React Bits** – vendored as source in `src/components/react-bits`.
- **3D model** – `src/components/ui/pi-model` draws the Raspberry Pi 5 + Active Cooler + Geekworm X1001 + Samsung 990 PRO build as a wireframe with [three.js](https://threejs.org). It is loaded lazily, renders only while visible, explodes into layers as its tile scrolls up and on hover, tap or Enter/Space, and falls back to an SVG sketch without WebGL.

## Credits

| Source | Used for | Where | License |
|---|---|---|---|
| [React Bits](https://reactbits.dev) by David Haz ([GitHub](https://github.com/DavidHDev/react-bits)) | BlurText, Logo Loop, Splash Cursor and Waves (ported to TypeScript), vendored as source | `src/components/react-bits` | MIT + Commons Clause, see [`LICENSE.md`](src/components/react-bits/LICENSE.md) |
| React Bits | Noise grain; Scroll Reveal, Star Border and Shiny Text rewritten in CSS | `src/components/ui/noise.tsx`, `src/styles/shared.css` | own code after React Bits |
| [React Bits Pro](https://pro.reactbits.dev) | Navigation 17, Timeline 1, Contact 2 and 404 5 as design references, rebuilt in this project's own code (no Pro source is included) | `src/components/layout/nav.tsx`, `src/components/sections/education.tsx`, `src/components/sections/contact.tsx`, `src/app/[lang]/not-found.tsx` | own code after React Bits Pro designs |
| [Simple Icons](https://simpleicons.org) | technology logos | `src/content/tech-logos.ts` | CC0 1.0 |
| [three.js](https://threejs.org), [Motion](https://motion.dev) | 3D Pi model, BlurText animation | npm dependencies | MIT |
| [Geist](https://vercel.com/font) | fonts | `next/font/google` | SIL OFL 1.1 |

Brand names and logos belong to their owners.

## License

© Tomáš Polánek. All rights reserved.
