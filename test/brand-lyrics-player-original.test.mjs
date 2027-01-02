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
const outfile = join(cacheDir, `stackdiorama-brand-lyrics-player-${process.pid}.mjs`);
buildSync({
  stdin: {
    contents:
      'export { Brandmark } from "./src/Foundations.tsx";' +
      'export { Lyrics } from "./src/Lyrics.tsx";' +
      'export { Player } from "./src/Player.tsx";',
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
const { Brandmark, Lyrics, Player } = await import(pathToFileURL(outfile).href);

describe("brand, original lyrics and original player", () => {
  it("Brandmark renders the original geometric paths, never flat bars", () => {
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

  it("custom Brandmark colors never change the original geometry", () => {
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

  it("DeviceFrame fallback mark includes the original center diamond", () => {
    const source = readFileSync(new URL("../src/DeviceFrame.tsx", import.meta.url), "utf8");
    assert.match(source, /viewBox="0 0 712 828"/);
    assert.match(source, /d="m214 256 88 52 54-29 54 29 90-51-142-82Z"/);
  });

  it("Lyrics renders original lines, romaji, times and unsung lines exactly", () => {
    const html = renderToStaticMarkup(
      React.createElement(Lyrics, {
        lines: [
          { time: 0, end: 1.34, text: "\u884c\u304f\u305e\uff01", romaji: "Iku zo!" },
          { time: 1.34, end: 2.46, text: "\u91cd\u3044\u4f53\u3092\u5f15\u304d\u305a\u3063\u3066", romaji: "Omoi karada wo hikizutte" },
          { time: null, text: "unsung line", romaji: "unsung" },
        ],
        currentTime: 1.5,
      }),
    );
    assert.match(html, /\u884c\u304f\u305e\uff01/);
    assert.match(html, /Iku/);
    assert.match(html, /Omoi/);
    assert.match(html, /hikizutte/);
    assert.match(html, />0:00</);
    assert.match(html, />0:01</);
    assert.match(html, /is-unsung/);
    assert.match(html, /aria-current="true"/);
  });

  it("Lyrics ignores a non-finite or non-positive numeric size", () => {
    for (const size of [Number.NaN, 0, -4]) {
      const html = renderToStaticMarkup(
        React.createElement(Lyrics, { lines: ["line"], size }),
      );
      assert.doesNotMatch(html, /NaN|font-size:-/);
    }
  });

  it("Player shows a numeric track duration before audio metadata loads", () => {
    const html = renderToStaticMarkup(
      React.createElement(Player, {
        variant: "full",
        tracks: [{ title: "Kawaranai Rizumu", artist: "ORU", duration: 226, src: "kawaranai-rizumu.ogg" }],
      }),
    );
    assert.match(html, />3:46</);
    assert.match(html, /width:4rem;height:4rem/);
    assert.match(html, /background:var\(--stackdiorama-coral, #FF5A5F\)/);
  });

  it("Foundations audio copy matches the reconverted 72 kbps Opus file", () => {
    const source = readFileSync(new URL("../src/Foundations.tsx", import.meta.url), "utf8");
    assert.match(source, /3:46, OGG Opus, 72 kbps, kawaranai-rizumu\.ogg/);
    assert.doesNotMatch(source, /112 ?kbps/);
  });
});
