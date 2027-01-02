import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AudioBar } from "../dist/AudioBar.js";
import { AudioTrackBar } from "../dist/AudioTrackBar.js";
import { Sidebar } from "../dist/Sidebar.js";
import { Slider } from "../dist/Slider.js";

const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("all2 slice 1 drag/seek/volume/buffering/sidebar/dark/rem", () => {
  it("slider fill follows the thumb centre in rem and drags do not scroll", () => {
    const html = renderToStaticMarkup(
      React.createElement(Slider, { value: 25, label: "Level", showValue: true }),
    );
    assert.match(html, /--fill:calc\(0\.75rem \+ \(100% - 1\.5rem\) \* 0\.25\)/);
    assert.match(html, /\[touch-action:none\]/);
    assert.match(src("RangeSlider.tsx"), /touchAction: "none"/);
    assert.doesNotMatch(src("RangeSlider.tsx"), /touchAction: "pan-y"/);
  });

  it("seek drag previews before commit and touch drag is not stolen", () => {
    const html = renderToStaticMarkup(
      React.createElement(AudioTrackBar, { value: 40, label: "Seek" }),
    );
    assert.match(html, /\[touch-action:none\]/);
    const disabled = renderToStaticMarkup(
      React.createElement(AudioTrackBar, { value: 40, label: "Seek", disabled: true }),
    );
    assert.match(disabled, /\[touch-action:pan-y\]/);
    assert.match(src("AudioTrackBar.tsx"), /onSeekPreview\?\.\(toValue\(next\)\)/);
    assert.match(src("Player.tsx"), /onSeekPreview=\{\(value\) => \{ setSeekPreview\(value\); onSeekPreview\?\.\(value\); \}\}/);
    assert.match(src("AudioBar.tsx"), /trackProps\.onSeekPreview\?\.\(next\)/);
  });

  it("volume fill follows drag preview in player and audio bar, one event", () => {
    const bar = renderToStaticMarkup(
      React.createElement(AudioBar, { title: "Song", volume: 40 }),
    );
    assert.match(bar, /--fill:calc\(0\.75rem \+ \(100% - 1\.5rem\) \* 0\.4\)/);
    assert.match(bar, /\[touch-action:none\]/);
    assert.match(src("Player.tsx"), /volumePreview \?\? volume \?\? innerVolume/);
    assert.doesNotMatch(src("Player.tsx"), /onInput=\{\(event\) => changeVolume/);
    const css = src("styles.css");
    assert.match(css, /\.stackdiorama-accordion button svg,\s*\.stackdiorama-rating button svg \{/);
    assert.doesNotMatch(css, /button svg,\s*\/\* Player volume/);
  });

  it("buffering spinner and events on every player surface", () => {
    for (const name of ["Player.tsx", "AudioBar.tsx", "DynamicIsland.tsx"]) {
      const code = src(name);
      assert.match(code, /stackdiorama-spinner/, name);
      assert.match(code, /aria-busy=\{[^}]*buffering/, name);
      assert.match(code, /onBuffering\?\.\(next/, name);
      assert.match(code, /onWaiting=/, name);
      assert.match(code, /readyState < 3/, name);
    }
  });

  it("closed sidebar is an icon-only rail on mobile, rem breakpoint", () => {
    const html = renderToStaticMarkup(React.createElement(Sidebar, {
      collapsed: true,
      nav: [{ label: "Home", href: "#home", badge: "2" }],
    }));
    assert.match(html, /is-app is-collapsed/);
    const css = src("styles.css");
    assert.match(css, /@media \(max-width: 45rem\)[\s\S]*?is-app\.is-collapsed \{\s*width: 4\.5rem/);
    assert.doesNotMatch(css, /is-app\.is-collapsed \{\s*width: 232px/);
  });

  it("dark follows prefers-color-scheme, explicit light wins", () => {
    const css = src("styles.css");
    assert.match(css, /@media \(prefers-color-scheme: dark\) \{\s*:root:not\(\[data-theme="light"\]\)/);
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light;/);
  });
});
