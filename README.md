# pegahheidari.com

The website of Pegah Heidari, built with [Astro](https://astro.build).

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Gets the tools. Needed once. |
| `npm run dev` | Shows the site at http://localhost:4321 while you work on it |
| `npm run build` | Writes the finished site to `dist/` |
| `npm run preview-files` | After a build: copies the site to `preview/` with relative addresses, and lists pages that are linked but not built yet |

## How the site goes online

The site lives at https://pegahheidari.com. Every change on the branch `main` goes online by itself in about a minute. The steps are in `.github/workflows/online.yml`.

- Keep this repository public. If it becomes private, the site goes offline.
- Under Settings, Pages, the source is "GitHub Actions", the custom domain is pegahheidari.com and "Enforce HTTPS" is on.
- Without the custom domain, the site would live in a folder of github.io. The workflow notices this and fits the addresses with `scripts/in-folder.mjs`.

## Where things are

- `src/pages/`: one file for each page. `index.astro` is the home page, `404.astro` is the page for wrong addresses.
- `src/components/`: the parts of the pages.
- `src/layouts/Page.astro`: the frame of every page, with title, description, address and share image.
- `src/data/services.ts`: names, addresses and prices of the services.
- `src/data/site.ts`: menu, LinkedIn and email address.
- `src/design-system/`: colors, fonts, styles and drawings, copied from the design system. Do not change these files.
- `src/styles/site.css`: the few styles that the design system does not have.
- `public/share/`: the share images, 1200 x 630 pixels, one for each page.

## Changes that come often

- **A price:** change it in `src/data/services.ts`.
- **The email address:** fill in `email` in `src/data/site.ts`. Until then the link "Email" opens the contact page.
- **A new recommendation:** add one more `<figure class="rec">` in `src/components/Recommendations.astro`.
- **An article has its own page:** delete its line `post` in `src/components/HomeBlog.astro`. Then the home page links to the article on this site.
- **A new page:** start with the frame in `src/pages/index.astro`. Give the page its own title, description and share image.
- **Work and Blog are ready:** change the short list in `src/pages/404.astro`.
