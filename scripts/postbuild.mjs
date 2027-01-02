import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const distDir = fileURLToPath(new URL("../dist/", import.meta.url));

// Source imports are extensionless (bundler moduleResolution, clean in the
// IDE). Emitted files need explicit .js extensions for Node ESM consumers.
async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(js|d\.ts)$/.test(entry.name)) yield full;
  }
}

for await (const file of walk(distDir)) {
  const code = await readFile(file, "utf8");
  const fixed = code.replace(
    /((?:from|import)\s*["'])(\.{1,2}\/[^"']+?)(["'])/g,
    (match, pre, spec, post) =>
      /\.(js|json|css)$/.test(spec) ? match : `${pre}${spec}.js${post}`,
  );
  if (fixed !== code) await writeFile(file, fixed);
}

// Lowercase icon aliases (@stackdio/stackdiorama/Icons/visa) are generated
// here so src only carries the real .tsx component, no re-export .ts files.
function kebab(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

const iconsDir = path.join(distDir, "Icons");
for (const entry of await readdir(iconsDir)) {
  if (!entry.endsWith("Icon.js")) continue;
  const component = entry.slice(0, -3);
  const slug = kebab(component.slice(0, -4));
  const declaration = await readFile(
    path.join(iconsDir, `${component}.d.ts`),
    "utf8",
  );
  const propsType = declaration.includes(`${component}Props`)
    ? `\nexport type { ${component}Props } from "./${component}.js";\n`
    : "\n";
  await writeFile(
    path.join(iconsDir, `${slug}.js`),
    `export { ${component}, default } from "./${component}.js";\n`,
  );
  await writeFile(
    path.join(iconsDir, `${slug}.d.ts`),
    `export { ${component}, default } from "./${component}.js";${propsType}`,
  );
}
