import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { RangeSlider } from "../dist/RangeSlider.js";
import { Sidebar } from "../dist/Sidebar.js";
import { Slider } from "../dist/Slider.js";

const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("all2 slice 13", () => {
  it("gradient={false} sliders paint a solid fill, not the default gradient", () => {
    const slider = renderToStaticMarkup(
      React.createElement(Slider, { value: 40, label: "Level", gradient: false }),
    );
    assert.match(slider, /--stackdiorama-slider-from:var\(--stackdiorama-coral\)/);
    assert.match(slider, /--stackdiorama-slider-to:var\(--stackdiorama-coral\)/);
    assert.match(slider, /--fill:calc\(0\.75rem \+ \(100% - 1\.5rem\) \* 0\.4\)/);

    const range = renderToStaticMarkup(
      React.createElement(RangeSlider, {
        value: [20, 80],
        label: "Price",
        gradient: false,
        background: "#147a6b",
      }),
    );
    assert.match(range, /--stackdiorama-slider-from:#147a6b/);
    assert.match(range, /stackdiorama-range-slider__fill[^>]*background:#147a6b/);
  });

  it("drag preview, seek preview, volume preview and buffering events stay wired", () => {
    assert.match(src("Slider.tsx"), /const rawCurrent = preview \?\?/);
    assert.match(src("Slider.tsx"), /const current = Math\.min\(upper, Math\.max\(lower, finiteOr\(rawCurrent/);
    assert.match(src("RangeSlider.tsx"), /const current = preview \?\? value/);
    assert.match(src("AudioTrackBar.tsx"), /onSeekPreview/);
    assert.match(src("Player.tsx"), /seekPreview/);
    assert.match(src("Player.tsx"), /volumePreview/);
    assert.match(src("Player.tsx"), /onBuffering\?\.\(next, track, index\)/);
    assert.match(src("AudioBar.tsx"), /buffering \? <span className="stackdiorama-spinner/);
    assert.match(src("DynamicIsland.tsx"), /onWaiting=\{\(event\) => \{ if \(isPlaying[^}]*setBufferingState\(true\)/);
  });

  it("closed sidebar is icon-only on mobile and dark follows prefers-color-scheme in rem", () => {
    const html = renderToStaticMarkup(
      React.createElement(Sidebar, {
        collapsed: true,
        nav: [{ label: "Home", href: "#home" }],
      }),
    );
    assert.match(html, /is-app is-collapsed/);
    const css = src("styles.css");
    assert.match(css, /@media \(max-width: 45rem\)[\s\S]*?is-app\.is-collapsed \{\s*width: 4\.5rem/);
    assert.match(css, /@media \(prefers-color-scheme: dark\) \{\s*:root:not\(\[data-theme="light"\]\)/);
    assert.match(src("theme.css"), /--breakpoint-stackdiorama-md: 45rem;/);
    assert.doesNotMatch(src("Slider.tsx"), /[0-9]px/);
    assert.doesNotMatch(src("RangeSlider.tsx"), /[0-9]px/);
  });
});
