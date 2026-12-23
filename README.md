# Chung-Cheng (Chris) Chiu — Portfolio

Engineering portfolio of **Chung-Cheng (Chris) Chiu, Principal AI/ML Engineer · Foundation Models & Distributed
Systems**, written for engineering directors, researchers and technical recruiters.

**Format: a book in chapters.** Instead of one long page, the site reads in order, one chapter per page:

- **Prologue** (`/`): the introduction and the first project above the fold, then the table of contents.
- **Chapters 01–04**: four featured projects. Each has one engineering question, my contribution, a result or
  trade-off, an original inline-SVG diagram (the Gemini chapter has an interactive, clearly illustrative evidence
  slider), an expandable “Go deeper” explanation and descriptive source links.
- **05 Notes, 06 Career, 07 Research and inventions, 08 Education, 09 Contact.**
- A progress bar, previous/next page turns, a Contents menu and the ← / → keys move through the book.

**Look:** a real-time WebGL neural network (layers of nodes and connections, with a forward pass sweeping through) sits behind every page and moves to a new resting place for each chapter. Visitors
can opt in to “try it with your voice” (the microphone is analysed locally, never recorded or sent). **Explore in 3D** turns
the chapters into nodes orbiting the network; `/#explore` deep-links into it.

Palette: ink `#05060a`, paper `#edf0f7`, with a spectral cyan → violet → pink accent (`#67e8f9`, `#a78bfa`, `#f0abfc`).
Type: Geist (display and text), Geist Mono (labels).

**Content rules:** no private contact details (LinkedIn only), no résumé download unless a public file is supplied
(`person.resume`), personal responsibilities and internal results come from the résumé, and public links are used only
for authorship, team credit or technical context. `showWorkstreamMetric` withholds the Apple workstream metric.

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

**Everything lives in one file: [`src/content/profile.ts`](src/content/profile.ts)**: introduction, projects,
notes, roles, research, inventions, education and the chapter order. Edit it and every page updates.

| To change… | Edit |
| --- | --- |
| Chapter order and titles | `chapters` in `profile.ts` |
| Project diagrams | `src/components/story/Diagrams.tsx` |
| Network position per chapter type | `TARGETS` in `src/components/three/Scene.tsx` |
| Network look | `src/components/three/shaders.ts` |
| Colours / fonts | `src/app/globals.css` (`@theme`) and `src/app/layout.tsx` |
| SEO metadata | `site` in `profile.ts`, plus `src/app/layout.tsx` |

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

- Semantic landmarks, a skip link, a modal dialog for Explore mode (Esc to close, focus returned), native `<details>` for the expandable explanations,
  ARIA states on toggles, tabs and filters, and visible focus rings. The 3D layer is decorative and hidden from
  assistive technology outside Explore mode.
- `prefers-reduced-motion` turns off the intro, smooth scrolling and the network animation (the scene renders on demand).
- The 3D scene is code-split and loaded client-side. Phones get lighter geometry, fewer particles and no bloom, and
  the network recedes behind content so text stays readable. Diagrams are inline SVG with titles and descriptions.
- The custom cursor only runs on fine pointers.
- The site is fully static, so it can be served from any CDN. JSON-LD `Person` schema, Open Graph image, sitemap and
  robots files are generated at build time.

## Credits

- The network, particles and project diagrams are generated in code; no third-party images are used.
- Simplex noise in the shaders is based on the Ashima Arts / Stefan Gustavson implementation (MIT licence).
- Fonts are from Google Fonts under the SIL Open Font License.
