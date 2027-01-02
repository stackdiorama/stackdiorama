import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Alert } from "../dist/Alert.js";
import { Toast, ToastViewport } from "../dist/Toast.js";
import { Modal } from "../dist/Modal.js";
import { Drawer } from "../dist/Drawer.js";
import { AlertDialog, BottomSheet } from "../dist/AlertDialog.js";
import * as main from "../dist/index.js";

const read = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("feedback and overlay examples", () => {
  it("renders the Space brand Alert tones with color classes", () => {
    for (const tone of ["teal", "gold", "coral", "orange", "slate"]) {
      const html = renderToStaticMarkup(
        React.createElement(Alert, { tone, title: "Saved" }, "Done."),
      );
      assert.match(html, new RegExp(`stackdiorama-alert--${tone}`), tone);
      assert.doesNotMatch(html, /undefined/, tone);
      assert.match(html, /\[background:/, tone);
    }
  });

  it("keeps one Drawer implementation for the main and per-file entries", () => {
    assert.equal(main.Drawer, Drawer);
    assert.match(read("Modal.tsx"), /export \{ Drawer \} from "\.\/Drawer";/);
    assert.doesNotMatch(read("Modal.tsx"), /export function Drawer/);
  });

  it("labels Modal and Drawer by their title element, not a string guess", () => {
    const modal = renderToStaticMarkup(
      React.createElement(Modal, { open: true, title: React.createElement("span", null, "Publish"), onOpenChange() {} }, "Body"),
    );
    assert.match(modal, /role="dialog"/);
    assert.match(modal, /aria-labelledby="[^"]+"/);
    assert.match(read("Modal.tsx"), /onOpenChange\?\.\(false\)/);
    const drawer = renderToStaticMarkup(
      React.createElement(Drawer, { open: true, title: React.createElement("span", null, "Menu"), onOpenChange() {} }, "Links"),
    );
    assert.match(drawer, /aria-labelledby="[^"]+"/);
  });

  it("traps focus and answers Escape only on the topmost overlay", () => {
    const hook = read("overlayFocus.ts");
    assert.match(hook, /stack\[stack\.length - 1\] !== entry/);
    assert.match(hook, /previousFocus\.focus/);
    for (const file of ["Modal.tsx", "Drawer.tsx", "AlertDialog.tsx", "CommandPalette.tsx"]) {
      assert.match(read(file), /useOverlayFocus\(/, file);
    }
  });

  it("gives AlertDialog and BottomSheet unique describedby ids", () => {
    const dialog = renderToStaticMarkup(
      React.createElement(AlertDialog, { open: true, title: "Delete track?", description: "This action cannot be undone." }),
    );
    assert.match(dialog, /aria-describedby="[^"]+"/);
    assert.doesNotMatch(dialog, /stackdiorama-alert-dialog-description/);
    const sheet = renderToStaticMarkup(
      React.createElement(BottomSheet, {
        open: true,
        title: "Choose an action",
        choices: [{ label: "Play" }, { label: "Share" }],
        onClose() {},
      }),
    );
    assert.match(sheet, />Play</);
    assert.match(sheet, />Share</);
    assert.match(read("AlertDialog.tsx"), /id\?: string;/);
  });

  it("anchors toasts in a fixed viewport so swipe cannot widen the page", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        ToastViewport,
        null,
        React.createElement(Toast, { title: "Added to playlist", description: "Kawaranai Rizumu", onDismiss() {} }),
      ),
    );
    assert.match(html, /stackdiorama-toast-viewport fixed/);
    assert.match(html, /\[max-width:min\(22\.5rem,calc\(100vw_-_2rem\)\)\]/);
    assert.match(html, /right:1rem/);
    assert.equal(main.ToastViewport, ToastViewport);
  });
});
