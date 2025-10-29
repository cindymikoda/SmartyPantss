# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Quiz API (OpenTDB)

- The app fetches 5 multiple-choice questions from OpenTDB using `src/lib/opentdb.js`.
- Answers are decoded (HTML entities) and shuffled before display.
- You can override the API base URL with a Vite env var:

```
VITE_TRIVIA_API_URL=https://opentdb.com/api.php
```

Notes:

- Vite embeds env vars at build time; do not store secrets here. OpenTDB in this setup requires no API key.
- For deployments, set `VITE_TRIVIA_API_URL` in your hosting provider's build environment if you need a custom proxy/base URL.
