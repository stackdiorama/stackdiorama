import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Combobox } from "../dist/Combobox.js";

const options = [
  { value: "rock", label: "Rock" },
  { value: "jazz", label: "Jazz", disabled: true },
];

describe("combobox", () => {
  it("renders prefixed classes, placeholder, chevron and children", () => {
    const html = renderToStaticMarkup(React.createElement(
      Combobox,
      { label: "Genre", options, placeholder: "Pick a genre", className: "extra" },
      React.createElement("span", null, "child"),
    ));
    assert.match(html, /stackdiorama-combobox[ "]/);
    assert.match(html, /stackdiorama-combobox__label/);
    assert.match(html, /stackdiorama-combobox__field/);
    assert.match(html, /stackdiorama-combobox__input/);
    assert.match(html, /stackdiorama-combobox__chevron/);
    assert.match(html, /placeholder="Pick a genre"/);
    assert.match(html, /extra/);
    assert.match(html, /child/);
  });

  it("applies color, background, gradient, radius, style and attributes", () => {
    const html = renderToStaticMarkup(React.createElement(Combobox, {
      "aria-label": "Genre",
      options,
      color: "#111111",
      gradient: true,
      gradientFrom: "#222222",
      gradientTo: "#333333",
      radius: 4,
      style: { marginTop: 8 },
      attributes: { "data-testid": "genre", className: "from-attributes" },
    }));
    assert.match(html, /--stackdiorama-accent:#111111/);
    assert.match(html, /linear-gradient\(135deg, #222222, #333333\)/);
    assert.match(html, /border-radius:0\.25rem/);
    assert.match(html, /margin-top:8px/);
    assert.match(html, /data-testid="genre"/);
    assert.match(html, /from-attributes/);

    const solid = renderToStaticMarkup(React.createElement(Combobox, {
      "aria-label": "Genre", options, background: "#444444",
    }));
    assert.match(solid, /background:#444444/);
  });

  it("renders the open list with prefixed option classes", () => {
    const html = renderToStaticMarkup(React.createElement(Combobox, {
      label: "Genre", options, defaultOpen: true, defaultValue: "rock",
    }));
    assert.match(html, /stackdiorama-combobox--open/);
    assert.match(html, /stackdiorama-combobox__list/);
    assert.match(html, /stackdiorama-combobox__option--selected/);
    assert.match(html, /stackdiorama-combobox__option--disabled/);
    assert.match(html, /aria-expanded="true"/);
  });

  it("declares and wires the event props", () => {
    const source = readFileSync(new URL("../src/Combobox.tsx", import.meta.url), "utf8");
    for (const prop of [
      "onChange", "onSelect", "onInputChange", "onSearch", "onClear",
      "onOpenChange", "onOpen", "onClose", "onFocus", "onBlur", "onKeyDown", "onClick",
    ]) {
      assert.match(source, new RegExp(`^\\s+${prop}\\?:`, "m"), `missing ${prop}`);
      assert.match(source, new RegExp(`${prop}(?:Prop)?\\?\\.\\(`), `${prop} is never called`);
    }
  });

  it("renders variant, size, helper, gradientVia and rem sizing", () => {
    const html = renderToStaticMarkup(React.createElement(Combobox, {
      "aria-label": "Genre", options, variant: "filled", size: "lg",
      helper: "Pick one", gradient: true, gradientFrom: "#111111",
      gradientVia: "#222222", gradientTo: "#333333", gradientAngle: 90,
      defaultValue: "custom", allowCustomValue: true,
    }));
    assert.match(html, /stackdiorama-combobox--filled/);
    assert.match(html, /stackdiorama-combobox--lg/);
    assert.match(html, /data-variant="filled"/);
    assert.match(html, /data-size="lg"/);
    assert.match(html, /h-\[3\.25rem\]/);
    assert.match(html, /Pick one/);
    assert.match(html, /linear-gradient\(90deg, #111111, #222222, #333333\)/);
    assert.match(html, /value="custom"/);

    const source = readFileSync(new URL("../src/Combobox.tsx", import.meta.url), "utf8");
    // Hairline borders and the mobile breakpoint stay in px; spacing and
    // type sizes are rem, and colors come from theme tokens (dark mode
    // follows prefers-color-scheme, nothing forces light).
    for (const match of source.matchAll(/[0-9.]+px/g)) {
      assert.ok(false, `px size ${match[0]}`);
    }
    assert.doesNotMatch(source, /color-scheme:\s*light|bg-white|\[background:#/);
    assert.match(source, /attributes\?\.onClick\?\.\(event\);\s+onClick\?\.\(event\);/);
    assert.match(source, /attributes\?\.onBlur\?\.\(event\);/);
  });
});
