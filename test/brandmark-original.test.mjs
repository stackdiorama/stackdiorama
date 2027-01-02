import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildSync } from "esbuild";

const root = new URL("../", import.meta.url);
const cacheDir = join(root.pathname, "node_modules", ".cache");
mkdirSync(cacheDir, { recursive: true });
const outfile = join(cacheDir, `stackdiorama-brandmark-${process.pid}.mjs`);
buildSync({
  stdin: {
    contents: 'export { Brandmark } from "./src/Foundations.tsx";',
    resolveDir: root.pathname,
    loader: "ts",
  },
  bundle: true,
  format: "esm",
  platform: "node",
  external: ["react"],
  outfile,
  logLevel: "silent",
});
const { Brandmark } = await import(pathToFileURL(outfile).href);

describe("Brandmark original artwork", () => {
  it("renders the original geometric paths, never flat bars", () => {
    const html = renderToStaticMarkup(
      React.createElement(Brandmark, { size: 64, showWordmark: true }),
    );
    assert.match(html, /viewBox="0 0 712 828"/);
    assert.match(html, /width="3\.4396\d*rem" height="4rem"/);
    assert.match(html, /d="m711 565-86-49-87 49 36 25-219 126-218-124 33-23-88-50-80 42-2 66 355 200 355-201Z"/);
    assert.match(html, /d="m711 386-89-50-89 51 46 28-226 128-222-127 44-28-88-50-86 48-1 63 78 50 276 154 356-204Z"/);
    assert.match(html, /d="M360 0 162 110l-1 57 52 29 146-82 207 122-211 123L49 180 0 208l2 60 351 201 358-205v-60Z"/);
    assert.match(html, /d="m214 256 88 52 54-29 54 29 90-51-142-82Z"/);
    assert.doesNotMatch(html, /<rect/);
    assert.match(html, />Stackdio<\/span>/);
  });

  it("custom colors do not change original geometry", () => {
    const html = renderToStaticMarkup(
      React.createElement(Brandmark, {
        layers: [
          { color: "#111111", x: 0, width: 1 },
          { color: "#222222", y: 0, height: 1 },
          { color: "#333333", radius: 99 },
          { color: "#444444" },
        ],
      }),
    );
    assert.match(html, /fill="#333333" d="m711 565/);
    assert.match(html, /fill="#222222" d="m711 386/);
    assert.match(html, /fill="#111111" d="M360 0/);
    assert.match(html, /fill="#444444" d="m214 256/);
    assert.doesNotMatch(html, /<rect/);
  });
});
