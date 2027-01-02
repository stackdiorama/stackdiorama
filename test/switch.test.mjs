import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Switch } from "../dist/Switch.js";

const render = (props, children) =>
  renderToStaticMarkup(React.createElement(Switch, props, children));

describe("Switch", () => {
  it("renders controlled state accessibly", () => {
    const html = render({ checked: true, label: "Automation" });
    assert.match(html, /role="switch"/);
    assert.match(html, /aria-checked="true"/);
    assert.match(html, /aria-label="Automation"/);
    assert.match(html, /stackdiorama-switch--checked/);
    assert.match(html, /translateX\(1\.375rem\)/);
  });

  it("supports uncontrolled defaultChecked", () => {
    assert.match(render({ label: "A" }), /aria-checked="false"/);
    assert.match(render({ label: "A", defaultChecked: true }), /aria-checked="true"/);
    // Controlled checked wins over defaultChecked.
    assert.match(render({ label: "A", checked: false, defaultChecked: true }), /aria-checked="false"/);
  });

  it("applies color when checked and background when unchecked", () => {
    assert.match(render({ checked: true, label: "A", color: "#123456" }), /background:#123456/);
    assert.doesNotMatch(render({ checked: false, label: "A", color: "#123456" }), /#123456/);
    assert.match(render({ checked: false, label: "A", background: "#654321" }), /background:#654321/);
    const both = render({ checked: true, label: "A", color: "#123456", background: "#654321" });
    assert.match(both, /background:#123456/);
    assert.doesNotMatch(both, /#654321/);
  });

  it("applies gradient to the checked track only", () => {
    const on = render({ checked: true, label: "A", gradient: true, gradientFrom: "#111111", gradientTo: "#222222" });
    assert.match(on, /linear-gradient\(135deg, #111111, #222222\)/);
    const off = render({ checked: false, label: "A", gradient: true, gradientFrom: "#111111", gradientTo: "#222222" });
    assert.doesNotMatch(off, /linear-gradient/);
    assert.match(render({ checked: true, label: "A", gradientFrom: "#111111" }), /linear-gradient/);
    assert.doesNotMatch(render({ checked: true, label: "A", gradient: false, gradientFrom: "#111111" }), /linear-gradient/);
  });

  it("applies radius, size, variant, className, style and attributes", () => {
    const html = render({
      checked: true, label: "A", radius: 6, size: "lg", variant: "outline",
      className: "extra", style: { opacity: 0.5 }, id: "sw1", title: "Toggle", "data-testid": "sw",
    });
    assert.match(html, /border-radius:6px/);
    assert.match(html, /border-radius:3px/);
    assert.match(html, /width:3\.75rem/);
    assert.match(html, /translateX\(1\.625rem\)/);
    assert.match(html, /data-variant="outline"/);
    assert.match(html, /border:0\.125rem solid var\(--stackdiorama-teal\)/);
    assert.match(html, /class="[^"]*extra/);
    assert.match(html, /opacity:0\.5/);
    assert.match(html, /id="sw1"/);
    assert.match(html, /data-testid="sw"/);
    assert.match(render({ checked: true, label: "A", variant: "soft" }), /color-mix\(in srgb, var\(--stackdiorama-teal\) 24%/);
  });

  it("renders thumb icons per state", () => {
    assert.match(render({ checked: true, label: "A", icon: "I" }), /stackdiorama-switch__icon[^>]*>I</);
    assert.match(render({ checked: true, label: "A", icon: "I", checkedIcon: "C" }), />C</);
    assert.match(render({ checked: false, label: "A", icon: "I", uncheckedIcon: "U" }), />U</);
  });

  it("shows children or label text and keeps an accessible name", () => {
    const child = render({ checked: false }, "Wi-Fi");
    assert.match(child, /stackdiorama-switch__label[^>]*>Wi-Fi</);
    assert.match(child, /aria-label="Wi-Fi"/);
    assert.match(render({ checked: false, label: "Wi-Fi", showLabel: true }), />Wi-Fi</);
    assert.doesNotMatch(render({ checked: false, label: "Wi-Fi" }), />Wi-Fi</);
    assert.match(render({ checked: false, label: "Wi-Fi", "aria-label": "Wireless" }), /aria-label="Wireless"/);
    const labelledBy = render({ checked: false, label: "Wi-Fi", "aria-labelledby": "lbl" });
    assert.match(labelledBy, /aria-labelledby="lbl"/);
    assert.doesNotMatch(labelledBy, /aria-label=/);
  });

  it("derives thumb radius from a string radius and uses gradient tokens by default", () => {
    assert.match(render({ checked: true, label: "A", radius: "8px" }), /border-radius:calc\(8px - 0\.1875rem\)/);
    assert.match(render({ checked: true, label: "A", gradient: true }), /var\(--stackdiorama-coral, #ff5a5f\)/);
    assert.match(render({ checked: true, label: "A" }), /box-sizing:border-box/);
    // A custom track width moves the thumb to the custom end.
    assert.match(render({ checked: true, label: "A", style: { width: "5rem" } }), /translateX\(calc\(5rem - 1\.5rem - 0\.375rem\)\)/);
  });

  it("renders disabled state", () => {
    const html = render({ checked: true, label: "A", disabled: true }, "A");
    assert.match(html, /disabled=""/);
    assert.match(html, /stackdiorama-switch--disabled/);
    assert.match(html, /cursor-not-allowed/);
  });
});
