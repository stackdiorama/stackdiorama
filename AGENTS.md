# AGENTS.md

Stackdiorama is the React UI component package for Stackdio, published as
`@stackdio/stackdiorama`.

## Read first

- `.agents/skills/stackdiorama/SKILL.md` - coding standard, usage,
  compile/build, deployment, npm publish, and icon tree-shaking rules.
- `README.md` - public install and usage documentation.

## Rules

- English code and documentation only. No non-ASCII in source.
- One component per file in `src/`, one icon per file in
  `src/`. Per-component and per-icon `.d.ts` output must stay intact.
- Never export all icons from the main entry. Icons are imported per file,
  for example `@stackdio/stackdiorama/Icons/PlayIcon`, so bundles stay light.
- Keep `sideEffects` CSS-only and exports tree-shakeable.
- This repository is the library only: `stackdiorama/stackdiorama`.
  Documentation lives in the separate `stackdiorama/stackdiorama.github.io`
  repository, renders with React using this package itself, slug-based per
  component at https://stackdiorama.github.io/ - never everything in one page.
- Verify before calling work done: `npm run lint`, `npm test`,
  `npm run build`, and `npm pack --dry-run`.
- Do not publish to npm or change the license without explicit owner approval.
  License is MIT.

