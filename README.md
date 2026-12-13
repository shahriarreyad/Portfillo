# Rahat Shahriar Reyad — Portfolio

Personal portfolio of **Rahat Shahriar Reyad**, AI/ML Engineer (NLP & RAG · Computer Vision).
A static React + Vite + TypeScript site in a matte black-and-white editorial style. It has no backend and no database.

Live: https://rahatshahriarreyad.netlify.app

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build at http://localhost:4173
```

## Deploy on Netlify (GitHub → Netlify)

1. Push this folder to GitHub (repository `shahriarreyad/Portfillo`).
2. In Netlify: **Add new site → Import an existing project → GitHub**, and pick the repository.
3. Netlify reads `netlify.toml` automatically. The settings are:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy**. Every later `git push` redeploys the site automatically.
5. To keep the existing address, open **Site configuration → Change site name** and use `rahatshahriarreyad`. If that name is still held by the old site, rename or delete the old site first.

**Contact form:** this uses Netlify Forms, which needs no setup. Submissions appear in Netlify under **Forms → contact**. Turn on email notifications there if you want them.

## Pages and URLs

Each section is its own page with its own URL, so links can be shared and the browser's back and forward buttons work.

| URL | Shows |
|---|---|
| `/` | Short introduction, current roles, headline numbers, key skills and links to every section |
| `/about`, `/skills`, `/experience`, `/education`, `/contact` | One section each |
| `/research` and `/research/graphrag` | Sentinel and Bengali GraphRAG, as two tabs |
| `/projects` and `/projects/<id>` | Project grid; `<id>` (for example `/projects/newslens`) opens that project's detail panel |
| `/metrics` | Table of every result with its test set, plus charts not shown elsewhere |
| `/github` | Live GitHub data |

Routing uses the browser History API (`src/lib/router.tsx`), with no extra dependency. Navigation and page titles come from `src/data/site.ts`. The `[[redirects]]` rule in `netlify.toml` sends every URL to `index.html`, so opening a deep link directly works. Clicking any screenshot opens it full size; use ← and → to move between images and Esc to close.

## Where to edit content

| What | File |
|---|---|
| Name, links, hero stats, about, skills, experience, education | `src/data/profile.ts` |
| Projects (03–12), their screenshots and captions, other projects | `src/data/projects.ts` |
| Section names, order and one-line descriptions | `src/data/site.ts` |
| GitHub fallback snapshot and featured repos | `src/data/githubSnapshot.ts` |
| Research section (SENTINEL, Bengali GraphRAG) | `src/components/Research.tsx` |
| Metrics dashboard | `src/components/Metrics.tsx` |
| Styles (colours, typography, layout) | `src/styles.css` |
| Images and screenshots | `public/images/` |
| Resume PDF | `public/Rahat_Shahriar_Reyad_Resume.pdf` |

## GitHub data

The GitHub section calls the public GitHub REST API from the visitor's browser. Responses are cached in memory and in `sessionStorage` for 30 minutes.

If the API is unreachable or rate-limited (60 requests per hour per IP), the page shows a dated snapshot from `githubSnapshot.ts` and labels it **Snapshot**. To refresh the snapshot, update the values and `SNAPSHOT_DATE` in that file.

## Content accuracy

Every metric shown is sourced from the resume, a project README or an evaluation artifact, and each chart names its source. Research results marked *preliminary* or *prototype* are experiments, not final results. OpenGrid is shown as a concept, because it has no implementation yet.

## Structure

```
public/            static assets (images, resume, favicon, robots, sitemap, Netlify form stub)
src/data/          all site content
src/components/    pages, charts, diagrams, project drawer, image lightbox
src/hooks/         GitHub fetch/cache, in-view and typewriter helpers
src/lib/router.tsx minimal path router
legacy/            previous HTML/CSS portfolio (not part of the build)
```
