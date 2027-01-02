---
name: stackdiorama
description: Stackdiorama React UI package standards, usage, build, deployment, npm publish, and icon tree-shaking.
---

# Stackdiorama

Stackdiorama is the Stackdio UI component package for React.
Package: `@stackdio/stackdiorama`. License: MIT.
Repository: https://github.com/stackdiorama/stackdiorama (library only)
Docs repository: https://github.com/stackdiorama/stackdiorama.github.io
Pages: https://stackdiorama.github.io/

## Coding standard

- English code, comments, and documentation only. No non-ASCII in source.
- TypeScript strict, React function components, per-file default export plus named exports from the package root.
- One component per file: `src/Button.tsx`,
  `src/Orbit.tsx`. Each emits its own `.d.ts`.
- One icon per file: `src/PlayIcon.tsx`. Each emits its own `.d.ts`.
- Small radius, clean modern design. Brand colors: coral `#FF5A5F`,
  orange `#FF8A47`, gold `#FFC145`, teal `#147A6B`, slate `#282D35`.
- Accessible by default: labels, focus-visible, reduced-motion support.
- ESLint flat config in `eslint.config.mjs`. Lint must pass.

## Usage

```bash
npm install @stackdio/stackdiorama
```

```tsx
import "@stackdio/stackdiorama/styles.css";
// Tailwind CSS v4 alternative: @import "@stackdio/stackdiorama/tailwind.css"; in CSS
import Button from "@stackdio/stackdiorama/Button";
import { Orbit } from "@stackdio/stackdiorama";
import PlayIcon from "@stackdio/stackdiorama/Icons/PlayIcon";
```

## Icon tree-shaking

- Never export all icons from `src/index.ts` or the main bundle.
- Import icons per file only: `@stackdio/stackdiorama/Icons/PlayIcon`.
- Keep `sideEffects: ["**/*.css"]` and per-icon `exports` subpaths.
- Only icons actually imported may enter a consumer bundle.

## Compile and build

```bash
npm ci
npm run lint
npm test        # Mocha unit tests, builds first
npm run build   # tsc declarations + dist/styles.css
npm pack --dry-run
```

Build output is `dist/` with per-component and per-icon `.js` + `.d.ts`.
The npm tarball contains only `dist`, `README.md`, and `LICENSE`
(`files` in `package.json`); `pages/` docs content never ships to npm.

## Deployment

Documentation is the separate `stackdiorama/stackdiorama.github.io`
repository: React docs rendered with this package itself, slug-based per
component, install only on Overview and /install/, install commands
package-only. This library repository ships no docs or Pages content.
`.github/workflows/ci.yml` runs lint, Mocha tests, build, and pack check.

## npm publish

Publish only with explicit owner approval, from a clean verified tree:

```bash
npm version patch
npm publish --access public
```

Or publish a GitHub Release to run `.github/workflows/publish.yml`
(requires the `NPM_TOKEN` secret and `@stackdio` scope access).
After publishing, verify a fresh install from npm and update README/Pages
notes that say the first publish is pending.

