<!--
Title: type(scope): lowercase description. E.g.: feat(accessories): add image view mode
Types: feat, fix, test, docs, style, refactor, chore, ci
Before opening: assign someone and add a label (chore, ci, deploy, documentation, feature, fix, hotfix, refactor, tests).
-->

### What problem does this PR solve?

<!-- Context and reason for the change. Link the issue, if any. -->

### What changed?

<!-- Short list of the main changes. -->

-

### Impact

- [ ] Demo site only
- [ ] Library (changes the public API or the published `style.css`)
- [ ] New package version (`package.json` and `package-lock.json`)

### How to test

<!-- Steps to see it working, or "covered by automated tests". -->

1.

### Screenshots or video

<!-- For visual changes: before and after, in dark and light themes. Remove if not applicable. -->

### Checklist

- [ ] `npm run typecheck`, `npm run lint` and `npm test` pass
- [ ] New texts exist in pt, en and es (`src/locales/`)
- [ ] New accessories work in dark and light themes and fit the export area
- [ ] Animations respect `prefers-reduced-motion`
- [ ] `npm run build:lib` passes, if the library changed
- [ ] No breaking change in the API exported by `src/index.ts` (or it is described above)

### Publishing

<!-- If there is a new version: suggested tag (e.g. v1.3.4). After merging, publishing to npm is manual and the portfolio must bump the dependency. Remove if not applicable. -->
