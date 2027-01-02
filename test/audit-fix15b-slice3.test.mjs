import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ProgressBar } from "../dist/ProgressBar.js";
import { Slider } from "../dist/Slider.js";

const src = readFileSync(new URL("../src/ProgressBar.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

describe("fix15b slice3 drag seek buffering sidebar dark rem", () => {
  it("buffered bar uses rem height, custom buffered color, touch-action none", () => {
    const html = renderToStaticMarkup(React.createElement(ProgressBar, {
      value: 30, variant: "buffered", bufferedValue: 70, bufferedColor: "#123456",
      color: "#ff0000", height: 16, onSeek: () => {},
    }));
    assert.match(html, /height:1rem/);
    assert.match(html, /stackdiorama-progress__buf[^>]*width:70%;background:#123456/);
    assert.match(html, /touch-action:none/);
    assert.match(html, /role="slider"/);
  });
  it("disabled seek bar is not a slider and reports aria-disabled", () => {
    const html = renderToStaticMarkup(React.createElement(ProgressBar, {
      value: 30, disabled: true, onSeek: () => {},
    }));
    assert.match(html, /role="progressbar"/);
    assert.match(html, /aria-disabled="true"/);
    assert.match(html, /data-disabled="true"/);
  });
  it("canvas mode honours height in rem and custom radius/background", () => {
    const html = renderToStaticMarkup(React.createElement(ProgressBar, {
      value: 30, variant: "buffered", mode: "canvas", bufferedValue: 80,
      height: 80, radius: 8, background: "#abcdef", onSeek: () => {},
    }));
    assert.match(html, /height:5rem/);
    assert.match(html, /touch-action:none/);
  });
  it("drag uses a ref (no stale preview) and seek lifecycle events chain attributes", () => {
    assert.match(src, /draggingRef\.current = true/);
    assert.match(src, /onSeekPreview\?\.\(toValue\(next\)\)/);
    assert.match(src, /attributes\?\.onPointerDown\?\./);
    assert.match(src, /attributes\?\.onKeyDown\?\./);
    assert.doesNotMatch(src, /touchAction: seekable[^}]*pan-y/);
  });
  it("slider numeric radius renders in rem", () => {
    const html = renderToStaticMarkup(React.createElement(Slider, { radius: 8, value: 10 }));
    assert.match(html, /--stackdiorama-slider-radius:0\.5rem/);
  });
  it("sidebar spacing is rem and navbar active works in dark", () => {
    const sidebar = css.slice(css.indexOf(".stackdiorama-sidebar {"), css.indexOf(".stackdiorama-bottom-nav {"));
    assert.match(sidebar, /padding: 1\.25rem 1rem 1\.75rem/);
    assert.doesNotMatch(sidebar, /\b(?:[2-9]|\d{2,})px\b/);
    assert.doesNotMatch(css, /background: #fff0f0/);
  });
});
