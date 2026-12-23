# Chris Chiu — Portfolio

Personal portfolio of **Chris Chiu, Principal AI/ML Engineer** (Apple · Google DeepMind · Google Brain).

**Concept: “Signal → Meaning.”** Chris's career is about machines that listen, speak and reason, so the whole
site is built around a living, audio-reactive 3D object:

- **The orb.** A real-time WebGL scene behind the page: an iridescent sphere whose surface is displaced by GLSL
  noise, wrapped in an eight-band particle “spectrum”, with bloom. It moves through the page as you scroll, settling
  into open space beside each section.
- **Talk to the orb.** Visitors can switch on their microphone and the orb and spectrum react to their voice. Audio is
  analysed locally with the Web Audio API and is never recorded or sent. Without the mic, a synthetic speech-like
  signal keeps it breathing.
- **Explore in 3D.** An immersive mode inspired by [pietecx.net](https://www.pietecx.net/): the camera pulls back, the
  sections become nodes orbiting the orb, and each opens a summary card that links into the full section. Keyboard
  arrows cycle nodes, Esc returns to the classic view, and `/#explore` deep-links into it.
- **Classic portfolio.** A recruiter-friendly single page in frosted-glass panels: a bento overview with the résumé's
  figures (About), a career band chart and scroll-drawn timeline (Experience), filterable 3D-tilt case cards with
  procedural diagrams and a case-study modal (Work), an interactive signal chain (Expertise), Education and Contact.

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
| Explore-mode cards | `SPOTS` in `src/components/sections/Explore.tsx` |
| Orb position per section | `TARGETS` in `src/components/three/Scene.tsx` |
| Orb look | `src/components/three/shaders.ts` |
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

- Semantic landmarks, a skip link, modal dialogs for Explore mode and case studies (Esc to close, focus returned),
  ARIA states on toggles, tabs and filters, and visible focus rings. The 3D layer is decorative and hidden from
  assistive technology outside Explore mode.
- `prefers-reduced-motion` turns off the intro, smooth scrolling and the orb animation (the scene renders on demand).
- The 3D scene is code-split and loaded client-side. Phones get lighter geometry, fewer particles and no bloom, and
  the orb recedes behind content sections so text stays readable.
- The custom cursor only runs on fine pointers.
- The site is fully static, so it can be served from any CDN. JSON-LD `Person` schema, Open Graph image, sitemap and
  robots files are generated at build time.

## Credits

- The orb, particles and project diagrams are generated in code; no third-party images are used.
- Simplex noise in the shaders is based on the Ashima Arts / Stefan Gustavson implementation (MIT licence).
- Fonts are from Google Fonts under the SIL Open Font License.
