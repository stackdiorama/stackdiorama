import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Divider } from "../dist/Divider.js";

describe("Divider", () => {
  it("renders a prefixed horizontal bar by default", () => {
    const html = renderToStaticMarkup(React.createElement(Divider));
    assert.match(html, /^<hr /);
    assert.match(html, /stackdiorama-divider--horizontal/);
    assert.match(html, /aria-orientation="horizontal"/);
  });

  it("renders a prefixed vertical separator", () => {
    const html = renderToStaticMarkup(
      React.createElement(Divider, { orientation: "vertical" }),
    );
    assert.match(html, /stackdiorama-divider--vertical/);
    assert.match(html, /role="separator"/);
    assert.match(html, /aria-orientation="vertical"/);
  });

  it("paints the bar from color, background, gradient and radius", () => {
    const solid = renderToStaticMarkup(
      React.createElement(Divider, { color: "#111111", radius: 2 }),
    );
    assert.match(solid, /background:#111111/);
    assert.match(solid, /border-radius:2px/);

    const background = renderToStaticMarkup(
      React.createElement(Divider, {
        color: "#111111",
        background: "#222222",
      }),
    );
    assert.match(background, /background:#222222/);

    const gradient = renderToStaticMarkup(
      React.createElement(Divider, {
        gradient: true,
        gradientFrom: "#111111",
        gradientTo: "#222222",
      }),
    );
    assert.match(gradient, /linear-gradient\(135deg, #111111, #222222\)/);
  });

  it("does not repaint a disabled gradient coral", () => {
    const html = renderToStaticMarkup(
      React.createElement(Divider, {
        gradient: false,
        attributes: {
          style: { background: "linear-gradient(135deg, #111111, #222222)" },
        },
      }),
    );
    assert.doesNotMatch(html, /linear-gradient|stackdiorama-coral/);
  });

  it("labels from label or children, including a zero label", () => {
    const labelled = renderToStaticMarkup(
      React.createElement(Divider, { label: "Or" }),
    );
    assert.match(labelled, /stackdiorama-divider--label/);
    assert.match(labelled, />Or</);

    const zero = renderToStaticMarkup(
      React.createElement(Divider, null, 0),
    );
    assert.match(zero, /stackdiorama-divider--label/);
    assert.match(zero, />0</);
  });

  it("paints label lines from background while color colors the text", () => {
    const html = renderToStaticMarkup(
      React.createElement(Divider, {
        label: "Or",
        color: "#111111",
        background: "#222222",
      }),
    );
    assert.match(html, /--stackdiorama-divider-line:#222222/);
    assert.match(html, /color:#111111/);
  });

  it("renders a vertical label with real line spans", () => {
    const html = renderToStaticMarkup(
      React.createElement(Divider, {
        label: "Or",
        orientation: "vertical",
        gradient: true,
        gradientFrom: "#111111",
        gradientTo: "#222222",
        radius: 2,
      }),
    );
    assert.match(html, /stackdiorama-divider--label-vertical/);
    assert.match(html, /flex-col/);
    assert.equal(html.match(/stackdiorama-divider__line/g).length, 2);
    assert.match(html, /background:linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(html, /border-radius:2px/);
    assert.match(html, />Or</);
  });

  it("merges className, attributes and style with style winning", () => {
    const html = renderToStaticMarkup(
      React.createElement(Divider, {
        className: "mine",
        color: "#111111",
        style: { background: "#333333" },
        attributes: { className: "from-attributes", "data-kind": "rule" },
      }),
    );
    assert.match(html, /from-attributes mine/);
    assert.match(html, /data-kind="rule"/);
    assert.match(html, /background:#333333/);
  });

  it("chains attributes and top-level event handlers", () => {
    const calls = [];
    const element = Divider({
      label: "Or",
      onClick: () => calls.push("prop"),
      onMouseEnter: () => calls.push("enter"),
      attributes: { onClick: () => calls.push("attributes") },
    });
    element.props.onClick({});
    element.props.onMouseEnter({});
    assert.deepEqual(calls, ["attributes", "prop", "enter"]);
  });

  it("rounds the labelled lines, not the row, and follows theme tokens", () => {
    const html = renderToStaticMarkup(
      React.createElement(Divider, { label: "Or", gradient: true, radius: 2 }),
    );
    assert.match(html, /--stackdiorama-divider-radius:2px/);
    assert.doesNotMatch(html, /border-radius/);
    assert.match(html, /var\(--stackdiorama-coral, #ff5a5f\)/);
    assert.match(html, /var\(--stackdiorama-orange, #ff8a47\)/);
  });

  it("does not paint a disabled gradient across a labelled row", () => {
    const html = renderToStaticMarkup(
      React.createElement(Divider, {
        label: "Or",
        gradient: false,
        attributes: {
          style: { background: "linear-gradient(135deg, #111111, #222222)" },
        },
      }),
    );
    assert.doesNotMatch(html, /linear-gradient/);
  });

  it("stretches a plain vertical divider in a flex row", () => {
    const html = renderToStaticMarkup(
      React.createElement(Divider, { orientation: "vertical" }),
    );
    assert.match(html, /min-h-\[1\.2em\]/);
    assert.match(html, /align-self:stretch/);
  });
});
