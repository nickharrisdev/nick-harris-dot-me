# nickharris.me

Two separate sites in one [Astro](https://astro.build) project, hosted on Netlify. Merging to `main` deploys.

- `/software`: one-page CV (`src/pages/software.astro`). It prints as a résumé.
- `/music`: posts, shows, and discography. Instagram links to `/links`, so keep that URL.
- `/` redirects to `/music`. Old URLs are redirected in `public/_redirects`.

No analytics, no cookies, and no JavaScript sent to the browser.

## Run it locally

Needs Node 24 (see `.nvmrc`).

```bash
nvm use
npm install
npm run dev
```

Then open http://localhost:4321/music.

## Everyday edits

| To… | Edit |
| --- | --- |
| Add a show | `src/data/shows.yaml`: add an entry at the top |
| Add a release | `src/data/releases.yaml`, and put the cover image in `public/discog-images/` |
| Write a post | Add a `.md` file to `src/content/posts/` (copy an existing one) |
| Change /links | The `links` list at the top of `src/pages/links.astro` |
| Change the CV | `src/pages/software.astro` |

If a show or release has a mistake (a bad date, a missing field), `npm run build` fails and says which entry.

Posts take a `type`: `announcement`, `audio`, `video`, `show notes`, or `note`. Set `draft: true` to see a post locally without publishing it. Add `background: pink` (or a hex code like `"#fdff9e"`) to give a post its own page color; the text switches to black or white automatically so it stays readable. The color names are listed in `src/lib/colors.ts`.

A nightly GitHub Action rebuilds the site so upcoming shows move to past on their own (see `.github/workflows/nightly-rebuild.yml` for setup).
