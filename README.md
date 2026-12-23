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
