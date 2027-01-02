import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ChatLauncher } from "../dist/ChatLauncher.js";

const render = (props, children) =>
  renderToStaticMarkup(React.createElement(ChatLauncher, props, children));

describe("ChatLauncher customizable props and events", () => {
  it("defaults to solid md with no gradient", () => {
    const html = render({});
    assert.match(html, /data-variant="solid"/);
    assert.match(html, /data-size="md"/);
    assert.match(html, /width:3.5rem;height:3.5rem/);
    assert.match(html, /background:var\(--stackdiorama-coral-strong\)/);
    assert.doesNotMatch(html, /linear-gradient/);
  });

  it("applies size, variant, color, background and radius", () => {
    const html = render({
      size: "lg",
      variant: "outline",
      color: "#123456",
      background: "#abcdef",
      radius: 12,
    });
    assert.match(html, /data-variant="outline"/);
    assert.match(html, /data-size="lg"/);
    assert.match(html, /width:4rem;height:4rem/);
    assert.match(html, /color:#123456/);
    assert.match(html, /background:#abcdef/);
    assert.match(html, /border-radius:12px/);

    const small = render({ size: "sm", variant: "ghost" });
    assert.match(small, /width:3rem;height:3rem/);
    assert.match(small, /background:transparent/);
  });

  it("gradient variant and gradient prop turn the gradient on and off", () => {
    const on = render({
      variant: "gradient",
      gradientFrom: "#111111",
      gradientTo: "#222222",
    });
    assert.match(on, /linear-gradient\(135deg, #111111, #222222\)/);

    const off = render({ variant: "gradient", gradient: false, background: "#333333" });
    assert.match(off, /background:#333333/);
    assert.doesNotMatch(off, /linear-gradient/);

    const forced = render({ gradient: true, gradientFrom: "#444444", gradientTo: "#555555" });
    assert.match(forced, /linear-gradient\(135deg, #444444, #555555\)/);
  });

  it("renders children in the open panel and root attributes", () => {
    const html = render(
      { open: true, attributes: { id: "launcher", "data-kind": "support" } },
      "Panel body",
    );
    assert.match(html, /id="launcher"/);
    assert.match(html, /data-kind="support"/);
    assert.match(html, /Panel body/);
    assert.match(html, /bottom:calc\(3\.5rem \+ 1rem\)/);
  });
});
