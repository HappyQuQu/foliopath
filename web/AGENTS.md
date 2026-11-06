# FolioPath Web Instructions

These instructions apply to `web/` in addition to the repository-level
`AGENTS.md`.

## Production UI and delivery gate

- `web/` is the production React UI. Follow
  [the frontend architecture](../docs/architecture/frontend.md) and the accepted
  requirement and Gate for the affected slice.
- New product routes, behaviors, and states require the corresponding Backend Ready
  evidence. Keep one API contract and use reviewed domain adapters for production
  behavior. Keep disposable prototypes outside the production import graph; stable
  Storybook stories render production components.

## API boundary

- `src/lib/api/generated/schema.ts` is generated from `api/openapi.yaml`. Never
  edit it directly; run `make generate` from the repository root.
- `src/lib/api/client.ts` is the only raw `openapi-fetch` client. Do not call
  `fetch` or import `openapi-fetch` elsewhere.
- Product code must consume reviewed domain adapters built under `src/lib/api`;
  features must not import generated types or the raw client directly.
- CSRF, error mapping, query keys, invalidation, retries, and URL codecs each
  require one canonical owner. Do not reimplement them per feature.

## Components and styles

- Shared primitives belong in `src/components/ui`; cross-feature workflows
  belong in `src/components/patterns`. Add a reviewed variant instead of
  creating a near-duplicate component.
- Design tokens and themes live in `src/styles/tokens.css` and `src/styles/themes.css`.
  Reuse them across features for spacing, color, radius, motion, and z-index.
- Preserve semantic controls, DOM order, visible focus, keyboard operation,
  reduced motion, and bounded/virtualized large collections.

## Verification

- Use the root `.node-version` and the npm version recorded in `package.json`.
- From `web/`, use `npm ci` to install, then run the relevant checks such as
  `npm run generate:check`, `npm run check:types`, `npm test`, and `npm run test:e2e`.
  Follow the root rules for local-only tests and report unavailable checks.
- For layout changes, verify the breakpoints required by the root instructions,
  including at least 1920px, and check affected Storybook states where present.
- Do not bypass peer dependency or audit failures with `--force` or
  `--legacy-peer-deps`.
