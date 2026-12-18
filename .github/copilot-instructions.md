# Copilot Instructions

Vue 3 + Vite + TypeScript app (pnpm, Node `^20.19.0 || >=22.12.0`). Currently a near-bare `create-vue` scaffold: `src/main.ts` mounts `src/App.vue` onto `#app` in `index.html`.

## Commands

- `./scripts/install.sh` (or `mise run install`) – installs Node/pnpm pinned in `mise.toml`, runs `pnpm install --frozen-lockfile`, and installs Playwright browsers
- `pnpm dev` – Vite dev server
- `pnpm build` – runs `type-check` (`vue-tsc --build`) in parallel with `build-only` (`vite build`)
- `pnpm type-check` – type-check only (use `vue-tsc`, not `tsc`, so `.vue` imports are typed)
- `pnpm test:unit` – Vitest (watch mode by default; use `pnpm test:unit --run` for one-shot)
  - Single file: `pnpm test:unit --run src/__tests__/App.spec.ts`
  - Single test: `pnpm test:unit --run -t "mounts renders properly"`
- `pnpm test:e2e` – Playwright (`npx playwright install` first; build first on CI). Single: `pnpm test:e2e e2e/vue.spec.ts`
- No linter/formatter is configured.

## Architecture / conventions

- Unit tests live in `src/__tests__/*.spec.ts`, using Vitest + jsdom + `@vue/test-utils` (`mount`). E2E specs live in `e2e/` and have their own `tsconfig.json`.
- Path alias `@` → `src` (defined in `vite.config.ts`).
- TypeScript is split across `tsconfig.app.json`, `tsconfig.node.json`, `tsconfig.vitest.json`, referenced from `tsconfig.json`.
- Root `main.js` / `main.scss` hold a Bootstrap + Font Awesome setup (`bootstrap`, `@fortawesome/fontawesome-free`) that is not yet wired into `src/main.ts` and whose packages are not in `package.json`; add the dependencies before importing them.
- Code style in config files uses tabs and double quotes (`vite.config.ts`, `main.js`); the Vue/test scaffold files use 2-space indent.
- `.fallow/` is tooling cache; don't edit.
