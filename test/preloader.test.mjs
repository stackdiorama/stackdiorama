import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildSync } from "esbuild";

const root = new URL("../", import.meta.url);
const cacheDir = join(root.pathname, "node_modules", ".cache");
mkdirSync(cacheDir, { recursive: true });
const outfile = join(cacheDir, `stackdiorama-preloader-${process.pid}.mjs`);
buildSync({
  entryPoints: [new URL("src/Preloader.tsx", root).pathname],
  bundle: true,
  format: "esm",
  platform: "node",
  external: ["react"],
  outfile,
  logLevel: "silent",
});
const { Preloader } = await import(pathToFileURL(outfile).href);

describe("Preloader", () => {
  it("renders the original Stackdio mark layers stacking in order", () => {
    const html = renderToStaticMarkup(React.createElement(Preloader));
    assert.match(html, /role="status"/);
    assert.match(html, /aria-label="Loading"/);
    assert.match(html, /position:fixed/);
    assert.equal((html.match(/stackdiorama-preloader__layer/g) ?? []).length, 4);
    for (const fill of ["#ffc145", "#ff8a47", "#ff5a5f"]) {
      assert.ok(html.includes(`fill="${fill}"`), fill);
    }
    assert.match(html, /viewBox="-58 0 828 828"/);
    assert.match(html, /animation-delay:0s/);
    assert.match(html, /animation-delay:0\.224s/);
    assert.match(html, /--stackdiorama-preloader-offset:110px/);
  });

  it("is customizable: mono, label, size, duration, colors, background", () => {
    const html = renderToStaticMarkup(
      React.createElement(Preloader, {
        variant: "mono",
        showLabel: true,
        label: "Stackdio",
        size: 96,
        duration: 2,
        background: "#101216",
        layerColors: ["#111111"],
      }),
    );
    assert.match(html, /aria-label="Stackdio"/);
    assert.ok(html.includes(">Stackdio</span>"));
    assert.match(html, /width="6rem"/);
    assert.match(html, /animation-duration:2s/);
    assert.match(html, /background:#101216/);
    assert.ok(html.includes('fill="#111111"'));
    assert.ok(html.includes('fill="currentColor"'));
  });

  it("ships the stacking keyframes with reduced-motion support", () => {
    const css = readFileSync(new URL("src/styles.css", root), "utf8");
    assert.match(css, /@keyframes stackdiorama-preloader-stack/);
    assert.match(css, /\.stackdiorama-preloader__layer \{[^}]*animation-name: stackdiorama-preloader-stack/);
    assert.match(css, /\.stackdiorama-preloader__layer \{[^}]*animation-iteration-count: infinite;\s*animation-direction: alternate;/);
    assert.match(css, /prefers-reduced-motion: reduce\) \{\s*\.stackdiorama-preloader__layer \{\s*animation: none;/);
  });
});
