import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Drawer } from "../dist/Drawer.js";

const source = readFileSync(new URL("../src/Drawer.tsx", import.meta.url), "utf8");

describe("Drawer", () => {
  it("exposes open, close, backdrop, escape and drag events", () => {
    for (const name of [
      "onOpen", "onClose", "onOpenChange", "onBackdropClick", "onEscape",
      "onCloseClick", "onDragStart", "onDrag", "onDragEnd",
    ]) {
      assert.match(source, new RegExp(`${name}\\?:`), name);
    }
    assert.match(source, /onBackdropClick\?\.\(event\)/);
    assert.match(source, /onEscape\?\.\(event\)/);
    assert.match(source, /onOpenChange\?\.\(false\)/);
  });

  it("renders panel, children and actions with customization props", () => {
    const html = renderToStaticMarkup(React.createElement(Drawer, {
      open: true,
      title: "Menu",
      description: "Pick a page",
      side: "right",
      color: "#111111",
      background: "#222222",
      radius: 12,
      width: 320,
      className: "custom-drawer",
      style: { padding: 24 },
      attributes: { "data-testid": "drawer", className: "attr-drawer" },
      actions: React.createElement("button", { type: "button" }, "Done"),
      onClose() {},
    }, React.createElement("nav", null, "Links")));
    assert.match(html, /stackdiorama-drawer__panel/);
    assert.match(html, /stackdiorama-drawer__backdrop/);
    assert.match(html, /right-\[0\]/);
    assert.match(html, /role="dialog"/);
    assert.match(html, /aria-labelledby="[^"]+"/);
    assert.match(html, /<b id="[^"]+" class="stackdiorama-drawer__title">Menu<\/b>/);
    assert.match(html, /aria-describedby="[^"]+"/);
    assert.match(html, /data-testid="drawer"/);
    assert.match(html, /custom-drawer/);
    assert.match(html, /attr-drawer/);
    assert.match(html, /color:#111111/);
    assert.match(html, /background:#222222/);
    assert.match(html, /border-radius:12px/);
    assert.match(html, /width:20rem/);
    assert.match(html, /padding:24px/);
    assert.match(html, />Links</);
    assert.match(html, />Done</);
    assert.match(html, /aria-label="Close"/);
  });

  it("renders gradient colors and lets explicit style win", () => {
    const gradient = renderToStaticMarkup(React.createElement(Drawer, {
      open: true, title: "Menu", gradient: true,
      gradientFrom: "#111111", gradientVia: "#222222", gradientTo: "#333333",
      gradientAngle: 90, onClose() {},
    }));
    assert.match(gradient, /linear-gradient\(90deg, #111111, #222222 55%, #333333\)/);

    const styled = renderToStaticMarkup(React.createElement(Drawer, {
      open: true, title: "Menu", gradient: true,
      style: { background: "#abcdef" }, onClose() {},
    }));
    assert.match(styled, /background:#abcdef/);
    assert.doesNotMatch(styled, /linear-gradient/);
  });

  it("customizes the backdrop and keeps the slide transform authoritative", () => {
    const html = renderToStaticMarkup(React.createElement(Drawer, {
      open: true, title: "Menu", side: "left",
      backdropClassName: "custom-backdrop",
      backdropStyle: { background: "rgba(0,0,0,.2)" },
      style: { transform: "scale(2)" },
      closeIcon: React.createElement("span", null, "X"),
      closeLabel: "Dismiss",
      onClose() {},
    }));
    assert.match(html, /custom-backdrop/);
    assert.match(html, /background:rgba\(0,0,0,\.2\)/);
    assert.match(html, /transform:translateX\(-105%\)/);
    assert.doesNotMatch(html, /scale\(2\)/);
    assert.match(html, /aria-label="Dismiss"/);
    assert.match(html, />X</);
  });

  it("lets an explicit background longhand win over the gradient", () => {
    const html = renderToStaticMarkup(React.createElement(Drawer, {
      open: true, title: "Menu", gradient: true,
      style: { backgroundColor: "#abcdef" }, onClose() {},
    }));
    assert.match(html, /background-color:#abcdef/);
    assert.doesNotMatch(html, /linear-gradient/);
  });

  it("clears a pending close on reopen and ignores clicks while closing", () => {
    assert.match(source, /if \(timer\.current\) clearTimeout\(timer\.current\);/);
    assert.match(source, /closing \? "pointer-events-none"/);
    assert.match(source, /if \(!wasOpen\.current\) callbacks\.current\.onOpen\?\.\(\)/);
  });

  it("renders nothing while closed and hides close without a close handler", () => {
    assert.equal(renderToStaticMarkup(React.createElement(Drawer, {
      open: false, title: "Menu",
    })), "");
    const html = renderToStaticMarkup(React.createElement(Drawer, {
      open: true, title: "Menu",
    }));
    assert.doesNotMatch(html, /aria-label="Close"/);
  });
});
