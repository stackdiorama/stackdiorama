import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AudioBar } from "../dist/AudioBar.js";
import { Slider } from "../dist/Slider.js";

const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("all2 slice 14 sliders buffering sidebar dark rem", () => {
  it("slider and volume fill end at the thumb centre and follow drag preview", () => {
    const slider = renderToStaticMarkup(
      React.createElement(Slider, { value: 30, label: "Level", showValue: true }),
    );
    assert.match(slider, /--fill:calc\(0\.75rem \+ \(100% - 1\.5rem\) \* 0\.3\)/);
    assert.match(slider, /\[touch-action:none\]/);
    const bar = renderToStaticMarkup(
      React.createElement(AudioBar, { title: "Song", volume: 40 }),
    );
    assert.match(bar, /--fill:calc\(0\.75rem \+ \(100% - 1\.5rem\) \* 0\.4\)/);
    assert.match(src("Slider.tsx"), /const rawCurrent = preview \?\?/);
    assert.match(src("Slider.tsx"), /const current = Math\.min\(upper, Math\.max\(lower, finiteOr\(rawCurrent/);
    assert.match(src("RangeSlider.tsx"), /const current = preview \?\? value/);
    assert.match(src("AudioBar.tsx"), /volumePreview \?\? volume/);
    assert.match(src("AudioBar.tsx"), /onSeekPreview=\{\(next\) => \{ setSeekPreview\(next\)/);
  });

  it("buffering spinner stays until data is ready, events still fire", () => {
    for (const file of ["Player.tsx", "AudioBar.tsx", "DynamicIsland.tsx"]) {
      const code = src(file);
      assert.match(code, /stackdiorama-spinner/, file);
      assert.match(code, /readyState >= 3\) setBufferingState\(false\)/, file);
      assert.match(code, /onWaiting/, file);
      assert.match(code, /onBuffering/, file);
    }
    assert.doesNotMatch(src("Player.tsx"), /onInput=\{\(event\) => changeVolume/);
  });

  it("closed sidebar is icon-only on mobile, glyph kept, rem widths", () => {
    const css = src("styles.css");
    assert.match(css, /@media \(max-width: 45rem\)[\s\S]*?is-app\.is-collapsed \{\s*width: 4\.5rem/);
    assert.match(css, /is-app\.is-collapsed nav a span\.stackdiorama-sidebar__glyph,[\s\S]*?display: inline-flex/);
    assert.match(css, /\.stackdiorama-sidebar\.is-docs\.is-collapsed \{\s*width: 4\.5rem/);
    assert.match(css, /::-webkit-slider-thumb \{[^}]*width: 1\.25rem;\s*height: 1\.25rem/);
  });

  it("explicit light subtree wins over prefers-color-scheme dark", () => {
    const css = src("styles.css");
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light;/);
    assert.match(css, /:root \[data-theme="light"\] \.stackdiorama-hero--soft/);
    assert.match(css, /:root \[data-theme="light"\] \.stackdiorama-bottom-nav a\.is-active/);
  });
});
