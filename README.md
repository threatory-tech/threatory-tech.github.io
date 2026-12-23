# Threatory Technologies website

The company landing page, served at <https://threatory.io/> (GitHub Pages, custom domain set by `public/CNAME`).

Built with Next.js (static export), Tailwind CSS, Motion and Lenis. Every push to `main` builds the site, runs the checks and publishes it to GitHub Pages.

## Working on it

```sh
pnpm install
pnpm dev     # http://localhost:3000
pnpm test    # builds the static site into out/ and checks it
```

## Changing content

All copy lives in [`lib/content.ts`](lib/content.ts):

- **Add a service:** add an entry to `services`. It gets its own panel automatically.
- **Contact email:** `site.email` (`engagements@threatory.io`).
- **Research page (`/research/`):** `threats` and `reading` in `lib/content.ts`. Each source has a title, publisher, year, one-line note and URL; links open in a new tab.
- **CQSafe steps, approach steps, principles:** the arrays of the same names.

The logo in `components/logo.tsx` and `app/icon.svg` is a placeholder until a real one exists.
