import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DynamicIsland } from "../dist/DynamicIsland.js";
import { Sidebar } from "../dist/Sidebar.js";

const src = (name) =>
  readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("fix15b slice15 drag volume seek buffering sidebar dark rem events customizable", () => {
  it("island seek drag commits only after a pointer down, cancel reverts", () => {
    const island = src("DynamicIsland.tsx");
    // A stray or second pointer must not move, commit, or cancel the
    // seek drag owned by the pointer that started it.
    assert.match(island, /event\.buttons === 1 && seekDragRef\.current\?\.pointerId === event\.pointerId/);
    assert.match(
      island,
      /onPointerUp=\{\(event\) => \{ if \(seekDragRef\.current\?\.pointerId === event\.pointerId\) seekFromPointer\(event, true\); \}\}/,
    );
    assert.match(island, /if \(!drag \|\| drag\.pointerId !== event\.pointerId\) return;\s*seekDragRef\.current = null;\s*onSeekEnd\?\.\(drag\.preview\);/);
    assert.match(island, /if \(seekDragRef\.current \|\| \(event\.pointerType === "mouse" && event\.button !== 0\)\) return;/);
    // Grip drag has the same ownership, and capture failure is not fatal.
    assert.match(island, /if \(dragRef\.current \|\| \(event\.pointerType === "mouse" && event\.button !== 0\)\) return;/);
    assert.match(island, /drag\.pointerId !== event\.pointerId/);
    assert.equal(island.match(/try \{ event\.currentTarget\.setPointerCapture\(event\.pointerId\); \} catch/g).length, 2);
    assert.match(island, /onSeekStart\?\.\(shownProgress\)/);
    assert.match(island, /onSeekPreview\?\.\(next\)/);
    assert.match(island, /touchAction: "none"/);
  });

  it("island progress bar is rem sized and hides on narrow widths", () => {
    const html = renderToStaticMarkup(
      React.createElement(DynamicIsland, {
        state: "player",
        title: "Song",
        progress: 40,
        onSeek() {},
      }),
    );
    assert.match(html, /stackdiorama-island__seek/);
    assert.match(html, /width:5\.25rem;height:0\.3125rem/);
    // No inline display, so the narrow-width stylesheet rule can hide it.
    assert.doesNotMatch(html, /stackdiorama-island__seek[^>]*display:block/);
    const css = src("styles.css");
    const base = css.indexOf(".stackdiorama-island__prog {");
    const narrow = css.indexOf("@media (max-width: 35rem)");
    assert.ok(base >= 0 && narrow > base, "base prog rule precedes narrow hide");
    assert.match(css.slice(base, narrow), /display: block/);
    assert.match(css.slice(narrow, narrow + 120), /display: none/);
  });

  it("volume preview and buffering rejection stay wired in players", () => {
    for (const name of ["Player.tsx", "AudioBar.tsx"]) {
      const code = src(name);
      assert.match(code, /volumePreview \?\? volume \?\? innerVolume/, name);
      assert.match(code, /onVolumeChange\?\.\(next\)/, name);
      assert.match(code, /stackdiorama-spinner/, name);
      assert.match(code, /onBuffering\?\.\(next/, name);
    }
    // A refused play() must not leave the buffering spinner running,
    // including the repeat-on-ended replay path.
    assert.equal(
      src("Player.tsx").match(
        /NotAllowedError" \|\| error\.name === "NotSupportedError"\)\) \{\s*setBufferingState\(false\);/g,
      ).length,
      2,
    );
  });

  it("sidebar direct customizable props win over attributes, style wins last", () => {
    const html = renderToStaticMarkup(
      React.createElement(Sidebar, {
        collapsed: true,
        nav: [{ label: "Home", href: "/", badge: "3" }],
        color: "#111111",
        background: "#222222",
        radius: "0.5rem",
        attributes: {
          style: { color: "#999999", background: "#888888", borderRadius: "2rem" },
        },
      }),
    );
    assert.match(html, /is-collapsed/);
    assert.match(html, /<span>Home<\/span>/);
    assert.match(html, /color:#111111/);
    assert.match(html, /background:#222222/);
    assert.match(html, /border-radius:0\.5rem/);
    assert.doesNotMatch(html, /#999999|#888888/);

    const styled = renderToStaticMarkup(
      React.createElement(Sidebar, {
        nav: [{ label: "Home", href: "/" }],
        color: "#111111",
        style: { color: "#333333" },
      }),
    );
    assert.match(styled, /color:#333333/);
  });

  it("dark follows prefers-color-scheme and explicit light wins", () => {
    const css = src("styles.css");
    assert.match(
      css,
      /@media \(prefers-color-scheme: dark\) \{\s*:root:not\(\[data-theme="light"\]\)/,
    );
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light/);
    assert.match(css, /--stackdiorama-space-4: 1rem/);
  });
});
