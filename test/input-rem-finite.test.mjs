import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Input } from "../dist/Input.js";

const render = (props) => renderToStaticMarkup(React.createElement(Input, props));

describe("input rem and finite values", () => {
  it("uses rem sizing with no px classes", () => {
    const html = render({ id: "email", label: "Email", type: "password", hint: "Hint" });
    assert.match(html, /h-\[2\.875rem\]/);
    assert.match(html, /max-\[45rem\]:text-\[1rem\]/);
    assert.doesNotMatch(html, /[0-9]px/);
  });

  it("falls back for non-finite gradient angle and radius", () => {
    const html = render({ gradient: true, gradientAngle: NaN, radius: Infinity });
    assert.match(html, /linear-gradient\(135deg,/);
    assert.match(html, /border-radius:0\.5625rem/);
    assert.doesNotMatch(html, /NaN|Infinity/);
  });

  it("converts a numeric radius to rem", () => {
    assert.match(render({ radius: 16 }), /border-radius:1rem/);
  });
});
