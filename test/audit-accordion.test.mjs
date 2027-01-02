import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Accordion } from "../dist/Accordion.js";

const source = readFileSync(new URL("../src/Accordion.tsx", import.meta.url), "utf8");
const items = [
  { id: "install", title: "How to install", content: React.createElement("a", { href: "/install/" }, "Install") },
  { id: "usage", title: "Usage", content: "Import a component." },
  { id: "soon", title: "Coming soon", content: "Later.", disabled: true },
];
const render = (props = {}) => renderToStaticMarkup(React.createElement(Accordion, { items, ...props }));

describe("audit: Accordion events", () => {
  it("declares and wires onToggle, onChange and onOpenChange", () => {
    for (const name of ["onToggle", "onChange", "onOpenChange"]) {
      assert.match(source, new RegExp(`${name}\\?:`), name);
      assert.match(source, new RegExp(`${name}\\?\\.\\(`), `${name} is never called`);
    }
    assert.match(source, /if \(items\[index\]\?\.disabled\) return;/);
  });

  it("wires headers to panels and keeps closed panels inert", () => {
    const html = render();
    assert.match(html, /aria-expanded="true"/);
    assert.match(html, /aria-expanded="false"/);
    const controls = [...html.matchAll(/aria-controls="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(controls.length, 3);
    for (const id of controls) assert.match(html, new RegExp(`id="${id}" role="region"`));
    // Closed panels are inert so their links leave the tab order.
    assert.equal((html.match(/inert=""/g) ?? []).length, 2);
    assert.match(html, /disabled=""/);
  });

  it("normalizes duplicate, stale and single-mode open indexes", () => {
    const single = render({ openIndexes: [1, 1, 99] });
    assert.equal((single.match(/aria-expanded="true"/g) ?? []).length, 1);
    const multiple = render({ allowMultiple: true, openIndexes: [0, 1, 1, -1] });
    assert.equal((multiple.match(/aria-expanded="true"/g) ?? []).length, 2);
  });
});

describe("audit: Accordion customization", () => {
  it("applies color, background, gradient, radius, className, style and attributes", () => {
    const html = render({
      color: "#123456", background: "#abcdef", radius: 12, className: "custom-accordion",
      style: { marginTop: 4 },
      attributes: { id: "faq", "data-kind": "docs", className: "from-attributes" },
    });
    assert.match(html, /id="faq"/);
    assert.match(html, /data-kind="docs"/);
    assert.match(html, /custom-accordion/);
    assert.match(html, /from-attributes/);
    assert.match(html, /color:#123456/);
    assert.match(html, /background:#abcdef/);
    assert.match(html, /border-radius:12px/);
    assert.match(html, /margin-top:4px/);
    const gradient = render({ gradient: true, gradientFrom: "#111111", gradientTo: "#222222" });
    assert.match(gradient, /linear-gradient\(135deg, #111111, #222222\)/);
  });

  it("keeps a lone custom icon in both states instead of the default chevron", () => {
    const icon = React.createElement("span", null, "CUSTOM-ICON");
    const html = render({ expandIcon: icon });
    assert.equal((html.match(/CUSTOM-ICON/g) ?? []).length, 3);
  });
});
