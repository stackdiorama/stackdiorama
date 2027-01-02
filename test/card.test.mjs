import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Card } from "../dist/Card.js";

describe("card", () => {
  it("renders children with default styling and no focus affordance", () => {
    const html = renderToStaticMarkup(React.createElement(Card, null, "Body"));
    assert.match(html, /Body/);
    assert.match(html, /p-\[1\.25rem\]/);
    assert.doesNotMatch(html, /tabindex/);
    assert.doesNotMatch(html, /focus-visible/);
    assert.doesNotMatch(html, /overflow-hidden/);
  });

  it("supports gradient, color, background, radius, size and elevation", () => {
    const gradient = renderToStaticMarkup(
      React.createElement(
        Card,
        { gradient: true, gradientFrom: "#111111", gradientTo: "#222222", radius: 4 },
        "x",
      ),
    );
    assert.match(gradient, /linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(gradient, /border-radius:4px/);

    const solid = renderToStaticMarkup(
      React.createElement(
        Card,
        {
          gradient: false,
          background: "#333333",
          color: "#444444",
          size: "lg",
          elevation: "none",
        },
        "x",
      ),
    );
    assert.match(solid, /background:#333333/);
    assert.match(solid, /color:#444444/);
    assert.match(solid, /p-\[1\.75rem\]/);
    assert.match(solid, /box-shadow:none/);
    assert.doesNotMatch(solid, /linear-gradient/);
  });

  it("renders icon, title, subtitle, media and footer slots", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        Card,
        {
          icon: React.createElement("span", null, "I"),
          title: "Title",
          subtitle: "Sub",
          media: React.createElement("img", { alt: "Cover", src: "/cover.png" }),
          footer: "Foot",
          className: "custom-card",
          "data-testid": "card-1",
        },
        "Body",
      ),
    );
    for (const text of ["I", "Title", "Sub", "Body", "Foot", "custom-card"]) {
      assert.match(html, new RegExp(text));
    }
    assert.match(html, /data-testid="card-1"/);
    assert.match(html, /alt="Cover"/);
    assert.doesNotMatch(html, /overflow-hidden/);
  });

  it("forwards events and makes clickable cards keyboard accessible", () => {
    const calls = [];
    const element = Card({
      onClick: () => calls.push("click"),
      onHover: () => calls.push("hover"),
      onHoverChange: (hovered) => calls.push(`hover:${hovered}`),
      onMouseEnter: () => calls.push("enter"),
      onMouseLeave: () => calls.push("leave"),
      children: "x",
    });
    assert.equal(element.props.role, "button");
    assert.equal(element.props.tabIndex, 0);
    element.props.onMouseEnter({});
    element.props.onMouseLeave({});
    element.props.onClick({ preventDefault() {} });
    assert.deepEqual(calls, ["enter", "hover", "hover:true", "leave", "hover:false", "click"]);
  });

  it("blocks activation while disabled", () => {
    const calls = [];
    const element = Card({
      disabled: true,
      onClick: () => calls.push("click"),
      children: "x",
    });
    assert.equal(element.props.role, undefined);
    assert.equal(element.props.tabIndex, undefined);
    assert.equal(element.props["aria-disabled"], true);
    element.props.onClick({
      preventDefault: () => calls.push("prevented"),
      stopPropagation: () => calls.push("stopped"),
    });
    assert.deepEqual(calls, ["prevented", "stopped"]);
  });
  it("keeps explicit style winning over gradient and ignores undefined style values", () => {
    const covered = renderToStaticMarkup(
      React.createElement(Card, { gradient: true, gradientVia: "#00ff00", style: { backgroundColor: "#123456" } }, "x"),
    );
    assert.doesNotMatch(covered, /linear-gradient/);
    assert.match(covered, /background-color:#123456/);
    const via = renderToStaticMarkup(
      React.createElement(Card, { gradient: true, gradientVia: "#00ff00", gradientAngle: Number.NaN }, "x"),
    );
    assert.match(via, /linear-gradient\(135deg, var\(--stackdiorama-coral, #ff5a5f\), #00ff00, var\(--stackdiorama-orange, #ff8a47\)\)/);
    const undef = renderToStaticMarkup(
      React.createElement(Card, { background: "#abcdef", style: { background: undefined } }, "x"),
    );
    assert.match(undef, /background:#abcdef/);
  });

  it("renders no empty slots or gaps for null media, title and footer", () => {
    const html = renderToStaticMarkup(
      React.createElement(Card, { media: null, title: null, footer: false }, "Body"),
    );
    assert.match(html, /p-\[1\.25rem\]/);
    assert.doesNotMatch(html, /mt-\[1rem\]/);
    assert.doesNotMatch(html, /mt-\[0\.75rem\]/);
  });

  it("does not report hover or stay focusable while disabled, and Space repeat does not reactivate", () => {
    const calls = [];
    const disabled = Card({
      disabled: true,
      tabIndex: 0,
      onHoverChange: (hovered) => calls.push(`hover:${hovered}`),
      children: "x",
    });
    assert.equal(disabled.props.tabIndex, undefined);
    disabled.props.onMouseLeave({});
    assert.deepEqual(calls, []);

    let clicks = 0;
    const enabled = Card({ onClick: () => { clicks += 1; }, children: "x" });
    const target = { click: () => { clicks += 1; } };
    const space = { key: " ", repeat: true, defaultPrevented: false, target, currentTarget: target, preventDefault() {} };
    enabled.props.onKeyDown(space);
    assert.equal(clicks, 0);
    enabled.props.onKeyDown({ ...space, repeat: false });
    assert.equal(clicks, 1);
  });
});
