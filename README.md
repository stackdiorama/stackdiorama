# Stackdiorama

React UI component library for Stackdio.

```bash
npm install @stackdio/stackdiorama
```

## Imports

Pick one import style per component. Both styles load the same
component; do not import both in the same file.

Per-file import: use this when bundle size matters. Only the
component you import and its own dependencies enter your dependency
graph, so tree-shaking does not have to drop the rest of the library
from the root entry.

```tsx
import Button from "@stackdio/stackdiorama/Button";
```

Root import: use this when you import several components together
and prefer one short import line. The package is tree-shakeable
(`sideEffects` covers CSS only), so a bundler with tree-shaking
still drops the components you do not use.

```tsx
import { Button } from "@stackdio/stackdiorama";
```

Documentation: https://stackdiorama.github.io/

Repository: https://github.com/stackdiorama/stackdiorama

MIT
