import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FullPlayer, Lyrics } from "../dist/index.js";

const playerSource = readFileSync(new URL("../src/Player.tsx", import.meta.url), "utf8");
const lyricsSource = readFileSync(new URL("../src/Lyrics.tsx", import.meta.url), "utf8");

describe("FullPlayer with Lyrics (catalog #67)", () => {
  it("renders customizable FullPlayer and keeps children beside lyrics", () => {
    const html = renderToStaticMarkup(React.createElement(FullPlayer, {
      title: "Kawaranai",
      artist: "ORU",
      buttonVariant: "outline",
      size: "lg",
      color: "#101010",
      background: "#202020",
      gradient: false,
      gradientFrom: "#111111",
      gradientTo: "#222222",
      radius: 18,
      className: "custom-full-player",
      attributes: { "data-track": "kawaranai" },
      lyrics: React.createElement(Lyrics, {
        lines: [{ time: 0, text: "First line" }, { time: 4, text: "Second line" }],
        currentTime: 5,
        variant: "compact",
        size: "lg",
        color: "#303030",
        activeColor: "#404040",
        background: "#505050",
        gradient: false,
        radius: 12,
        className: "custom-lyrics",
        attributes: { "data-lyrics": "synced" },
        onLineClick() {},
      }, "Lyrics footer"),
    }, "Player extra"));
    assert.match(html, /stackdiorama-player--full/);
    assert.match(html, /stackdiorama-player--button-outline/);
    assert.match(html, /custom-full-player/);
    assert.match(html, /data-track="kawaranai"/);
    assert.match(html, /color:#101010/);
    assert.match(html, /background:#202020/);
    assert.match(html, /border-radius:1\.125rem/);
    assert.doesNotMatch(html, /linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(html, /width:4\.5rem;height:4\.5rem/);
    // Children are not dropped when lyrics are also supplied.
    assert.match(html, /Player extra/);
    assert.match(html, /custom-lyrics/);
    assert.match(html, /stackdiorama-lyrics--compact/);
    assert.match(html, /data-lyrics="synced"/);
    assert.match(html, /background:#505050/);
    assert.match(html, /border-radius:0\.75rem/);
    assert.match(html, /font-size:1.28125rem/);
    assert.match(html, /Lyrics footer/);
    assert.doesNotMatch(html, /style="[^"]*grid-template-columns/);
    assert.match(html, /min-\[56\.2501rem\]:\[grid-template-columns:minmax\(0,1\.02fr\)_minmax\(20rem,\.98fr\)\]/);
    assert.doesNotMatch(lyricsSource, /[0-9]px/);
    // onLineClick alone makes lines clickable.
    assert.match(html, /<button[^>]*aria-label="Seek to 0:00/);
  });

  it("renders gradients only when enabled on both components", () => {
    const html = renderToStaticMarkup(React.createElement(FullPlayer, {
      title: "Song",
      gradient: true,
      gradientFrom: "#111111",
      gradientTo: "#222222",
      lyrics: React.createElement(Lyrics, {
        lines: ["Line"],
        gradient: true,
        gradientFrom: "#333333",
        gradientTo: "#444444",
      }),
    }));
    assert.match(html, /linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(html, /linear-gradient\(135deg, #333333, #444444\)/);
  });

  it("exposes the seek and audio event aliases", () => {
    for (const name of ["onChange", "onSuspend", "onAbort", "onEmptied"]) {
      assert.match(playerSource, new RegExp(`${name}\\?:`), name);
    }
    // Seek fires onSeek and its onChange alias with the same clamped value.
    assert.match(playerSource, /onSeek\?\.\(next\);\s+onChange\?\.\(next\)/);
    assert.match(playerSource, /onSuspend=\{\(\) => onSuspend\?\./);
    for (const name of ["onSeekLine", "onSeek", "onLineClick", "onActiveChange", "variant", "size"]) {
      assert.match(lyricsSource, new RegExp(`${name}\\?:`), name);
    }
    // Root attribute handlers are chained, not replaced, by auto-scroll hold.
    assert.match(lyricsSource, /attributes\?\.onScroll\?\.\(event\)/);
    assert.match(lyricsSource, /attributes\?\.onWheel\?\.\(event\)/);
    assert.match(lyricsSource, /attributes\?\.onTouchStart\?\.\(event\)/);
  });
});
