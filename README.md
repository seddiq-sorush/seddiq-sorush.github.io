# seddiq-sorush.github.io

Personal site of Seddiq Sorush, Lead Software Engineer. Astro 6, no UI framework, about 1 KB of JavaScript.

## Develop

Requires Node 22.12+ (CI uses Node 24).

```sh
npm install
npm run dev        # http://localhost:4321
npm run check      # type-check
npm run build      # static site in dist/
```

## Where things live

| What | File |
| --- | --- |
| Name, headline, links, availability | `src/content/profile.ts` |
| Career history (timeline + /resume) | `src/content/experience.yaml` |
| Case studies | `src/content/work/*.mdx` |
| Skills tiers (home) and résumé skills | `src/content/skills.ts` |
| "Now" block | `src/content/now.ts` |
| Blog posts | `src/content/post/*.mdx` |
| Design tokens (color, type, spacing) | `src/styles/tokens.css` |
| Résumé PDF (served at /resume.pdf) | `public/resume.pdf` |

Search the repo for `TODO(Sid)` to find facts still to fill in.

## Scripts

- `npm run og:image` re-renders `public/og.png` and `public/apple-touch-icon.png` from `profile.ts` using a local Chrome/Brave/Edge.
- `npm run resume:pdf` prints `/resume` to `resume-generated.pdf` (start `npm run preview` first). Review it before copying it over `public/resume.pdf`.

## CI/CD

`.github/workflows/deploy.yml` runs on every push and pull request: type check, build, an offline internal-link check (lychee), and Lighthouse CI against the budgets in `lighthouserc.json`. Pushes to `main` that pass are deployed to GitHub Pages with `withastro/action`. External links are checked weekly by `external-links.yml`.
