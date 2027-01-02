import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = (n) => readFileSync(new URL(`../src/${n}`, import.meta.url), "utf8");
describe("all2 slice 10", () => {
  it("collapsed sidebar keeps labels in DOM, CSS hides them icon-only closed mobile", () => {
    const code = src("Sidebar.tsx");
    assert.doesNotMatch(code, /collapsed \? null : <span>\{(home|link|category|item)\.label\}<\/span>/);
    const css = src("styles.css");
    assert.match(css, /@media \(max-width: 45rem\)[\s\S]*?is-app\.is-collapsed \{\s*width: 4\.5rem/);
    assert.match(css, /is-collapsed \.stackdiorama-sidebar__home span/);
    assert.match(css, /is-collapsed \.stackdiorama-sidebar__category-toggle span/);
  });
  it("slider fill follows drag preview, touch-action none", () => {
    assert.match(src("Slider.tsx"), /--fill/); assert.match(src("Slider.tsx"), /setPreview/);
    assert.match(src("RangeSlider.tsx"), /touchAction: "none"/);
    assert.doesNotMatch(src("RangeSlider.tsx"), /pan-y/);
  });
  it("seek/volume preview and buffering spinner wired, no double volume event", () => {
    assert.match(src("AudioBar.tsx"), /onSeekPreview/);
    assert.match(src("AudioBar.tsx"), /buffering \? <span className="stackdiorama-spinner/);
    assert.equal((src("AudioBar.tsx").match(/const \[seekPreview/g) || []).length, 1);
    assert.match(src("Player.tsx"), /volumePreview/);
    assert.doesNotMatch(src("Player.tsx"), /onInput=\{\(event\) => changeVolume/);
  });
  it("explicit light theme resets tokens under prefers-dark", () => {
    const css = src("styles.css");
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light;/);
    assert.match(css, /@media \(prefers-color-scheme: dark\)/);
  });
});
