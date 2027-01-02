import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Divider } from "../dist/Divider.js";
import { Drawer } from "../dist/Drawer.js";
import { DropdownMenu } from "../dist/DropdownMenu.js";
import { EmptyState } from "../dist/EmptyState.js";

const read = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const gradient = "linear-gradient(135deg, #111111, #222222)";

describe("fix15b slice 6: Divider Drawer DropdownMenu EmptyState", () => {
  it("Drawer drag needs the primary button and a cancel never closes", () => {
    const source = read("Drawer.tsx");
    assert.match(source, /event\.pointerType === "mouse" && event\.button !== 0/);
    assert.match(source, /dragPointer\.current !== event\.pointerId/);
    assert.match(source, /if \(!cancelled && Math\.abs\(offset\) > 56\) requestClose\(\)/);
    assert.match(source, /endDrag\(true\)/);
  });

  it("Drawer gradient={false} drops an attributes gradient instead of painting coral", () => {
    const html = renderToStaticMarkup(React.createElement(Drawer, {
      open: true, title: "Menu", gradient: false, onClose() {},
      attributes: { style: { background: gradient } },
    }));
    assert.doesNotMatch(html, /linear-gradient|background:var\(--stackdiorama-coral/);
    const kept = renderToStaticMarkup(React.createElement(Drawer, {
      open: true, title: "Menu", onClose() {},
      attributes: { style: { background: gradient } },
    }));
    assert.match(kept, /linear-gradient/);
  });

  it("Drawer actions keep their gap below children and sizes use rem", () => {
    const html = renderToStaticMarkup(React.createElement(Drawer, {
      open: true, title: "Menu", onClose() {},
      actions: React.createElement("button", { type: "button" }, "Done"),
    }, React.createElement("nav", null, "Links")));
    assert.match(html, /stackdiorama-drawer__actions[^"]*\[margin-top:1\.125rem\]/);
    assert.match(html, /\[width:min\(16\.375rem,92vw\)\]/);
    assert.match(html, /w-\[2\.75rem\]/);
    assert.doesNotMatch(html, /262px|44px/);
  });

  it("menus focus the first item only on the closed to open transition", () => {
    const source = read("DropdownMenu.tsx");
    assert.equal(source.match(/if \(!wasOpen\.current\)/g).length, 2);
    assert.match(source, /\[max-height:min\(24rem,calc\(100dvh-2rem\)\)\] overflow-y-auto/);
    const html = renderToStaticMarkup(React.createElement(DropdownMenu, {
      label: "Actions", defaultOpen: true,
      items: [{ label: "Edit", description: "Change it", shortcut: "E" }],
    }));
    assert.match(html, /\[min-width:min\(14\.375rem,calc\(100vw-2rem\)\)\]/);
    assert.match(html, /text-\[0\.8125rem\]/);
    assert.doesNotMatch(html, /220px|text-\[13px\]/);
  });

  it("EmptyState action is customizable and gradient={false} stays solid", () => {
    const html = renderToStaticMarkup(React.createElement(EmptyState, {
      title: "Nothing here", actionLabel: "Add one",
      actionColor: "#111111", actionBackground: "#eeeeee",
    }));
    assert.match(html, /background:#eeeeee/);
    assert.match(html, /color:#111111/);
    assert.match(html, /border-radius:0\.5rem/);
    const solid = renderToStaticMarkup(React.createElement(EmptyState, {
      title: "Nothing here", gradient: false,
      attributes: { style: { background: gradient } },
    }));
    assert.doesNotMatch(solid, /linear-gradient|background:var\(--stackdiorama-coral/);
    const plain = renderToStaticMarkup(React.createElement(EmptyState, {
      title: "Nothing here", description: "Try again", actionLabel: "Retry",
    }));
    assert.match(plain, /var\(--stackdiorama-on-coral, #fff\)/);
    assert.match(plain, /rounded-\[0\.75rem\]/);
    assert.doesNotMatch(plain, /60px|340px|12px/);
  });

  it("Divider label text uses rem and keeps the dark token color", () => {
    const html = renderToStaticMarkup(React.createElement(Divider, { label: "Or" }));
    assert.match(html, /text-\[0\.8125rem\]/);
    assert.match(html, /\[color:var\(--stackdiorama-muted\)\]/);
  });
});
