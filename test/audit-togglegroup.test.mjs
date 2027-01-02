import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ToggleGroup } from "../dist/ToggleGroup.js";

const options = [
  { value: "day", label: "Day", icon: React.createElement("svg") },
  { value: "week", label: "Week" },
  { value: "month", label: "Month", disabled: true },
];
const render = (props) =>
  renderToStaticMarkup(React.createElement(ToggleGroup, { options, ...props }));

describe("ToggleGroup audit", () => {
  it("renders the segmented radio group by default with a roving tab stop", () => {
    const html = render({ value: "week", label: "Range" });
    assert.match(html, /stackdiorama-toggle-group grid/);
    assert.match(html, /stackdiorama-toggle-group--segmented/);
    assert.match(html, /data-variant="segmented"/);
    assert.match(html, /role="radiogroup"/);
    assert.match(html, /aria-checked="true"[^>]*tabindex="0"|tabindex="0"[^>]*aria-checked="true"/);
    assert.equal((html.match(/tabindex="0"/g) ?? []).length, 1);
    assert.match(html, /stackdiorama-toggle-group__icon/);
  });

  it("keeps a tab stop when the selected option is disabled", () => {
    const html = render({ value: "month" });
    assert.equal((html.match(/tabindex="0"/g) ?? []).length, 1);
    assert.match(html, /aria-checked="true"[^>]*disabled=""|disabled=""[^>]*aria-checked="true"/);
  });

  it("renders multiple mode as pressed toggle buttons", () => {
    const html = render({ selectionMode: "multiple", value: ["day", "week"] });
    assert.match(html, /role="group"/);
    assert.equal((html.match(/aria-pressed="true"/g) ?? []).length, 2);
    assert.doesNotMatch(html, /role="radio"/);
  });

  it("renders solid and outline variants", () => {
    const solid = render({ variant: "solid", value: "day" });
    assert.match(solid, /stackdiorama-toggle-group--solid/);
    assert.match(solid, /background:var\(--stackdiorama-coral-strong\)/);

    const outline = render({ variant: "outline", value: "day", color: "#123456", radius: 12 });
    assert.match(outline, /stackdiorama-toggle-group--outline/);
    assert.match(outline, /border-color:#123456/);
    assert.match(outline, /color:#123456/);
    assert.match(outline, /border-radius:12px/);
    assert.doesNotMatch(outline, /background:#123456/);
  });

  it("honors color, background, gradient, radius, size, icon and children", () => {
    const html = render({
      value: "day",
      color: "#111111",
      gradient: true,
      gradientFrom: "#222222",
      gradientVia: "#333333",
      gradientTo: "#444444",
      radius: "999px",
      size: "lg",
      label: "Range",
      icon: React.createElement("svg", { "data-top-icon": "yes" }),
    }, );
    assert.match(html, /linear-gradient\(120deg, #222222, #333333 55%, #444444\)/);
    assert.match(html, /border-radius:999px/);
    assert.match(html, /background:#111111/);
    assert.match(html, /stackdiorama-toggle-group--lg/);
    assert.match(html, /data-top-icon="yes"/);

    const solid = render({ background: "#555555", gradient: false, radius: 20 });
    assert.match(solid, /background:#555555/);
    assert.doesNotMatch(solid, /linear-gradient/);
    assert.match(solid, /border-radius:20px/);
    assert.match(solid, /border-radius:17px/);

    const withChildren = renderToStaticMarkup(
      React.createElement(ToggleGroup, { options }, React.createElement("span", null, "Extra")),
    );
    assert.match(withChildren, />Extra</);
  });

  it("honors className, style, attributes and per-option customization", () => {
    const html = render({
      className: "my-wrap",
      style: { marginTop: 8 },
      attributes: { "data-testid": "range", id: "range-group", "aria-label": "Range options" },
      options: [
        { value: "day", label: "Day", className: "my-option", style: { letterSpacing: 1 } },
      ],
    });
    assert.match(html, /my-wrap/);
    assert.match(html, /margin-top:8px/);
    assert.match(html, /data-testid="range"/);
    assert.match(html, /id="range-group"[^>]*role="radiogroup"|role="radiogroup"[^>]*id="range-group"/);
    assert.match(html, /aria-label="Range options"/);
    assert.match(html, /my-option/);
    assert.match(html, /letter-spacing:1px/);
  });

  it("does not reference a hidden hint from aria-describedby", () => {
    const html = render({ hint: "Pick one", error: "Required" });
    assert.doesNotMatch(html, />Pick one</);
    assert.match(html, /aria-describedby="[^"]*-error"/);
    assert.doesNotMatch(html, /aria-describedby="[^"]*-hint/);
    assert.match(html, /role="alert"/);
  });

  it("declares and fires onChange and onValueChange together", () => {
    const source = readFileSync(new URL("../src/ToggleGroup.tsx", import.meta.url), "utf8");
    assert.match(source, /onChange\?: \(value: string \| string\[\] \| null\) => void;/);
    assert.match(source, /onValueChange\?: \(value: string \| string\[\] \| null\) => void;/);
    assert.match(source, /onChange\?\.\(next\);\s+onValueChange\?\.\(next\);/);
    // Arrow keys wrap around, and keyboard selection never clears
    // the active option under allowEmpty.
    assert.match(source, /% options\.length/);
    assert.match(source, /!multiple && !selected\.includes\(options\[index\]\.value\)/);
  });
});
