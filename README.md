# Chris Chiu — Portfolio

Personal portfolio of **Chris Chiu, Principal AI/ML Engineer** (Apple · Google DeepMind · Google Brain).

**Concept: “Signal → Meaning.”** Chris's career is about machines that listen, speak and reason, so the site is
built like a quiet, late-night audio lab:

- **Hero.** A live, speech-like waveform drawn on a canvas. The cursor acts as a microphone and raises the gain of
  the signal nearest to it.
- **The Listening Room.** An immersive mode inspired by [pietecx.net](https://www.pietecx.net/): a cinematic lab
  scene with hotspots on objects (microphone, spectrogram monitors, server rack, bookshelf, headphones), a room tone
  synthesised live in the browser, fullscreen, and a “Classic portfolio” escape hatch.
- **Classic portfolio.** An editorial, recruiter-friendly single page. Each section has its own form: a
  word-by-word scroll statement (About), a career “spectrogram” timeline (Experience), filterable case files with
  procedural diagrams (Work), an interactive signal chain (Expertise), oversized figures (Milestones) and a paper-toned
  academic register (Education).

Palette: ink `#0a0a0b`, paper `#ece6da`, one amber “voice” accent `#ff9d4d`.
Type: Instrument Serif (display), Geist (text), Geist Mono (labels).

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), static export |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Motion | Motion (Framer Motion), Lenis smooth scroll |
| Visuals | Hand-written Canvas 2D (waveform) and SVG (project diagrams). No WebGL dependency, so it stays light. |
| Audio | Web Audio API (synthesised room tone, no audio files) |

## Editing content

**Everything personal lives in one file: [`src/content/profile.ts`](src/content/profile.ts).** That includes name,
contact details, headline, about copy, roles, projects, skills, milestones and education. Edit it and every section
updates.

| To change… | Edit |
| --- | --- |
| Résumé download | Replace `public/resume/Chris-Chiu-Resume.pdf` and `.docx` |
| Room / hero image | Replace `public/images/listening-room.jpg` (16:9). Hotspot positions are percentages in `SPOTS` inside `src/components/sections/ListeningRoom.tsx`. |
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

- Semantic landmarks, a skip link, a focus-trapped dialog for the Listening Room, ARIA states on toggles, tabs and
  accordions, and visible focus rings.
- `prefers-reduced-motion` turns off the intro, smooth scrolling, the canvas animation and the grain.
- The custom cursor only runs on fine pointers. Canvases pause when they are off-screen or the tab is hidden.
- The site is fully static, so it can be served from any CDN. JSON-LD `Person` schema, Open Graph image, sitemap and
  robots files are generated at build time.

## Credits

- The Listening Room image is an original AI-generated asset made for this site.
- Project diagrams and the waveform are drawn in code.
- Fonts are from Google Fonts under the SIL Open Font License.
