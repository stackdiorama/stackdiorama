import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AlertDialog, BottomSheet } from "../dist/AlertDialog.js";
import { CodeHighlight } from "../dist/CodeHighlight.js";
import { CommandPalette } from "../dist/CommandPalette.js";
import { Drawer, Modal } from "../dist/Modal.js";
import { EmptyState } from "../dist/EmptyState.js";
import { IconTile } from "../dist/IconTile.js";
import { LoadingIcon, loadingIconVariants } from "../dist/Icon.js";
import { Orbit } from "../dist/Orbit.js";
import { SortableList } from "../dist/SortableList.js";
import { DataTable } from "../dist/Table.js";
import { TreeView } from "../dist/TreeView.js";
import { PlayIcon } from "../dist/Icons/PlayIcon.js";
import { StackdioIcon } from "../dist/Icons/StackdioIcon.js";

const render = (component, props, children) =>
  renderToStaticMarkup(React.createElement(component, props, children));
const source = (name) =>
  readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("audit95 slice E: data display", () => {
  it("DataTable sorts by default and opts out with sortable={false}", () => {
    const props = { columns: ["Track", "Plays"], rows: [["B", 2], ["A", 10]] };
    assert.match(render(DataTable, props), /stackdiorama-table__sort/);
    assert.match(render(DataTable, props), /aria-sort="none"/);
    assert.doesNotMatch(
      render(DataTable, { ...props, sortable: false }),
      /stackdiorama-table__sort/,
    );
  });

  it("SortableList drags by pointer from the handle, touch included", () => {
    const html = render(SortableList, {
      items: [{ id: "a", label: "A" }, { id: "b", label: "B" }],
    });
    assert.match(html, /stackdiorama-sortable__handle/);
    assert.match(html, /touch-action:none/);
    const src = source("SortableList.tsx");
    assert.match(src, /onHandlePointerDown/);
    assert.match(src, /setPointerCapture/);
    assert.match(src, /endPointerDrag\(true\)/);
    assert.match(src, /endPointerDrag\(false\)/);
  });

  it("TreeView expands and selects nodes without explicit ids", () => {
    const html = render(TreeView, {
      nodes: [{ label: "src", children: [{ label: "Button.tsx" }] }],
      defaultExpandedIds: ["0"],
      defaultSelectedId: "0.0",
    });
    assert.match(html, /Button\.tsx/);
    assert.match(html, /aria-expanded="true"/);
    assert.match(html, /aria-selected="true"/);
  });

  it("CodeHighlight shows Edit and the fileName tab by default", () => {
    const html = render(CodeHighlight, {
      code: "const a = 1;",
      language: "tsx",
      fileName: "Example.tsx",
    });
    assert.match(html, /Example\.tsx/);
    assert.match(html, />Edit</);
    assert.doesNotMatch(
      render(CodeHighlight, { code: "x", editable: false }),
      />Edit</,
    );
  });

  it("EmptyState blocks script-scheme action links", () => {
    const html = render(EmptyState, {
      title: "Empty",
      actionLabel: "Open",
      actionHref: " javascript:alert(1)",
    });
    assert.doesNotMatch(html, /javascript:/i);
    assert.match(html, /<button[^>]*stackdiorama-empty__action/);
  });
});

describe("audit95 slice E: overlay", () => {
  it("AlertDialog and BottomSheet render focusable panels", () => {
    const alert = render(AlertDialog, {
      open: true,
      title: "Delete track?",
      description: "This action cannot be undone.",
      onOpenChange() {},
    });
    assert.match(alert, /role="alertdialog"/);
    assert.match(alert, /tabindex="-1"/);
    const sheet = render(BottomSheet, {
      open: true,
      title: "Choose an action",
      choices: [{ label: "Play" }, { label: "Share" }],
      onOpenChange() {},
    });
    assert.match(sheet, /Drag down or tap to close the sheet/);
    assert.match(sheet, />Play</);
  });

  it("Modal and Drawer close through onOpenChange alone", () => {
    for (const component of [Modal, Drawer]) {
      const html = render(component, {
        open: true,
        title: "Menu",
        onOpenChange() {},
      }, "Body");
      assert.match(html, /aria-label="Close"/);
      assert.match(html, /tabindex="-1"/);
    }
    assert.match(source("Modal.tsx"), /onOpenChange\?\.\(false\)/);
    assert.match(source("Drawer.tsx"), /useOverlayFocus/);
    assert.match(source("overlayFocus.ts"), /stack\[stack\.length - 1\]/);
  });

  it("CommandPalette accepts the Space shortcut string", () => {
    const html = render(CommandPalette, {
      open: true,
      shortcut: "cmd+k",
      items: [{ id: "a", label: "Accordion", group: "Data Display" }],
    });
    assert.match(html, /role="dialog"/);
    assert.match(html, /Accordion/);
    assert.match(source("CommandPalette.tsx"), /useOverlayFocus/);
  });

  it("ContextMenu opens on long press as well as right click", () => {
    const src = source("DropdownMenu.tsx");
    assert.match(src, /longPressed/);
    assert.match(src, /500\)/);
    assert.match(src, /onContextMenu/);
  });
});

describe("audit95 slice E: icons", () => {
  it("LoadingIcon ships all twelve Space variants", () => {
    assert.deepEqual(loadingIconVariants, [
      "spinner", "ring", "progress-spinner", "dual-ring", "dots",
      "dots-bounce", "bars", "wave", "pulse", "orbit", "skeleton",
      "buffering",
    ]);
    for (const variant of loadingIconVariants) {
      const html = render(LoadingIcon, { variant, size: 24 });
      assert.match(html, new RegExp(`data-variant="${variant}"`), variant);
    }
  });

  it("Original IconTile stays a white tile with a black label", () => {
    const html = render(IconTile, {
      variant: "original",
      label: "Visa",
      background: "#111111",
      color: "#eeeeee",
      style: { background: "#222222", color: "#dddddd" },
    }, "logo");
    assert.match(html, /background:#ffffff/);
    assert.match(html, /stackdiorama-icon-tile__label[^>]*style="[^"]*color:#000000/);
    assert.doesNotMatch(html, /#111111|#222222/);
  });

  it("StackdioIcon keeps original and mono artwork", () => {
    const mono = render(StackdioIcon, { size: 24 });
    assert.match(mono, /currentColor/);
    const original = render(StackdioIcon, { size: 24, variant: "original" });
    assert.match(original, /#ffc145/i);
    assert.match(original, /#ff5a5f/i);
    assert.doesNotMatch(original, /currentColor/);
  });

  it("consumer props cannot replace icon artwork", () => {
    const html = render(PlayIcon, {
      size: 24,
      children: React.createElement("path", { d: "M0 0h24v24H0z" }),
      dangerouslySetInnerHTML: { __html: "<path d='M0 0'/>" },
    });
    assert.match(html, /M8 5v14l11-7z/);
    assert.doesNotMatch(html, /M0 0/);
  });

  it("Orbit respects reduced motion by default", () => {
    assert.match(source("Orbit.tsx"), /reducedMotion = "respect"/);
    const html = render(Orbit, { variant: "logo", size: 56, reducedMotion: true });
    assert.match(html, /data-reduced-motion="true"/);
  });
});
