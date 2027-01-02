import { rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// Remove stale build output (renamed or deleted components and icons)
// so dist and the published package only contain current sources.
await rm(fileURLToPath(new URL("../dist/", import.meta.url)), {
  recursive: true,
  force: true,
});
