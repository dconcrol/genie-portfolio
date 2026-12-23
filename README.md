# Chung-Cheng (Chris) Chiu — Portfolio

Personal portfolio of **Chung-Cheng (Chris) Chiu, Principal AI/ML Engineer · Foundation Models & Distributed Systems**
(Apple · Google DeepMind · Google).

The site is written for engineering directors, researchers and technical recruiters. It leads with foundation-model
infrastructure, distributed systems and evaluation.

**Design: bold minimal.** It uses a white background, oversized black Geist type and one electric-blue accent
(`#2b3bff`). Motion is rich: headlines rise word by word, sections reveal on scroll, and "Train. Evaluate. Serve."
slides into place as you scroll. Diagrams draw themselves when they come into view. A blue curtain wipes between
pages, and a progress bar tracks scrolling.

## Structure

- **Home (`/`).** A short introduction with "Explore my work", "Connect on LinkedIn" and the résumé download, then four
  featured projects in order:
  1. Restartable training experiments (Apple)
  2. Finding where Gemini loses evidence (Google DeepMind)
  3. BEST-RQ multilingual pretraining (Google)
  4. Streaming audio under a memory budget (Apple)

  Each project has the engineering question, the contribution, the result or trade-off, and a small original SVG
  diagram with a text alternative. Below that is an expandable section with deeper detail and descriptive source
  links. The Gemini diagram has a keyboard-accessible slider that moves the evidence through a long input. The page
  ends with two engineering notes, an index of story chapters, and contact.
- **The story (`/chapter/<slug>/`).** Seven chapter pages:
  - Learning to predict
  - Teaching characters to move
  - Machines that listen
  - Measuring what models understand
  - Infrastructure for foundation models
  - The craft
  - What comes next

  Each chapter tells its roles, the featured projects from that period, and that era's research. Previous and Next
  links (and the ← / → keys) turn the page.
- **Career & research (`/career/`).** A compact employment timeline (the 2013 Google internship sits inside the USC
  period), selected research, patents and talks, education, and contact.

Contact is LinkedIn and email only. Palette: white `#ffffff`, ink `#0a0a0a`, accent `#2b3bff`. Type: Geist and Geist
Mono.

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), static export |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Motion | Motion (`src/components/Motion.tsx`: reveals, rising text, marquee, scroll-linked statement) |
| Diagrams | Hand-written, animated inline SVG in `src/components/Diagrams.tsx` |

## Editing content

**Everything personal lives in one file: [`src/content/profile.ts`](src/content/profile.ts).**

| To change… | Edit |
| --- | --- |
| Name, intro, contact | `person` |
| Featured projects (question, contribution, result, sources) | `featured` |
| Engineering notes | `notes` |
| Roles and résumé highlights | `experience` |
| Research, patents, talks | `research` (`era` decides which chapter shows it) |
| Education | `education` |
| Chapters (order, titles, which roles/projects appear) | `chapters` |
| Résumé download | Replace `public/resume/Chris-Chiu-Resume.pdf` |
| Diagrams | `src/components/Diagrams.tsx` |
| Colours / fonts | `src/app/globals.css` (`@theme`) |

Content rules: personal outcomes come from the résumé. Public sources are linked only for authorship, team credit or
technical context, and are labelled that way. Team results are described as team results.

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

## Production build

```bash
npm run build        # static site in ./out
npx serve out        # preview locally
```

For a sub-path host such as GitHub Pages, set the base path at build time:

```bash
NEXT_PUBLIC_BASE_PATH=/genie-portfolio npm run build
```

## Deployment

### GitHub Pages (configured)

`.github/workflows/deploy.yml` lints, builds and deploys on every push to `main` when the repository variable
`DEPLOY_PAGES` is `true`. The base path is set to the repository name automatically.

1. Open **Settings → Pages** and set **Source** to **GitHub Actions** (one-time).
2. Open **Settings → Secrets and variables → Actions → Variables** and add `DEPLOY_PAGES` = `true`.
3. Push to `main`. The site is published at `https://<user>.github.io/<repo>/`.

If you use a custom domain or rename the repo, update `site.url` in `profile.ts`.

### Vercel / Netlify / any static host

Import the repository and use the default Next.js settings, or upload the `out/` folder. Leave
`NEXT_PUBLIC_BASE_PATH` empty when serving from a root domain.

## Automatic commits and pushes

- **Agent edits.** `.cursor/hooks.json` runs `.cursor/hooks/auto-push.ps1` when each agent turn ends. It commits any
  changes and pushes to `origin`.
- **Manual edits.** Run `npm run autosync` and leave it open. It commits and pushes 15 seconds after your last change.

## Accessibility and performance

- Every page is static and crawlable, with its own title, description and canonical URL.
- Semantic landmarks, a skip link, one `h1` per page, and visible teal focus rings. Expandable details use native
  `<details>`, so they work from the keyboard. The evidence slider is a native range input with a spoken value.
- Each diagram is an `<svg role="img">` with a title and description. On narrow screens it scrolls sideways inside a
  focusable container.
- Columns stack on mobile. Layouts are checked at 375 px and 1440 px.
- `prefers-reduced-motion` turns off the curtain, reveals, rising text, marquee, scroll-linked motion, diagram drawing
  and smooth scrolling. Content is shown in its final state.
- `scripts/flatten-prefetch.mjs` runs after `next build` and copies the exported route-prefetch files to the flat
  names the router requests, so prefetching works on static hosts.
- JSON-LD `Person` schema, Open Graph image, sitemap and robots files are generated at build time.
