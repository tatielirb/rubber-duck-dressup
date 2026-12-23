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
- `src/components/accessories/`: one file per accessory (SVG), grouped by slot folder (`head`, `face`, `neck`, `extra`), plus `shared/` helpers and an `index.ts` that lists them in display order.
- `src/components/DressUpDuck.tsx`: tabs, chips, random outfit (kept in `sessionStorage`), quack and hop.
- `src/locales/{pt,en,es}.json`: texts and accessory names.
- `src/index.css`: theme tokens (same palette as the portfolio).

## Adding an accessory

Create a file in the slot folder under `src/components/accessories/` (see `head/pirate.tsx` for the shape: `id`, `slot`
and `art`), add it to the list in `src/components/accessories/index.ts` (the order there is the order on screen), and add
its name under `dress.items` in the three locale files. The random outfit and the tests pick it up automatically.

## Releases

Pushing a tag like `v1.0.0` runs `.github/workflows/release.yml`, which builds a changelog from the labels of the merged
pull requests (`feature`, `fix`, `hotfix`, `tests`, `refactor`, `documentation`, `chore`, `ci`) and creates the GitHub release.
The workflow needs a repository secret named `GH_SECRET_TATI` (a token with permission to write releases).

## Hosting under a subpath

The app is built to be served at `/rubber-duck-dress-up/` (`base` in `vite.config.ts`), because it is exposed on the
portfolio domain through a Vercel rewrite. `vercel.json` maps `/rubber-duck-dress-up/*` back to `/*`, so the
standalone deployment keeps working too. In development the app is at `http://localhost:5173/rubber-duck-dress-up/`.

## Publishing to production

Production on Vercel is deployed from the `release` branch (the Production Branch in the Vercel project), not from `main`.

- Pull requests and merges into `main` only create preview deployments.
- To publish, create a version tag from an up-to-date `main`, for example `git tag -a v1.1.0 -m "v1.1.0"` and `git push origin v1.1.0`.
- The tag runs two workflows: `release.yml` creates the GitHub release with the changelog, and `deploy-release.yml` moves the `release` branch to the tagged commit, which makes Vercel deploy it to production.
- Never open pull requests into `release` or commit to it. To roll back, point `release` at an older tag.
