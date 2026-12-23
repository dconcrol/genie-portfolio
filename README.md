# Chris Chiu — Portfolio

Personal portfolio of **Chris Chiu, Principal AI/ML Engineer** (Apple · Google DeepMind · Google Brain).

**Concept: “Signal → Meaning.”** Chris's career is told as a story in chapters, each on its own page, around a
living, audio-reactive 3D ring:

- **Chapters, not a single page.** A prologue (`/`) and seven chapter pages (`/chapter/<slug>/`): Learning to predict
  (Taiwan), Teaching characters to move (Los Angeles), Machines that listen (Google · Google Brain), Measuring what
  models understand (Google DeepMind), Machines that speak (Apple), The craft, and What listens next (contact). Each
  chapter opens with a full-screen title scene, then tells the roles as numbered story beats, then shows that chapter's
  case files, and ends with a “Next chapter” card.
- **Transitions.** Moving between chapters fades the page while the ring rushes past the camera, then the next chapter
  rises in. A chapter dock (bottom) shows progress and Previous/Next; ← and → keys also turn the page.
- **The ring.** A persistent WebGL scene in the root layout: a glowing spectral torus, a soft glow tube, an eight-band
  particle halo, two hairline orbit rings and bloom. Each chapter gives it its own pose and colour, and it recedes as
  you read.
- **Talk to the ring.** Visitors can switch on their microphone and the ring ripples with their voice. Audio is analysed
  locally with the Web Audio API and is never recorded or sent.
- **Résumé at a glance (`/summary/`).** The recruiter-friendly single page — overview, timeline, filterable case files,
  skills, education and contact — linked from the top bar on every page.

Palette: ink `#05060a`, paper `#edf0f7`, with a spectral cyan → violet → pink accent (`#67e8f9`, `#a78bfa`, `#f0abfc`).
Type: Geist (display and text), Geist Mono (labels).

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), static export |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Motion | Motion (Framer Motion), Lenis smooth scroll |
| 3D | three.js via React Three Fiber, drei and postprocessing (bloom); custom GLSL shaders in `src/components/three/` |
| Audio | Web Audio API microphone analyser (local only, opt-in) |
| Diagrams | Hand-written SVG (project signatures) |

## Editing content

**Everything personal lives in one file: [`src/content/profile.ts`](src/content/profile.ts).** That includes name,
contact details, headline, about copy, roles, projects, skills, milestones and education. Edit it and every section
updates.

| To change… | Edit |
| --- | --- |
| Résumé download | Replace `public/resume/Chris-Chiu-Resume.pdf` and `.docx` |
| Chapters (order, titles, ledes, which roles/projects appear) | `chapters` in `profile.ts` |
| Ring pose and colour per chapter | `POSES` in `src/components/three/Scene.tsx` |
| Ring look | `src/components/three/shaders.ts` |
| Colours / fonts | `src/app/globals.css` (`@theme`) and `src/app/layout.tsx` |
| SEO metadata | `site` in `profile.ts`, plus `src/app/layout.tsx` |
| Project diagrams | `src/components/visual/Signature.tsx` |

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

## Production build

```bash
npm run build        # static site in ./out
npm run preview      # serve ./out locally
```

For a sub-path host such as GitHub Pages, set the base path at build time:

```bash
NEXT_PUBLIC_BASE_PATH=/genie-portfolio npm run build
```

## Deployment

### GitHub Pages (configured)

`.github/workflows/deploy.yml` lints and builds on every push to `main`. The base path is set to the repository name
automatically. Deployment is switched off until Pages is available. GitHub Free only offers Pages for **public**
repositories.

1. Make the repository public, or use a plan that supports Pages for private repositories.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions** (one-time).
3. Open **Settings → Secrets and variables → Actions → Variables** and add `DEPLOY_PAGES` = `true`.
4. Push to `main`. The site is published at `https://<user>.github.io/<repo>/`.

If you use a custom domain or rename the repo, update `site.url` in `profile.ts`.

### Vercel / Netlify / any static host

Import the repository and use the default Next.js settings, or upload the `out/` folder. Leave
`NEXT_PUBLIC_BASE_PATH` empty when serving from a root domain.

## Automatic commits and pushes

Two ways to keep GitHub in sync:

- **Agent edits.** `.cursor/hooks.json` runs `.cursor/hooks/auto-push.ps1` when each agent turn ends. It commits
  any changes and pushes to `origin`.
- **Manual edits.** Run `npm run autosync` and leave it open. It commits and pushes 15 seconds after your last change.

## Accessibility and performance

- Every chapter is a real, crawlable page with its own title, description and canonical URL; chapter links are
  ordinary links, so middle-click and no-JavaScript navigation still work.
- Semantic landmarks, a skip link, a modal dialog for case studies (Esc to close, focus returned), ARIA states on
  toggles, tabs and filters, `aria-current` in the chapter dock, and visible focus rings. The 3D layer is decorative
  and hidden from assistive technology.
- `prefers-reduced-motion` turns off the intro, smooth scrolling, the chapter fly-through and the ring animation.
- The 3D scene is code-split and loaded client-side. Phones get lighter geometry, fewer particles and no bloom.
- `scripts/flatten-prefetch.mjs` runs after `next build` and copies the exported route-prefetch files to the flat
  names the router requests, so prefetching works on static hosts.
- The custom cursor only runs on fine pointers.
- The site is fully static, so it can be served from any CDN. JSON-LD `Person` schema, Open Graph image, sitemap and
  robots files are generated at build time.

## Credits

- The ring, particles and project diagrams are generated in code; no third-party images are used.
- Simplex noise in the shaders is based on the Ashima Arts / Stefan Gustavson implementation (MIT licence).
- Fonts are from Google Fonts under the SIL Open Font License.
