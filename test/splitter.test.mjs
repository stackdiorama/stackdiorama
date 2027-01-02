import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Splitter } from "../dist/Splitter.js";

const render = (props, ...children) =>
  renderToStaticMarkup(React.createElement(Splitter, props, ...children));

describe("Splitter", () => {
  it("renders two children as panes with a labelled separator", () => {
    const html = render(null, "Left pane", "Right pane");
    assert.match(html, /stackdiorama-splitter/);
    assert.match(html, /role="separator"/);
    assert.match(html, /aria-label="Resize panes"/);
    assert.match(html, /aria-valuenow="50"/);
    assert.match(html, /aria-valuetext="50%"/);
    assert.match(html, /width:50%/);
    assert.equal(html.match(/Left pane/g).length, 1);
    assert.equal(html.match(/Right pane/g).length, 1);
  });

  it("does not duplicate children when first or second is given", () => {
    const html = render({ first: "First prop" }, "Child one", "Child two");
    assert.equal(html.match(/First prop/g).length, 1);
    assert.equal(html.match(/Child one/g).length, 1);
    assert.equal(html.match(/Child two/g).length, 1);
  });

  it("clamps size and swaps inverted limits", () => {
    const html = render({ size: 95, minSize: 90, maxSize: 10 }, "a", "b");
    assert.match(html, /aria-valuemin="10"/);
    assert.match(html, /aria-valuemax="90"/);
    assert.match(html, /width:90%/);
  });

  it("applies variant, handleSize, icon and handle styling", () => {
    const line = render({ variant: "line" }, "a", "b");
    assert.match(line, /data-variant="line"/);
    assert.match(line, /width:0\.375rem/);

    const custom = render(
      {
        handleSize: 20,
        icon: React.createElement("span", null, "grip-icon"),
        handleClassName: "my-handle",
        handleStyle: { background: "#123456" },
      },
      "a",
      "b",
    );
    assert.match(custom, /width:20px/);
    assert.match(custom, /grip-icon/);
    assert.match(custom, /my-handle/);
    assert.match(custom, /background:#123456/);
  });

  it("applies customization props, className, style and data attributes", () => {
    const html = render(
      {
        color: "#111111",
        gradient: true,
        gradientFrom: "#222222",
        gradientTo: "#333333",
        radius: 4,
        className: "my-splitter",
        style: { minHeight: 320 },
        attributes: { "data-testid": "splitter", id: "splitter-1" },
      },
      "a",
      "b",
    );
    assert.match(html, /color:#111111/);
    assert.match(html, /linear-gradient\(135deg, #222222, #333333\)/);
    assert.match(html, /border-radius:4px/);
    assert.match(html, /my-splitter/);
    assert.match(html, /min-height:320px/);
    assert.match(html, /data-testid="splitter"/);
    assert.match(html, /id="splitter-1"/);

    const solid = render({ gradient: false, background: "#444444" }, "a", "b");
    assert.match(solid, /background:#444444/);
    assert.doesNotMatch(solid, /linear-gradient/);
  });

  it("stacks panes and sizes by height when vertical and disabled", () => {
    const html = render({ orientation: "vertical", size: 30, disabled: true }, "a", "b");
    assert.match(html, /flex-col/);
    assert.match(html, /height:30%/);
    assert.match(html, /aria-orientation="horizontal"/);
    assert.match(html, /aria-disabled="true"/);
    assert.match(html, /tabindex="-1"/);
    // Percentage pane heights need a definite container height.
    assert.match(html, /height:20rem/);
  });

  it("falls back to default limits for non-finite min and max", () => {
    const html = render({ size: 50, minSize: NaN, maxSize: Infinity }, "a", "b");
    assert.match(html, /aria-valuemin="10"/);
    assert.match(html, /aria-valuemax="90"/);
    assert.match(html, /width:50%/);
  });
});
