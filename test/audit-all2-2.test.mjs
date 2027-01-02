import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = (n) => readFileSync(new URL(`../src/${n}`, import.meta.url), "utf8");
describe("all2 slice 2 sliders seek volume buffering sidebar dark rem", () => {
  it("drag fill follows via preview state and touch-action none", () => {
    assert.match(src("Slider.tsx"), /setPreview\(Number\(event\.target\.value\)\)/);
    assert.match(src("RangeSlider.tsx"), /setPreview\(normalized\)/);
    assert.doesNotMatch(src("RangeSlider.tsx"), /pan-y/);
    assert.match(src("EqSliders.tsx"), /touchAction: "none"/);
    assert.match(src("Slider.tsx"), /radius \/ 16\}rem/);
  });
  it("seek drag previews, commits on release", () => {
    assert.match(src("AudioTrackBar.tsx"), /onSeekPreview/);
    assert.match(src("DynamicIsland.tsx"), /seekFromPointer\(event, true\)/);
    assert.match(src("AudioBar.tsx"), /onSeekPreview=\{\(next\) => \{ setSeekPreview/);
  });
  it("volume preview follows, single change event", () => {
    assert.match(src("Player.tsx"), /volumePreview \?\? volume/);
    assert.doesNotMatch(src("Player.tsx"), /onInput=\{\(event\) => changeVolume/);
    assert.match(src("AudioBar.tsx"), /volumePreview \?\? volume/);
  });
  it("buffering shows spinner and Loading label", () => {
    assert.match(src("AudioBar.tsx"), /buffering \? <span className="stackdiorama-spinner/);
    assert.match(src("Player.tsx"), /loading \|\| buffering \? "Loading"/);
    assert.match(src("DynamicIsland.tsx"), /buffering \? "Loading"/);
  });
  it("mobile sidebar icon-only only when collapsed, rem widths", () => {
    const css = src("styles.css");
    assert.match(css, /@media \(max-width: 45rem\) \{\s*\.stackdiorama-sidebar\.is-app \{\s*width: min\(14\.5rem/);
    assert.match(css, /\.is-app\.is-collapsed \{\s*width: 4\.5rem/);
  });
  it("dark follows prefers, explicit light resets tokens", () => {
    const css = src("styles.css");
    assert.match(css, /@media \(prefers-color-scheme: dark\)/);
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light;/);
    assert.doesNotMatch(css, /background: #fff0f0/);
  });
});
