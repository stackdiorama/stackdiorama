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
const outfile = join(cacheDir, `stackdiorama-brand-lyrics-${process.pid}.mjs`);
buildSync({
  stdin: {
    contents: [
      'export { DeviceFrame } from "./src/DeviceFrame.tsx";',
      'export { HeroCanvasLogo } from "./src/HeroCanvasLogo.tsx";',
      'export { Lyrics } from "./src/Lyrics.tsx";',
    ].join("\n"),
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
const { DeviceFrame, HeroCanvasLogo, Lyrics } = await import(
  pathToFileURL(outfile).href
);

const heroSource = readFileSync(
  new URL("../src/HeroCanvasLogo.tsx", import.meta.url),
  "utf8",
);

const paths = [
  "m711 565-86-49-87 49 36 25-219 126-218-124 33-23-88-50-80 42-2 66 355 200 355-201Z",
  "m711 386-89-50-89 51 46 28-226 128-222-127 44-28-88-50-86 48-1 63 78 50 276 154 356-204Z",
  "M360 0 162 110l-1 57 52 29 146-82 207 122-211 123L49 180 0 208l2 60 351 201 358-205v-60Z",
  "m214 256 88 52 54-29 54 29 90-51-142-82Z",
];

describe("original brandmark and lyrics", () => {
  it("HeroCanvasLogo draws the exact brandmark paths, never bars", () => {
    for (const path of paths) assert.ok(heroSource.includes(path), path);
    assert.match(heroSource, /new Path2D\(path\)/);
    assert.match(heroSource, /from: 0\.08/);
    assert.match(heroSource, /from: 0\.38/);
    assert.match(heroSource, /from: 0\.66/);
    assert.doesNotMatch(heroSource, /barBase|roundRect/);
    const html = renderToStaticMarkup(React.createElement(HeroCanvasLogo));
    assert.match(html, /<canvas[^>]*width="560" height="620"/);
  });

  it("DeviceFrame chin mark keeps all four original paths in order", () => {
    const html = renderToStaticMarkup(
      React.createElement(DeviceFrame, { variant: "imac" }, "Screen"),
    );
    const found = paths.map((path) => html.indexOf(path));
    assert.ok(found.every((index) => index >= 0), found.join(","));
    assert.deepEqual([...found].sort((a, b) => a - b), found);
  });

  it("Lyrics keeps unsung opacity, own line-height and karaoke weight", () => {
    const html = renderToStaticMarkup(
      React.createElement(Lyrics, {
        lines: [
          { time: 0, end: 4, text: "First line here" },
          { time: null, text: "Unsung line" },
          { time: 8, end: 12, text: "Later line" },
        ],
        currentTime: 2,
      }),
    );
    assert.match(html, /is-unsung opacity-\[0\.42\]/);
    assert.match(html, /line-height:1\.640625rem/);
    assert.match(html, /font-weight:800/);
    assert.doesNotMatch(html, /text-shadow/);
    const past = renderToStaticMarkup(
      React.createElement(Lyrics, {
        lines: [
          { time: null, text: "Unsung line" },
          { time: 0, end: 4, text: "Sung line" },
        ],
        currentTime: 2,
      }),
    );
    assert.match(past, /is-unsung opacity-\[0\.42\]/);
    assert.doesNotMatch(past, /is-past/);
    assert.match(past, /line-height:1\.5rem/);
  });

  it("Lyrics active line is the latest cue at or before now", () => {
    const html = renderToStaticMarkup(
      React.createElement(Lyrics, {
        lines: [
          { time: 0, text: "First" },
          { time: 30, text: "Future" },
          { time: 5, text: "Out of order" },
        ],
        currentTime: 10,
      }),
    );
    assert.match(html, /is-active[^>]*aria-current="true">[\s\S]*?>0:05</);
  });
});
