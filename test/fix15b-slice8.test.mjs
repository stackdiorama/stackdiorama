import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Player } from "../dist/Player.js";
import { Sidebar } from "../dist/Sidebar.js";

const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const css = src("styles.css");

describe("fix15b slice 8: drag, volume, seek, buffering, sidebar, dark, rem, events", () => {
  it("Player exposes seek lifecycle events and forwards them to the track", () => {
    const player = src("Player.tsx");
    assert.match(player, /onSeekStart\?: \(progress: number\) => void/);
    assert.match(player, /onSeekPreview\?: \(progress: number\) => void/);
    assert.match(player, /onSeekEnd\?: \(progress: number\) => void/);
    assert.match(player, /onSeekStart=\{onSeekStart\}/);
    assert.match(player, /setSeekPreview\(value\); onSeekPreview\?\.\(value\)/);
    assert.match(player, /setSeekPreview\(null\); onSeekEnd\?\.\(value\)/);
    // Drag preview moves the time label; commit happens on release.
    assert.match(player, /seekPreview \/ 100 \* audioDuration/);
  });

  it("track drag is single-pointer and cancel reports the latest preview", () => {
    const track = src("AudioTrackBar.tsx");
    assert.match(track, /dragPointerRef/);
    assert.match(track, /event\.pointerId !== dragPointerRef\.current/);
    assert.match(track, /onSeekEnd\?\.\(toValue\(previewRef\.current\)\)/);
    assert.match(track, /setPointerCapture\(event\.pointerId\)/);
  });

  it("volume is customizable, previewed while dragging, and sized in rem", () => {
    const html = renderToStaticMarkup(React.createElement(Player, {
      title: "Song", artist: "ORU", volume: 40, showVolume: true,
      volumeColor: "#147a6b", onVolumeChange: () => {},
    }));
    assert.match(html, /--stackdiorama-slider-from:#147a6b/);
    assert.match(html, /--fill:calc\([\d.]+rem \+ \(100% - [\d.]+rem\) \* 0\.4\)/);
    assert.doesNotMatch(html, /(?:width|height|font-size|min-width):\d+px/);
    const player = src("Player.tsx");
    assert.match(player, /setVolumePreview\(Number\(event\.target\.value\)\)/);
    assert.doesNotMatch(player, /onInput=\{\(event\) => changeVolume/);
  });

  it("buffering shows the spinner and only clears when data can play", () => {
    const player = src("Player.tsx");
    assert.match(player, /aria-label=\{loading \|\| buffering \? "Loading"/);
    assert.match(player, /onWaiting=\{\(event\) => \{ if \(isPlaying && event\.currentTarget\.readyState < 3\) setBufferingState\(true\)/);
    assert.match(player, /onSeeked=\{\(event\) => \{ if \(!isPlaying \|\| event\.currentTarget\.readyState >= 3\) setBufferingState\(false\)/);
    assert.match(player, /onBuffering\?\.\(next, track, index\)/);
  });

  it("collapsed sidebar keeps labels in the DOM, hidden by CSS, with tooltips", () => {
    const html = renderToStaticMarkup(React.createElement(Sidebar, {
      collapsed: true,
      nav: [{ label: "Home", href: "/", badge: "3" }],
      home: { label: "Welcome", href: "/welcome", badge: "New" },
    }));
    assert.match(html, /is-collapsed/);
    assert.match(html, /<span>Home<\/span>/);
    assert.match(html, /title="Home"/);
    assert.match(css, /\.stackdiorama-sidebar\.is-collapsed nav a span/);
  });

  it("sidebar dark and custom schemes are customizable", () => {
    const dark = renderToStaticMarkup(React.createElement(Sidebar, {
      colorScheme: "dark", nav: [{ label: "Home", href: "/" }],
    }));
    assert.match(dark, /data-color-scheme="dark"/);
    const custom = renderToStaticMarkup(React.createElement(Sidebar, {
      colorScheme: "custom", customColor: "#147a6b",
      nav: [{ label: "Home", href: "/" }],
    }));
    assert.match(custom, /--stackdiorama-sb-custom:#147a6b/);
    assert.match(css, /\[data-color-scheme="dark"\]/);
    assert.match(css, /\[data-theme="dark"\] \{/);
    assert.match(css, /:root:not\(\[data-theme="light"\]\)/);
  });
});
