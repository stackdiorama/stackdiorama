import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AudioBar } from "../dist/AudioBar.js";
import { Player } from "../dist/Player.js";
import { Sidebar } from "../dist/Sidebar.js";
import { RangeSlider } from "../dist/RangeSlider.js";
import { Slider } from "../dist/Slider.js";

const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const css = src("styles.css");

describe("audit slice 5: drag fill, seek, volume, buffering, sidebar", () => {
  it("slider fill stops at the thumb centre, in rem", () => {
    const html = renderToStaticMarkup(React.createElement(Slider, { value: 25, label: "Volume" }));
    assert.match(html, /--fill:calc\(0\.75rem \+ \(100% - 1\.5rem\) \* 0\.25\)/);
    assert.match(src("Slider.tsx"), /setPreview\(Number\(event\.target\.value\)\)/);
    assert.match(css, /\.stackdiorama-slider::-webkit-slider-thumb[\s\S]*?width: 1\.25rem/);
  });

  it("range fill spans thumb centre to thumb centre and drags do not scroll", () => {
    const html = renderToStaticMarkup(React.createElement(RangeSlider, { value: [20, 80], label: "Price" }));
    assert.match(html, /left:calc\(0\.75rem \+ \(100% - 1\.5rem\) \* 0\.2\)/);
    assert.match(html, /width:calc\(\(100% - 1\.5rem\) \* 0\.6\)/);
    assert.doesNotMatch(src("RangeSlider.tsx"), /touchAction: "pan-y"/);
  });

  it("AudioBar renders a buffering spinner and follows seek/volume previews", () => {
    const bar = src("AudioBar.tsx");
    assert.match(bar, /buffering \? <span className="stackdiorama-spinner/);
    assert.match(bar, /aria-label=\{buffering \? "Loading"/);
    assert.match(bar, /onSeekPreview=\{\(next\) => \{ setSeekPreview\(next\)/);
    assert.match(bar, /const rawLevel = volumePreview \?\? volume \?\? innerVolume;/);
    assert.match(bar, /value=\{level\}/);
    const html = renderToStaticMarkup(React.createElement(AudioBar, { title: "Song", volume: 50 }));
    assert.match(html, /--fill:calc\(0\.75rem \+ \(100% - 1\.5rem\) \* 0\.5\)/);
  });

  it("Player volume fires change once and buffering shows the spinner", () => {
    const player = src("Player.tsx");
    assert.doesNotMatch(player, /onInput=\{\(event\) => changeVolume/);
    assert.match(player, /\{loading \|\| buffering \?/);
    assert.match(player, /onSeeked=\{\(event\) => \{[^}]*setBufferingState\(false\)/);
  });

  it("volume track CSS is not merged into the icon selector list", () => {
    assert.doesNotMatch(css, /\.stackdiorama-accordion button svg,\s*\/\* Player volume/);
    assert.match(css, /\.stackdiorama-rating button svg \{\s*width: 1em;/);
  });

  it("closed sidebar is icon-only on mobile, breakpoint in rem", () => {
    assert.match(css, /@media \(max-width: 45rem\) \{[\s\S]*?\.stackdiorama-sidebar\.is-app\.is-collapsed \{\s*width: 4\.5rem;/);
    assert.doesNotMatch(css, /\.stackdiorama-sidebar\.is-app\.is-collapsed \{\s*width: 232px/);
    assert.match(css, /\.stackdiorama-shell\.is-collapsed \.stackdiorama-shell__sidebar nav a \{\s*gap: 0;\s*justify-content: center;/);
  });

  it("explicit light theme wins over prefers-color-scheme dark tokens", () => {
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light;/);
    assert.match(css, /@media \(prefers-color-scheme: dark\)/);
  });

  it("sidebar and player spacing is rem, dark scheme and customization render", () => {
    assert.match(css, /\.stackdiorama-sidebar\.is-docs \{\s*padding: 1\.25rem 1rem 1\.75rem;/);
    assert.match(css, /\.stackdiorama-sidebar__items a \{[\s\S]*?min-height: 2rem;/);
    assert.match(css, /\.stackdiorama-sidebar\[data-color-scheme="dark"\]/);
    const side = renderToStaticMarkup(React.createElement(Sidebar, {
      colorScheme: "dark", background: "#123456", color: "#ffffff", radius: "0.5rem",
      nav: [{ label: "Home", href: "/", active: true }],
      onNavigate() {},
    }));
    assert.match(side, /data-color-scheme="dark"/);
    assert.match(side, /background:#123456/);
    assert.match(side, /border-radius:0\.5rem/);
    assert.match(src("Sidebar.tsx"), /onCategoryToggle\?\.\(label, expanded\)/);
    assert.match(src("Sidebar.tsx"), /onNavigate\(href, item\)/);
    const player = renderToStaticMarkup(React.createElement(Player, {
      title: "Song", gradient: true, gradientFrom: "#111111", gradientTo: "#222222", radius: "1rem",
    }));
    assert.match(player, /linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(player, /border-radius:1rem/);
    assert.doesNotMatch(src("Player.tsx"), /fontSize: [0-9]/);
  });
});
