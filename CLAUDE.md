# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

`@tatielirb/rubber-duck-dressup` is a React component library that dresses up a rubber duck with 50+ SVG accessories, lets the user pick its color and saves it as a PNG. The same repo also contains the standalone demo site ("Vestir o Pato" / Rubber Duck Dress-Up), which is served by the portfolio under `/rubber-duck-dress-up/` through Vercel rewrites.

- Package: `@tatielirb/rubber-duck-dressup` (published manually to npm)
- Site: https://www.tatielirb.com.br/rubber-duck-dress-up
- Consumer: the portfolio repo (`tatielirb.github.io`) depends on this package.
- License: PolyForm Noncommercial 1.0.0 (see `LICENSE`). Do not change it unless asked.

## Stack

React 19, TypeScript, Vite, Tailwind CSS v4, Radix UI, class-variance-authority, react-i18next, Vitest + Testing Library.

## Commands

```bash
npm run dev          # demo site (Vite)
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
npm test             # vitest run
npm run build        # typecheck + demo site build
npm run build:lib    # library bundle -> dist-lib/
```

`npm publish` runs `prepublishOnly` (typecheck, tests, `build:lib`). Always run typecheck, lint and tests before saying a task is done.

## Layout

- `src/index.ts`: public API of the library. Anything exported here is a contract with consumers.
- `src/components/`: `DressUpDuck` (full widget), `DressDuck` (the SVG), `SaveImage`, `AccessoryTile`, header/footer pieces used only by the demo site.
- `src/components/accessories/`: one file per accessory SVG.
- `src/lib/exportImage.ts`: PNG export (formats, viewBox, theme background).
- `src/duck-lib.css`: design tokens and styles shipped to consumers as `style.css`.
- `src/index.css`, `src/App.tsx`, `src/main.tsx`: demo site only, not part of the package.
- `src/locales/{pt,en,es}.json`: translations. Every new string needs all three.
- `vite.lib.config.ts` builds the package; `vite.config.ts` builds the site and injects `__PACKAGE_VERSION__`.

## Conventions

- Every source file starts with `// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.`
- User-facing text goes through i18n (pt, en, es). Never hardcode strings in components.
- Keep the library free of demo-site code: nothing in `src/index.ts` may import `App`, `Header` or `FooterDuck`.
- New accessories must work on dark and light themes and fit inside `exportViewBox` in `exportImage.ts`.
- Animations must respect `prefers-reduced-motion`.
- Add or update tests in `src/test/` for behavior changes.

## Gotchas

- Radix Popover content uses `position: fixed` inside the portaled `.rdd` container. An ancestor with `transform` (for example the portfolio `.reveal` animation) becomes its containing block and displaces the menu. Do not add transforms around the widget.
- The PNG export cannot use CSS `filter`; the accessory rim is recreated as an SVG filter (`addRim`).
- `public/favicon.svg` must stay identical to the portfolio duck (`tatielirb.github.io/public/duck.svg`, minus fixed width/height).

## Release flow

1. Bump `version` in `package.json` and `package-lock.json` (`npm version X.Y.Z --no-git-tag-version`).
2. PR to `main`, then tag `vX.Y.Z`. The tag workflow (`deploy-release.yml`) moves the `release` branch, which is production for the site.
3. Publish to npm manually: `npm login`, then `npm publish --access public`.
4. In the portfolio, bump the `@tatielirb/rubber-duck-dressup` dependency.

## Working rules (from the owner's global setup)

- Branch names and commit messages in English; commit format `type: message` (for example `feat: ...`, `fix: ...`).
- Do not create branches, commit, push, open PRs, tag, release or deploy unless explicitly asked. Suggest branch names and commit messages instead.
- PR descriptions follow `.github/pull_request_template.md`.
- No AI attribution anywhere: no `Co-Authored-By: Claude`, no "Generated with Claude Code" or similar in commit messages, PR descriptions, source files, docs or changelogs.
- Comments: avoid them. Write one only for something that really matters (a non-obvious why, a constraint, a workaround). The license header in source files is the exception and stays.
