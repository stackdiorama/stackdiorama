import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ProgressBar } from "../dist/ProgressBar.js";
import { RangeSlider } from "../dist/RangeSlider.js";
import { Slider } from "../dist/Slider.js";

const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const render = (type, props) => renderToStaticMarkup(React.createElement(type, props));

describe("retry3 slice3 drag ownership and finite values", () => {
  it("progress drag is owned by one pointer and cancel uses the live preview", () => {
    const code = src("ProgressBar.tsx");
    assert.match(code, /dragPointerRef\.current = event\.pointerId/);
    assert.match(code, /event\.pointerId !== dragPointerRef\.current/);
    assert.match(code, /onSeekEnd\?\.\(toValue\(previewRef\.current\)\)/);
    assert.doesNotMatch(code, /preview !== null\) onSeekEnd/);
  });

  it("progress onSeekStart reports the starting value, PageUp/PageDown seek", () => {
    const code = src("ProgressBar.tsx");
    assert.match(code, /onSeekStart\?\.\(toValue\(pct\)\)/);
    assert.doesNotMatch(code, /onSeekStart\?\.\(toValue\(next\)\)/);
    assert.match(code, /event\.key === "PageUp"\) next = pct \+ 10/);
    assert.match(code, /event\.key === "PageDown"\) next = pct - 10/);
  });

  it("canvas progress maps the pointer over the drawn inset track", () => {
    const code = src("ProgressBar.tsx");
    assert.match(code, /mode === "canvas" && variant !== "ring"/);
    assert.match(code, /event\.clientX - rect\.left - pad/);
  });

  it("progress survives a non-positive max and a NaN height", () => {
    const html = render(ProgressBar, {
      value: 30, max: 0, height: Number.NaN, onSeek: () => {},
    });
    assert.match(html, /aria-valuemax="100"/);
    assert.match(html, /aria-valuenow="30"/);
    assert.match(html, /height:0\.625rem/);
    assert.doesNotMatch(html, /NaN/);
  });

  it("range track drag is owned by one pointer", () => {
    const code = src("RangeSlider.tsx");
    assert.match(code, /dragPointerRef\.current = event\.pointerId/);
    assert.match(code, /draggingRef\.current === null \|\| event\.pointerId !== dragPointerRef\.current/);
    const html = render(RangeSlider, { value: [20, 80], label: "Price" });
    assert.match(html, /value="20"/);
    assert.match(html, /value="80"/);
  });

  it("slider survives NaN value and inverted bounds", () => {
    const nan = render(Slider, { value: Number.NaN, label: "Level", showValue: true });
    assert.doesNotMatch(nan, /NaN/);
    assert.match(nan, /value="0"/);
    const inverted = render(Slider, { value: 25, min: 100, max: 0, label: "Level" });
    assert.match(inverted, /min="0"/);
    assert.match(inverted, /max="100"/);
    assert.match(inverted, /--fill:calc\(0\.75rem \+ \(100% - 1\.5rem\) \* 0\.25\)/);
  });
});
