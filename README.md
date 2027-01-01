# Personal portfolio

The source of [youssifhegab.com](https://youssifhegab.com), in English and Arabic. Built with Next.js and TypeScript.

The reasons behind the main choices are in [docs/decisions.md](docs/decisions.md).

## Run it

Needs Node 26. With nvm, run `nvm use` first.

```bash
yarn
yarn dev
```

## Check it

```bash
yarn lint
yarn typecheck
yarn build && yarn test
```

The tests run in your installed Chrome, against the production build. CI runs the same checks on every push.

## Update it

- **Text:** `src/content/en.ts` and `src/content/ar.ts`. TypeScript reports anything missing from either.
- **Résumé:** replace `public/youssif-hegab-resume.pdf`.
- **Colours and sizes:** `src/app/[lang]/globals.css`.
