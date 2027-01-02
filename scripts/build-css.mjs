import { execFileSync } from "node:child_process";
import { copyFile, mkdir, rm, writeFile } from "node:fs/promises";
// Compile component CSS through Tailwind CSS v4 so theme tokens,
// the dark custom variant and utilities used by components are real
// Tailwind output, not a raw copy. Consumer entry points stay as
// source CSS: tailwind.css (imports Tailwind + @source scans the
// package) and theme.css (@theme tokens for an existing Tailwind app).
await mkdir(new URL("../dist/", import.meta.url), { recursive: true });
const entry = new URL("../dist/.tailwind-entry.css", import.meta.url);
await writeFile(entry, '@import "tailwindcss";\n@import "../src/theme.css";\n@import "../src/styles.css";\n@source "../src";\n');
execFileSync(new URL("../node_modules/.bin/tailwindcss", import.meta.url).pathname,
  ["-i", entry.pathname, "-o", new URL("../dist/styles.css", import.meta.url).pathname, "--minify"],
  { stdio: "inherit" });
for (const name of ["theme.css", "tailwind.css"]) {
  await copyFile(new URL(`../src/${name}`, import.meta.url), new URL(`../dist/${name}`, import.meta.url));
}
await rm(entry, { force: true });
