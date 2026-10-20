# portfolio-os

Jasmeet Singh's portfolio, built as a desktop you can play with: sticky notes and files you can drag, a dock, and apps in windows. On phones it turns into a home screen with widgets.

- **Desktop:** menu bar with live clock and socials, draggable sticky notes (About, Now, Stack), a `kubectl top jasmeet` impact widget, desktop files that open apps on double-click.
- **Apps:** Projects (featured carousel, details, open source), Blog (Hashnode + LinkedIn posts), Experience (timeline + list, education, stack), Terminal (`help`, `kubectl get projects`, `open blog`, `sudo hire jasmeet`), About, Contact.
- **Phone (< 768 px):** home screen with widgets; apps open full screen.
- **Plain view:** `/plain` is a single-column page for anyone who wants the facts in ten seconds.
- **Deep links:** `/#projects`, `/#terminal`, `/#blog` and so on open that app on load.

## Edit content

Every word lives in [`src/content.ts`](src/content.ts). Components only render it.

- Photos: drop files in `public/photos/` and add a `DesktopFile` in `src/components/Desktop.tsx`.
- Resume: put a PDF (without your phone number) in `public/` and set `profile.resume`.

## Run

```bash
npm install
npm run dev     # http://localhost:3000 (builds into .next-dev, so it never clashes with npm run build)
npm run build   # static export in out/
```

## Stack

Next.js 15 (static export) · TypeScript · Tailwind CSS 4 · framer-motion. Icons are drawn in `src/components/icons.tsx`; no third-party artwork.

Live at https://kaffie-1517.github.io. Every push to `main` is linted, built and deployed to GitHub Pages by `.github/workflows/deploy.yml`.
