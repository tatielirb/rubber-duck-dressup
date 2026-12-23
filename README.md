# Rubber Duck Dress-Up

An interactive rubber duck you can dress up with 50+ accessories (head, face, neck and extras).
Each visit starts with a random outfit. Available in Portuguese, English and Spanish, with dark and light themes.

Born from the dress-up duck of my portfolio.

## Stack

React 19, TypeScript, Vite, Tailwind CSS v4, react-i18next, Radix UI, Vitest + Testing Library.

## Scripts

```bash
npm install
npm run dev        # development server
npm run build      # type-check and production build
npm run preview    # preview the build
npm run lint
npm run typecheck
npm test
```

## Structure

- `src/components/DressDuck.tsx`: the duck SVG (three-quarter view, no legs).
- `src/components/DuckAccessories.tsx`: every accessory, as SVG, grouped by slot.
- `src/components/DressUpDuck.tsx`: tabs, chips, random outfit (kept in `sessionStorage`), quack and hop.
- `src/locales/{pt,en,es}.json`: texts and accessory names.
- `src/index.css`: theme tokens (same palette as the portfolio).

## Adding an accessory

Add an entry to `accessories` in `DuckAccessories.tsx` (id, slot, art) and its name under `dress.items` in the
three locale files. The random outfit and the tests pick it up automatically.

## Releases

Pushing a tag like `v1.0.0` runs `.github/workflows/release.yml`, which builds a changelog from the labels of the merged
pull requests (`feature`, `fix`, `hotfix`, `tests`, `refactor`, `documentation`, `chore`, `ci`) and creates the GitHub release.
The workflow needs a repository secret named `GH_SECRET_TATI` (a token with permission to write releases).

## Hosting under a subpath

The app is built to be served at `/rubber-duck-dress-up/` (`base` in `vite.config.ts`), because it is exposed on the
portfolio domain through a Vercel rewrite. `vercel.json` maps `/rubber-duck-dress-up/*` back to `/*`, so the
standalone deployment keeps working too. In development the app is at `http://localhost:5173/rubber-duck-dress-up/`.
