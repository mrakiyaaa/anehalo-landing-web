# Chalk landing page

The website for [Chalk](https://github.com/mrakiyaaa/anehalo), a Windows app for notes and diagrams. A static Next.js export, deployed by Vercel from `master`.

## Where things are

- `src/config/product.ts`: name, version, download link and other product facts.
- `src/content/`: the steps, features, shortcuts, download steps and questions the page shows.
- `src/styles/tokens.css`: colors of the two themes, Whiteboard (light, default) and Blackboard (dark).
- `src/theme/`: choosing, remembering and applying the theme before first paint.
- `src/components/`: one component per section, plus the shared pieces.

## Commands

```bash
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm test           # unit and component tests
npm run test:e2e   # builds, then tests the static export in Chromium (npx playwright install chromium)
npm run build      # writes out/
```

Logos, icons and `og.png` are drawn from the app repo's `branding/` folder: `node scripts/generate-brand-assets.mjs [path]`.
