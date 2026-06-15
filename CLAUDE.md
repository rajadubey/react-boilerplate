# ReactJS Boilerplate

TanStack Start (SPA mode) + React 19 + React Query + Zustand + Tailwind 4 + Biome.

Commands and setup: see [README.md](README.md).

## Architecture rules

- **Routes are thin** (`src/routes/`): a route file only maps a URL to a container. No logic or markup in route files. Route-based code splitting is automatic (built into TanStack Start) — never disable it.
- **Containers** (`src/containers/<Name>Container/<Name>Container.tsx`) hold data fetching and state, and compose presentational components.
- **Components** follow atomic design: `src/components/atoms|molecules|organisms/<Name>/<Name>.tsx`. Presentational only — no data fetching.
- **No barrel files**: never create `index.ts` files that only re-export `.tsx` components. Import directly by file path, e.g. `#/components/atoms/Button/Button`.
- **APIs and mutations live in `src/apis/`** — no exceptions. All HTTP calls go through `apiClient` in `src/apis/client.ts`; React Query mutation hooks are declared next to their API functions (see `src/apis/auth.ts`). Query hooks live in `src/libs/query/`.
- **API failures always show a notification.** The query/mutation caches in `src/libs/query/queryClient.ts` call `notifyError` globally — do not add per-call error toasts or bypass React Query for HTTP calls.
- **Types go in `.d.ts` files** under `src/types/` (ambient declarations), not inline in component files. Shared value-level types (e.g. `User`) live in `src/types/index.ts`.
- **Constants vs config**: static values in `src/constants.ts`; anything read from `import.meta.env` only in `src/config.ts` — never access `import.meta.env` elsewhere.
- **Utilities** in `src/utils/` — one focused module per concern (e.g. `loadScript.ts`, `googleAuth.ts`). Don't grow component files with reusable logic.
- **State**: global client state in Zustand stores under `src/store/*.store.ts`; server state only via React Query.
- Path alias `#/*` maps to `src/*`.
- `src/routeTree.gen.ts` is generated — never edit it.

## Style

- Biome formats with tabs and double quotes; format on save is configured. Run `npx biome check --write` before finishing a change.
- Tailwind utility classes with the theme tokens (`bg-background`, `text-foreground`, `border-border`, …) — no inline styles or new SCSS unless necessary.
