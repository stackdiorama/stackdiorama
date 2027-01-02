import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Slider } from "../dist/Slider.js";
import { RangeSlider } from "../dist/RangeSlider.js";
import { DashboardShell } from "../dist/DashboardShell.js";

const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const render = (component, props, children) =>
  renderToStaticMarkup(React.createElement(component, props, children));

describe("inspection 9 sliders seek volume buffering sidebar dark", () => {
  it("slider fill follows value and drag preview is wired", () => {
    const html = render(Slider, { value: 25, min: 0, max: 100, label: "Level" });
    assert.match(html, /--fill:calc\(0\.75rem/);
    assert.match(src("Slider.tsx"), /setPreview\(Number\(event\.target\.value\)\)/);
    assert.match(src("Slider.tsx"), /\[touch-action:none\]/);
  });

  it("range and eq sliders drag without scroll hijack, eq end uses pending", () => {
    const html = render(RangeSlider, { value: [20, 80], label: "Price", error: "Bad" });
    assert.match(html, /touch-action:none/);
    assert.match(html, /--stackdiorama-danger/);
    assert.doesNotMatch(html, /#d92d20/);
    const eq = src("EqSliders.tsx");
    assert.match(eq, /touchAction: "none"/);
    assert.match(eq, /onChangeEnd\?\.\(pending\.values, pending\.preset\)/);
    assert.equal((eq.match(/onPointerCancel=\{endChange\}/g) ?? []).length, 1);
  });

  it("seek and volume previews follow drag in players", () => {
    for (const name of ["Player.tsx", "AudioBar.tsx"]) {
      assert.match(src(name), /seekPreview/, name);
      assert.match(src(name), /volumePreview/, name);
      assert.match(src(name), /stackdiorama-spinner/, name);
      assert.match(src(name), /buffering \? "Loading"/, name);
    }
    assert.match(src("AudioTrackBar.tsx"), /onSeekPreview/);
    assert.match(src("DynamicIsland.tsx"), /setSeekPreview/);
  });

  it("buffering resets report events and play errors clear spinner", () => {
    const island = src("DynamicIsland.tsx");
    assert.match(island, /useEffect\(\(\) => \{\s*setBufferingState\(false\);/);
    assert.match(island, /AbortError/);
    assert.match(island, /onError\?\.\(audio\.error\)/);
  });

  it("collapsed sidebar is icon-only on mobile and dark follows preference", () => {
    const html = render(DashboardShell, {
      expanded: false,
      nav: [{ label: "Library", href: "/library" }],
    }, "Content");
    assert.match(html, /stackdiorama-shell__glyph[^>]*>L</);
    const css = src("styles.css");
    assert.match(css, /@media \(max-width: 45rem\) \{[\s\S]*?\.stackdiorama-sidebar\.is-app\.is-collapsed \{\s*width: 4\.5rem;/);
    assert.match(css, /@media \(prefers-color-scheme: dark\)/);
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light;/);
  });
});
