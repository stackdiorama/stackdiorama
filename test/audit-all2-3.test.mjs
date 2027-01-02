import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Slider } from "../dist/Slider.js";
import { Sidebar } from "../dist/Sidebar.js";
import { RangeSlider } from "../dist/RangeSlider.js";

const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("all2 slice 3 drag/seek/volume/buffering/sidebar/dark/rem", () => {
  it("slider fill follows drag preview and stays controlled", () => {
    const html = renderToStaticMarkup(React.createElement(Slider, {
      label: "Volume", value: 25, showValue: true,
    }));
    assert.match(html, /value="25"/);
    assert.match(html, /--fill:calc\(0\.75rem \+ \(100% - 1\.5rem\) \* 0\.25\)/);
    assert.match(html, /text-\[0\.84375rem\]/);
    const code = src("Slider.tsx");
    assert.match(code, /value=\{current\}/);
    assert.doesNotMatch(code, /defaultValue=\{value === undefined/);
    assert.match(code, /attributes\?\.onInput\?\.\(event\); onInput\?\.\(event\)/);
    assert.match(code, /attributes\?\.onPointerDown\?\.\(event\); onPointerDown\?\.\(event\)/);
    assert.match(code, /\[touch-action:none\]/);
  });

  it("seek drag previews before commit in track bar, player, bar, island", () => {
    assert.match(src("AudioTrackBar.tsx"), /onSeekPreview\?\.\(toValue\(next\)\)/);
    assert.match(src("AudioTrackBar.tsx"), /draggingRef\.current/);
    assert.match(src("Player.tsx"), /onSeekPreview=\{\(value\) => \{ setSeekPreview\(value\); onSeekPreview\?\.\(value\); \}\}/);
    assert.match(src("AudioBar.tsx"), /onSeekPreview=\{\(next\) => \{ setSeekPreview\(next\)/);
    assert.match(src("DynamicIsland.tsx"), /seekFromPointer\(event, true\)/);
    assert.match(src("DynamicIsland.tsx"), /setPointerCapture/);
  });

  it("volume fill follows preview in player and audio bar", () => {
    assert.match(src("Player.tsx"), /volumePreview \?\? volume \?\? innerVolume/);
    assert.match(src("AudioBar.tsx"), /volumePreview \?\? volume \?\? innerVolume/);
    assert.match(src("styles.css"), /\.stackdiorama-player__volume-slider::-webkit-slider-runnable-track/);
    assert.match(src("styles.css"), /\.stackdiorama-player__volume-slider::-moz-range-progress/);
  });

  it("buffering spinner and events in every player surface", () => {
    for (const name of ["Player.tsx", "AudioBar.tsx", "DynamicIsland.tsx"]) {
      const code = src(name);
      assert.match(code, /stackdiorama-spinner/, name);
      assert.match(code, /onBuffering/, name);
      assert.match(code, /onWaiting/, name);
      assert.match(code, /readyState < 3|readyState >= 3/, name);
    }
    assert.match(src("Player.tsx"), /readyState \?\? 0\) < 3/);
  });

  it("collapsed sidebar is icon-only rail, labels stay in DOM for CSS", () => {
    const html = renderToStaticMarkup(React.createElement(Sidebar, {
      collapsed: true,
      nav: [{ label: "Home", href: "/", badge: "3" }],
    }));
    assert.match(html, /is-app is-collapsed/);
    assert.match(html, /<span>Home<\/span>/);
    assert.match(html, /<em>3<\/em>/);
    const css = src("styles.css");
    assert.match(css, /@media \(max-width: 45rem\) \{\s*\.stackdiorama-sidebar\.is-app \{\s*width: min\(14\.5rem, 80vw\)/);
    assert.match(css, /\.stackdiorama-sidebar\.is-app\.is-collapsed \{\s*width: 4\.5rem/);
  });

  it("dark follows prefers-color-scheme and range error uses danger token", () => {
    const css = src("styles.css");
    assert.match(css, /@media \(prefers-color-scheme: dark\) \{\s*:root:not\(\[data-theme="light"\]\)/);
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light/);
    const html = renderToStaticMarkup(React.createElement(RangeSlider, {
      label: "Price", error: "Too high", defaultValue: [10, 90],
    }));
    assert.match(html, /var\(--stackdiorama-danger\)/);
    assert.match(html, /gap-\[0\.375rem\]/);
  });
});
