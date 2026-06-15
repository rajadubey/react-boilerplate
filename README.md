# ReactJS Boilerplate

TanStack Start (SPA mode) + React 19 + React Query + Zustand + Tailwind 4 + Biome.

## Getting started

```bash
yarn install
yarn dev
```

The dev server runs on [http://localhost:6070](http://localhost:6070).

## Commands

| Command | Description |
| --- | --- |
| `yarn dev` | Dev server on port 6070 |
| `yarn build` | Production build |
| `yarn preview` | Preview the production build |
| `yarn test` | Run tests with Vitest |
| `yarn generate-routes` | Regenerate `src/routeTree.gen.ts` (also runs on dev/build) |
| `npx tsc --noEmit` | Type-check |
| `npx biome check --write <path>` | Lint + format |

## Linting & formatting

[Biome](https://biomejs.dev/) handles linting and formatting (tabs, double quotes). Format-on-save is configured for VS Code, and a husky + lint-staged pre-commit hook formats staged files automatically.

## Project structure

- `src/routes/` — thin route files mapping URLs to containers (file-based routing via TanStack Router)
- `src/containers/` — data fetching and state, composing presentational components
- `src/components/` — atomic design: `atoms/`, `molecules/`, `organisms/`
- `src/apis/` — API functions and React Query mutation hooks
- `src/libs/query/` — query client and query hooks
- `src/store/` — Zustand stores for global client state
- `src/types/`, `src/utils/`, `src/constants.ts`, `src/config.ts`

Architecture and style conventions are documented in [CLAUDE.md](CLAUDE.md).
