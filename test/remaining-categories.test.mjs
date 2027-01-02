import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BottomSheet, Drawer } from "../dist/index.js";
import { LoadingIcon, loadingIconVariants } from "../dist/Icon.js";
import { Drawer as ModalDrawer } from "../dist/Modal.js";

const source = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

describe("remaining categories match the old Space", () => {
  it("exports the twelve animated loading variants in Space order", () => {
    assert.deepEqual(loadingIconVariants, [
      "spinner",
      "ring",
      "progress-spinner",
      "dual-ring",
      "dots",
      "dots-bounce",
      "bars",
      "wave",
      "pulse",
      "orbit",
      "skeleton",
      "buffering",
    ]);
    for (const variant of loadingIconVariants) {
      const html = renderToStaticMarkup(
        React.createElement(LoadingIcon, { variant, size: 38, label: variant }),
      );
      assert.match(html, new RegExp(`data-variant="${variant}"`));
      assert.match(html, /width:38px/);
    }
  });

  it("has one canonical Drawer implementation", () => {
    assert.equal(ModalDrawer, Drawer);
    assert.doesNotMatch(source("../src/Modal.tsx"), /export function Drawer/);
  });

  it("traps and restores focus in modal overlays", () => {
    for (const path of ["../src/Modal.tsx", "../src/Drawer.tsx", "../src/AlertDialog.tsx"]) {
      assert.match(source(path), /useOverlayFocus\(open, panelRef/);
    }
    assert.match(source("../src/overlayFocus.ts"), /event\.key !== "Tab"/);
    assert.match(source("../src/overlayFocus.ts"), /previousFocus\.focus\(/);
  });

  it("renders BottomSheet choices without requiring ids", () => {
    const html = renderToStaticMarkup(
      React.createElement(BottomSheet, {
        open: true,
        title: "Share \"Mada Ikiteiru\"",
        choices: [
          { label: "Copy share text" },
          { label: "Close sheet" },
        ],
        onClose: () => {},
      }),
    );
    assert.match(html, /Copy share text/);
    assert.match(html, /Close sheet/);
    assert.match(html, /border-top-left-radius:14px/);
  });
});
