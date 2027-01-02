import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DynamicIsland } from "../dist/DynamicIsland.js";
import { Sidebar } from "../dist/Sidebar.js";

const src = (name) =>
  readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("all2 slice 12", () => {
  it("closed sidebar is icon-only on mobile, glyph stays visible", () => {
    const html = renderToStaticMarkup(
      React.createElement(Sidebar, {
        collapsed: true,
        nav: [{ label: "Home", href: "#home" }],
      }),
    );
    assert.match(html, /stackdiorama-sidebar__glyph/);
    const css = src("styles.css");
    const mobile = css.slice(css.indexOf("@media (max-width: 45rem)"));
    assert.match(mobile, /is-app\.is-collapsed \{\s*width: 4\.5rem/);
    assert.match(mobile, /span:not\(\.stackdiorama-sidebar__glyph\)/);
    assert.match(
      mobile,
      /is-collapsed nav a span\.stackdiorama-sidebar__glyph,[^{]*\{\s*display: inline-flex/,
    );
    assert.doesNotMatch(css, /is-app\.is-collapsed \{\s*width: 14\.5rem/);
  });

  it("drag sliders fill follows the thumb centre, touch-action none", () => {
    for (const name of ["Slider.tsx", "RangeSlider.tsx", "EqSliders.tsx"]) {
      assert.doesNotMatch(src(name), /pan-y/, name);
    }
    assert.match(src("Slider.tsx"), /--fill.*calc\(0\.75rem/);
    assert.match(src("AudioBar.tsx"), /--fill.*calc\(0\.75rem \+ \(100% - 1\.5rem\)/);
    assert.match(src("Player.tsx"), /--fill.*calc\(0\.75rem \+ \(100% - 1\.5rem\)/);
    assert.match(src("styles.css"), /\.stackdiorama-slider,[\s\S]*?touch-action: none/);
  });

  it("seek drag previews live and commits on release", () => {
    for (const name of ["AudioTrackBar.tsx", "Player.tsx", "AudioBar.tsx", "DynamicIsland.tsx"]) {
      assert.match(src(name), /onSeekPreview/, name);
      assert.match(src(name), name === "AudioTrackBar.tsx" ? /setPreview\(next\);\s*onSeekPreview/ : /seekPreview/, name);
    }
    assert.match(src("DynamicIsland.tsx"), /onSeekStart\?\.\(shownProgress\)/);
    assert.match(src("DynamicIsland.tsx"), /onSeekEnd\?\.\(next\)/);
    assert.match(src("DynamicIsland.tsx"), /setPointerCapture/);
  });

  it("buffering spinner and full audio events on every player", () => {
    for (const name of ["Player.tsx", "AudioBar.tsx", "DynamicIsland.tsx"]) {
      const code = src(name);
      assert.match(code, /buffering \? <span className=(?:"|\{`)stackdiorama-spinner/, name);
      for (const event of [
        "onBuffering", "onWaiting", "onStalled", "onCanPlay",
        "onCanPlayThrough", "onLoadStart", "onSeeking", "onSeeked",
        "onLoadedData", "onDurationChange", "onProgress", "onRateChange",
      ]) {
        assert.match(code, new RegExp(`${event}\\?:`), `${name} ${event}`);
      }
    }
    const html = renderToStaticMarkup(
      React.createElement(DynamicIsland, {
        state: "player", title: "Song", src: "/song.ogg",
        onSeekStart() {}, onSeekPreview() {}, onSeekEnd() {},
        onProgress() {}, onRateChange() {},
      }),
    );
    assert.match(html, /<audio[^>]+src="\/song\.ogg"/);
  });

  it("dark follows prefers-color-scheme, explicit light stays light", () => {
    const css = src("styles.css");
    assert.match(css, /@media \(prefers-color-scheme: dark\) \{\s*:root:not\(\[data-theme="light"\]\)/);
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light;/);
    const theme = src("theme.css");
    assert.match(theme, /@custom-variant dark/);
    assert.match(theme, /prefers-color-scheme: dark/);
    assert.match(theme, /not\(\[data-theme="light"\], \[data-theme="light"\] \*\)/);
  });

  it("slice sizing tokens are rem, not px", () => {
    const css = src("styles.css");
    for (const token of [
      "--stackdiorama-font-size-md: 0.9375rem",
      "--stackdiorama-radius: 0.5625rem",
      "--stackdiorama-icon-md: 1.25rem",
      "--stackdiorama-space-4: 1rem",
    ]) {
      assert.match(css, new RegExp(token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), token);
    }
    assert.match(src("theme.css"), /--breakpoint-stackdiorama-md: 45rem/);
    assert.match(src("DynamicIsland.tsx"), /width: "5\.25rem"/);
  });
});
