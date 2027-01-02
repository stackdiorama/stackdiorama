import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { lockBodyScroll, overlayAttributes, unlockBodyScroll } from "../dist/overlayFocus.js";
import { AlertDialog, BottomSheet } from "../dist/AlertDialog.js";
import { CommandPalette } from "../dist/CommandPalette.js";
import { Drawer } from "../dist/Drawer.js";
import { Modal } from "../dist/Modal.js";

const read = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

// Attributes a consumer must never be able to use against the panel:
// role and aria-modal would break the dialog semantics, tabIndex the
// focus trap, and dangerouslySetInnerHTML the rendered children.
const hostile = {
  id: "panel-id",
  "data-testid": "panel",
  role: "button",
  "aria-modal": false,
  "aria-labelledby": "elsewhere",
  tabIndex: 5,
  dangerouslySetInnerHTML: { __html: "<p>injected</p>" },
};

describe("overlay scroll lock", () => {
  it("reference counts nested locks and restores the first saved overflow", () => {
    const body = { style: { overflow: "auto" } };
    globalThis.document = { body };
    try {
      lockBodyScroll();
      assert.equal(body.style.overflow, "hidden");
      lockBodyScroll();
      // The inner overlay closes first: the page stays locked.
      unlockBodyScroll();
      assert.equal(body.style.overflow, "hidden");
      // The outer overlay closes last: the original value returns.
      unlockBodyScroll();
      assert.equal(body.style.overflow, "auto");
      // A stray release never corrupts the next lock cycle.
      unlockBodyScroll();
      lockBodyScroll();
      assert.equal(body.style.overflow, "hidden");
      unlockBodyScroll();
      assert.equal(body.style.overflow, "auto");
    } finally {
      delete globalThis.document;
    }
  });

  it("locks scroll from every modal overlay, including AlertDialog and BottomSheet", () => {
    for (const file of ["Modal.tsx", "Drawer.tsx", "AlertDialog.tsx", "CommandPalette.tsx"]) {
      assert.match(read(file), /lockScroll: true/, file);
      // No overlay keeps a private save/restore that would unlock the
      // page while a sibling overlay is still open.
      assert.doesNotMatch(read(file), /document\.body\.style\.overflow/, file);
    }
    assert.equal(read("AlertDialog.tsx").match(/lockScroll: true/g).length, 2);
  });

  it("keeps the Tab trap on the topmost trapping overlay, Escape on the topmost layer", () => {
    const hook = read("overlayFocus.ts");
    assert.match(hook, /trapStack\.push\(entry\)/);
    assert.match(hook, /trapStack\[trapStack\.length - 1\] !== entry/);
    assert.match(hook, /stack\[stack\.length - 1\] !== entry/);
  });
});

describe("overlay attributes spread", () => {
  it("strips innerHTML, children and ref, keeps the rest untouched", () => {
    const cleaned = overlayAttributes({
      ...hostile,
      children: "hijack",
      ref: () => {},
      className: "mine",
    });
    assert.equal(cleaned.dangerouslySetInnerHTML, undefined);
    assert.equal(cleaned.children, undefined);
    assert.equal(cleaned.ref, undefined);
    assert.equal(cleaned.id, "panel-id");
    assert.equal(cleaned.className, "mine");
    assert.deepEqual(overlayAttributes(undefined), {});
  });

  it("never lets attributes override dialog role, aria-modal or tabIndex", () => {
    const cases = [
      ["Modal", React.createElement(Modal, { open: true, title: "Publish", onClose() {}, attributes: hostile }, "Body")],
      ["Drawer", React.createElement(Drawer, { open: true, title: "Menu", onClose() {}, attributes: hostile }, "Links")],
      ["AlertDialog", React.createElement(AlertDialog, { open: true, title: "Delete?", attributes: hostile })],
      ["BottomSheet", React.createElement(BottomSheet, { open: true, title: "Choose", onClose() {}, attributes: hostile })],
      ["CommandPalette", React.createElement(CommandPalette, { open: true, items: [], attributes: hostile })],
    ];
    for (const [name, element] of cases) {
      const html = renderToStaticMarkup(element);
      assert.match(html, /role="(?:alert)?dialog"/, name);
      assert.doesNotMatch(html, /role="button"/, name);
      assert.match(html, /aria-modal="true"/, name);
      assert.doesNotMatch(html, /tabindex="5"/, name);
      assert.doesNotMatch(html, /injected/, name);
      assert.doesNotMatch(html, /aria-labelledby="elsewhere"/, name);
      // Harmless attributes still land on the panel.
      assert.match(html, /id="panel-id"/, name);
      assert.match(html, /data-testid="panel"/, name);
    }
  });
});
