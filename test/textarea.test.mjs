import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Textarea } from "../dist/Textarea.js";

const render = (props, children) => renderToStaticMarkup(React.createElement(Textarea, props, children));

describe("textarea", () => {
  it("renders label, placeholder, rows, name and children", () => {
    const html = render(
      { id: "bio", label: "Bio", placeholder: "Tell us", rows: 6, name: "bio", required: true },
      React.createElement("span", null, "extra"),
    );
    assert.match(html, /<label[^>]*for="bio"[^>]*>Bio<\/label>/);
    assert.match(html, /placeholder="Tell us"/);
    assert.match(html, /rows="6"/);
    assert.match(html, /name="bio"/);
    assert.match(html, /required=""/);
    assert.match(html, /extra/);
    assert.match(html, /data-variant="outline"/);
    assert.match(html, /data-size="md"/);
  });

  it("supports controlled value with counter and uncontrolled defaultValue", () => {
    const controlled = render({ value: "hello", maxLength: 10, onChange: () => {} });
    assert.match(controlled, />hello<\/textarea>/);
    assert.match(controlled, /5\/10/);
    const uncontrolled = render({ defaultValue: "draft", maxLength: 10 });
    assert.match(uncontrolled, />draft<\/textarea>/);
    assert.match(uncontrolled, /5\/10/);
  });

  it("applies variant, size, icon, className and style without leaking props", () => {
    const html = render({
      variant: "filled",
      size: "lg",
      icon: React.createElement("svg", { "data-icon": "pen" }),
      className: "my-area",
      style: { color: "rgb(1, 2, 3)" },
      radius: 4,
    });
    assert.match(html, /stackdiorama-textarea--filled/);
    assert.match(html, /stackdiorama-textarea--lg/);
    assert.match(html, /data-icon="pen"/);
    assert.match(html, /my-area/);
    assert.match(html, /color:rgb\(1, 2, 3\)/);
    assert.match(html, /border-radius:4px/);
    assert.doesNotMatch(html, /\s(variant|icon|size)=/);
  });

  it("applies color, background and gradient customization", () => {
    assert.match(render({ color: "#111111", background: "#eeeeee" }), /color:#111111/);
    assert.match(render({ color: "#111111", background: "#eeeeee" }), /background:#eeeeee/);
    const gradient = render({ gradient: true, gradientFrom: "#000000", gradientTo: "#ffffff" });
    assert.match(gradient, /linear-gradient\(135deg, #000000, #ffffff\)/);
    const styleWins = render({ gradient: true, style: { background: "#123456" } });
    assert.match(styleWins, /background:#123456/);
  });

  it("links only the rendered message through aria-describedby", () => {
    const html = render({ id: "bio", hint: "Be brief", error: "Required" });
    assert.match(html, /aria-describedby="bio-error"/);
    assert.match(html, /aria-invalid="true"/);
    assert.match(html, /id="bio-error" role="alert">Required<\/span>/);
    assert.doesNotMatch(html, /bio-hint/);
    const hintOnly = render({ id: "bio", hint: "Be brief", "aria-describedby": "external" });
    assert.match(hintOnly, /aria-describedby="external bio-hint"/);
  });

  it("supports error border only and disabled state", () => {
    const html = render({ error: true, hint: "Be brief", disabled: true });
    assert.match(html, /stackdiorama-input--error/);
    assert.match(html, /aria-invalid="true"/);
    assert.match(html, /Be brief/);
    assert.match(html, /disabled=""/);
    assert.doesNotMatch(html, /role="alert"/);
  });

  it("supports showCount alias without leaking it, and flags over-limit counters", () => {
    const alias = render({ id: "bio", showCount: true, defaultValue: "hi" });
    assert.match(alias, /id="bio-counter">2<\/span>/);
    assert.match(alias, /aria-describedby="bio-counter"/);
    assert.doesNotMatch(alias, /showcount/i);
    const off = render({ showCount: true, counter: false, maxLength: 10, defaultValue: "hi" });
    assert.doesNotMatch(off, /2\/10/);
    const over = render({ id: "bio", value: "hello world", maxLength: 5, onChange: () => {} });
    assert.match(over, /11\/5/);
    assert.match(over, /--stackdiorama-danger/);
  });
});
