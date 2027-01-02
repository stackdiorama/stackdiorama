import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ColorPicker, normalizeHex } from "../dist/ColorPicker.js";

const render = (props, children) =>
  renderToStaticMarkup(React.createElement(ColorPicker, props, children));

describe("color picker", () => {
  it("normalizes hex values", () => {
    assert.equal(normalizeHex("#f5a"), "#FF55AA");
    assert.equal(normalizeHex("ff5a5f"), "#FF5A5F");
    assert.equal(normalizeHex("coral"), null);
  });

  it("renders swatches, preview and hex field in rem", () => {
    const html = render({ label: "Brand color", name: "brand" });
    assert.match(html, /role="radiogroup"/);
    assert.match(html, /aria-checked="true"/);
    assert.match(html, /width:2\.375rem;height:2\.375rem/);
    assert.match(html, /placeholder="#FF5A5F"/);
    assert.match(html, /type="hidden" name="brand" value="#FF5A5F"/);
    assert.doesNotMatch(html, /[0-9]px/);
  });

  it("applies variant, size, placeholder, icon and customization props", () => {
    const html = render({
      value: "#147a6b",
      variant: "filled",
      size: "lg",
      placeholder: "Hex value",
      customLabel: "Custom",
      icon: React.createElement("span", null, "icon"),
      color: "#123456",
      background: "#abcdef",
      radius: 8,
      className: "stackdiorama-custom",
      attributes: { "data-testid": "picker" },
    }, "Extra");
    assert.match(html, /data-variant="filled"/);
    assert.match(html, /data-size="lg"/);
    assert.match(html, /data-testid="picker"/);
    assert.match(html, /stackdiorama-custom/);
    assert.match(html, /stackdiorama-color-picker__icon/);
    assert.match(html, /placeholder="Hex value"/);
    assert.match(html, />Custom</);
    assert.match(html, /color:#123456/);
    assert.match(html, /background:#abcdef/);
    assert.match(html, /border-radius:0\.5rem/);
    assert.match(html, /width:2\.75rem;height:2\.75rem/);
    assert.match(html, /value="#147A6B"/);
    assert.match(html, /Extra/);
    const gradient = render({ gradient: true, gradientFrom: "#111111", gradientTo: "#222222" });
    assert.match(gradient, /linear-gradient\(135deg, #111111, #222222\)/);
  });

  it("uses theme tokens for error state so dark mode follows the device", () => {
    const html = render({ error: "Pick a color" });
    assert.match(html, /role="alert">Pick a color</);
    assert.match(html, /stackdiorama-danger/);
    assert.doesNotMatch(html, /#d92d20/i);
  });

  it("honors swatchSize, disabled and allowCustom", () => {
    assert.match(render({ swatchSize: 48 }), /width:3rem;height:3rem/);
    assert.match(render({ swatchSize: "2rem" }), /width:2rem;height:2rem/);
    assert.match(render({ disabled: true }), /disabled=""/);
    assert.doesNotMatch(render({ allowCustom: false }), /Custom hex/);
  });
});
