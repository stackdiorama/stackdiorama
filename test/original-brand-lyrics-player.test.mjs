import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { buildSync } from "esbuild";

const root = new URL("../", import.meta.url);
const cacheDir = join(root.pathname, "node_modules", ".cache");
mkdirSync(cacheDir, { recursive: true });
const outfile = join(cacheDir, `stackdiorama-original-${process.pid}.mjs`);
buildSync({
  stdin: {
    contents: [
      'export { Brandmark } from "./src/Foundations.tsx";',
      'export { Lyrics } from "./src/Lyrics.tsx";',
      'export { Player, FullPlayer } from "./src/Player.tsx";',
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
const { Brandmark, FullPlayer, Lyrics, Player } = await import(pathToFileURL(outfile).href);

describe("original brand, original lyrics, old Space player visual", () => {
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

  it("Brandmark custom colors recolor only, geometry stays original", () => {
    const html = renderToStaticMarkup(
      React.createElement(Brandmark, {
        layers: [{ color: "#111111" }, { color: "#222222" }, { color: "#333333" }, { color: "#444444" }],
      }),
    );
    assert.match(html, /fill="#333333" d="m711 565/);
    assert.match(html, /fill="#222222" d="m711 386/);
    assert.match(html, /fill="#111111" d="M360 0/);
    assert.match(html, /fill="#444444" d="m214 256/);
    assert.doesNotMatch(html, /<rect/);
  });

  it("Lyrics renders the supplied original text exactly, full-width spaces kept", () => {
    const original = "Duet melody\u3000\u79d8\u3081\u308b\u30cf\u30fc\u30e2\u30cb\u30fc";
    const html = renderToStaticMarkup(
      React.createElement(Lyrics, {
        lines: [
          { time: 0, text: original, romaji: "Duet melody  himeru haamonii" },
          { time: Number.NaN, text: "Shin'ya" },
        ],
        currentTime: 1,
      }),
    );
    const text = html.replace(/<[^>]+>/g, "").replace(/&#x27;/g, "'");
    assert.ok(text.includes(original.replace(/\u3000/g, "\u3000")), text);
    assert.ok(text.includes("haamonii"), text);
    assert.ok(text.includes("Shin'ya"), text);
    assert.doesNotMatch(html, /NaN/);
  });

  it("Player keeps the old Space full visual defaults", () => {
    const html = renderToStaticMarkup(
      React.createElement(Player, { title: "Kawaranai Rizumu", artist: "ORU" }),
    );
    // 64px leading play button, 84px artwork, 14px radius, 20px padding.
    assert.match(html, /width:4rem;height:4rem/);
    assert.match(html, /w-\[5\.25rem\] h-\[5\.25rem\] rounded-\[0\.6875rem\]/);
    assert.match(html, /rounded-\[0\.875rem\] p-\[1\.25rem\]/);
    assert.match(html, /stackdiorama-player--button-solid/);
  });

  it("FullPlayer keeps the old two-column grid and 440px lyrics side", () => {
    const html = renderToStaticMarkup(
      React.createElement(FullPlayer, {
        title: "Kawaranai Rizumu",
        artist: "ORU",
        lyrics: React.createElement(Lyrics, { lines: [{ time: 0, text: "Line" }] }),
      }),
    );
    assert.match(html, /min-\[56\.2501rem\]:\[grid-template-columns:minmax\(0,1\.02fr\)_minmax\(20rem,\.98fr\)\]/);
    assert.match(html, /h-\[27\.5rem\] min-\[56\.2501rem\]:h-auto/);
  });
});
