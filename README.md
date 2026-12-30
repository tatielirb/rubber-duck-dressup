<p align="center">
  <img src="public/favicon.svg" alt="Rubber duck with a code symbol" width="128">
</p>

# Rubber Duck Dress-Up

[![npm version](https://img.shields.io/npm/v/@tatielirb/rubber-duck-dressup)](https://www.npmjs.com/package/@tatielirb/rubber-duck-dressup)
[![license](https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-blue)](LICENSE)

**Live demo:** https://www.tatielirb.com.br/rubber-duck-dress-up · 

**npm:** https://www.npmjs.com/package/@tatielirb/rubber-duck-dressup

```bash
npm install @tatielirb/rubber-duck-dressup
```

An interactive rubber duck you can dress up with 50+ accessories (head, face, neck and extras).
Each visit starts with a random outfit. Available in Portuguese, English and Spanish, with dark and light themes.

Born from the dress-up duck of my portfolio.

## Stack

React 19, TypeScript, Vite, Tailwind CSS v4, Radix UI, Vitest + Testing Library. The site chrome uses react-i18next; the component itself has its own small text layer.

## Use it as a package

The component is published on npm as `@tatielirb/rubber-duck-dressup`.

```bash
npm install @tatielirb/rubber-duck-dressup
```

```tsx
import { DressUpDuck } from '@tatielirb/rubber-duck-dressup'
import '@tatielirb/rubber-duck-dressup/style.css'

export function About() {
  return <DressUpDuck locale="pt" />
}
```

| Prop            | Description                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------- |
| `locale`        | Language of the texts: `pt`, `en` or `es` (`pt-BR`, `en-US`... also work). Default: `en`.   |
| `storagePrefix` | Prefix of the keys kept in the browser (`localStorage` and `sessionStorage`). Default: `duck`. |
| `onEvent` | Called on each user action (`accessory_selected`, `color_changed`, `surprise_clicked`, `outfit_cleared`, `duck_poked`, `image_saved`, `image_save_failed`). The package sends nothing by itself. |
| `className`     | Class added to the root element.                                                            |

Also exported: `DressDuck` (just the duck SVG), `accessories`, `slots`, `duckColors`, `duckColorIds`, and the image
helpers `imageFormats`, `renderDuckPng` and `saveDuckImage`.

**Styles.** `style.css` is already compiled, so the host site does not need Tailwind. Every rule is scoped to the
component's root (`.rdd`), so it does not change the rest of the page.

- **Theme:** dark by default. The light theme is used when an ancestor has the class `light` (for example
  `<html class="light">`) or `data-theme="light"`.
- **Colors:** they are CSS variables on `.rdd` (`--background`, `--card`, `--foreground`, `--primary`, `--border`...).
  Override them from your own CSS to match your site.
- **Font:** the component inherits the font of the page. Set `--duck-heading-font` to use another one for the headings.

**Next.js (App Router).** The package is marked as a client component (`'use client'`), so it can be imported from a
server component. Its data exports (`accessories`, `duckColors`...) are only available on the client side.

**Peer dependencies:** React 19 and React DOM 19.

### Building the package

```bash
npm run build:lib   # writes dist-lib/ (index.js, style.css and the types)
npm pack --dry-run  # shows what would be published
```

Publishing is manual: `npm publish` (the `prepublishOnly` script type-checks, tests and builds first).

## License

Copyright (c) 2026 Tatieli Ramos.

Licensed under the [PolyForm Noncommercial License 1.0.0](LICENSE). You can read, study and use the code for
noncommercial purposes, such as personal projects, learning and research. **Commercial use needs written permission**:
get in touch at https://www.tatielirb.com.br.

The artwork (the SVG accessories and the duck) is part of the code and is covered by the same license.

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
- `src/index.css`: theme tokens (same palette as the portfolio) for the site.
- `src/index.ts`, `src/duck-lib.css` and `vite.lib.config.ts`: the entry, the scoped styles and the build of the npm package.
- `src/lib/text.tsx`: the texts of the component (`pt`, `en`, `es`), independent from the site's i18n.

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
