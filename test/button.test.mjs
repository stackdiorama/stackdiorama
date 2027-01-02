import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Button } from "../dist/Button.js";

const render = (props, children = "Go") =>
  renderToStaticMarkup(React.createElement(Button, props, children));

describe("Button", () => {
  it("renders the gradient variant as a gradient", () => {
    const html = render({ variant: "gradient" });
    assert.match(html, /background:linear-gradient\(120deg, var\(--stackdiorama-coral\), var\(--stackdiorama-orange\) 55%, var\(--stackdiorama-gold\)\)/);
  });

  it("turns the gradient on and off on any variant", () => {
    const on = render({
      variant: "bordered",
      gradient: true,
      gradientFrom: "#111111",
      gradientTo: "#222222",
    });
    assert.match(on, /linear-gradient\(120deg, #111111, var\(--stackdiorama-orange\) 55%, #222222\)/);
    // The bordered variant keeps its border under the gradient.
    assert.match(on, /border:0\.09375rem solid var\(--stackdiorama-coral\)/);

    const off = render({ variant: "gradient", gradient: false, background: "#333333" });
    assert.match(off, /background:#333333/);
    assert.doesNotMatch(off, /linear-gradient/);
  });

  it("keeps color effective next to background", () => {
    const html = render({ color: "#111111", background: "#eeeeee" });
    assert.match(html, /background:#eeeeee/);
    assert.match(html, /color:#111111/);
    const explicit = render({ color: "#111111", background: "#eeeeee", textColor: "#444444" });
    assert.match(explicit, /color:#444444/);
  });

  it("renders the bordered variant with an independent border color", () => {
    const html = render({ variant: "bordered", color: "#111111", borderColor: "#222222", borderWidth: 3 });
    assert.match(html, /border:0.1875rem solid #222222/);
    assert.match(html, /color:#111111/);
    assert.match(html, /data-variant="bordered"/);
  });

  it("renders left and right icons together and keeps icon/iconPosition working", () => {
    const both = render({
      leftIcon: React.createElement("span", null, "L"),
      rightIcon: React.createElement("span", null, "R"),
    });
    assert.match(both, />L<.*>Go<.*>R</s);

    const legacy = render({ icon: React.createElement("span", null, "R"), iconPosition: "right" });
    assert.match(legacy, />Go<.*>R</s);
  });

  it("forwards native attributes and event handlers", () => {
    const onClick = () => {};
    const element = Button({ onClick, title: "Hint", "data-track": "cta" });
    assert.equal(element.props.onClick, onClick);
    assert.equal(element.props.type, "button");

    const html = render({ title: "Hint", "data-track": "cta", "aria-label": "Go now", className: "extra-class" });
    assert.match(html, /title="Hint"/);
    assert.match(html, /data-track="cta"/);
    assert.match(html, /aria-label="Go now"/);
    assert.match(html, /extra-class/);
  });

  it("lets radius win over pill and style win over props", () => {
    assert.match(render({ pill: true, radius: 4 }), /border-radius:0.25rem/);
    assert.match(render({ pill: true }), /border-radius:62.4375rem/);
    assert.match(
      render({ background: "#111111", style: { background: "#222222" } }),
      /background:#222222/,
    );
  });

  it("renders loading as busy and disabled, with a custom spinner", () => {
    const html = render({
      loading: true,
      "aria-busy": false,
      spinner: React.createElement("span", null, "wait"),
    });
    assert.match(html, /disabled=""/);
    assert.match(html, /aria-busy="true"/);
    assert.match(html, /data-loading="true"/);
    assert.match(html, />wait</);
  });

  it("renders falsy-but-valid children", () => {
    assert.match(render({}, 0), />0</);
  });
});
