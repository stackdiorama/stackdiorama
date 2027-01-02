import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ContextMenu, DropdownMenu } from "../dist/DropdownMenu.js";

const source = readFileSync(new URL("../src/DropdownMenu.tsx", import.meta.url), "utf8");
const items = [
  { id: "edit", label: "Edit", shortcut: "E" },
  { type: "separator" },
  { type: "group", label: "Danger zone", items: [{ id: "delete", label: "Delete", destructive: true }] },
];

describe("dropdown menu events and customization", () => {
  it("exposes onOpen, onClose, onOpenChange and onSelect on both menus", () => {
    for (const name of ["onOpen", "onClose", "onOpenChange"]) {
      assert.equal(source.match(new RegExp(`${name}\\?:`, "g")).length, 2, name);
    }
    // Component-level on both menus, plus the per-item onSelect.
    assert.equal(source.match(/onSelect\?:/g).length, 3);
    // Discrete events fire only on a real transition, after onOpenChange.
    assert.match(source, /if \(next === isOpen\) return;/);
    assert.match(source, /onOpenChange\?\.\(next\);\s+if \(next\) onOpen\?\.\(\);\s+else onClose\?\.\(\);/);
  });

  it("applies color, gradient and radius to the trigger, not just the wrapper", () => {
    const html = renderToStaticMarkup(React.createElement(DropdownMenu, {
      items, label: "Actions", color: "#111111", gradient: true,
      gradientFrom: "#222222", gradientTo: "#333333", radius: 6,
      className: "wrap-x", triggerClassName: "trigger-x",
      style: { marginTop: 4 }, triggerStyle: { fontWeight: 700 },
      attributes: { "data-testid": "menu-root" },
    }));
    assert.match(html, /stackdiorama-dropdown-menu-root[^"]*wrap-x/);
    assert.match(html, /data-testid="menu-root"/);
    assert.match(html, /margin-top:4px/);
    assert.match(html, /stackdiorama-dropdown-menu__trigger[^"]*trigger-x/);
    assert.match(html, /color:#111111/);
    assert.match(html, /linear-gradient\(135deg, #222222, #333333\)/);
    assert.match(html, /border-radius:6px/);
    assert.match(html, /font-weight:700/);
    assert.doesNotMatch(html, /role="menu"/);
  });

  it("renders an open menu with groups, separators and customized panel", () => {
    const html = renderToStaticMarkup(React.createElement(DropdownMenu, {
      items, open: true, align: "end", color: "#444444", background: "#555555",
      radius: 8, menuClassName: "panel-x", menuStyle: { minWidth: 260 },
      triggerAriaLabel: "More actions",
    }, "Open"));
    assert.match(html, /aria-label="More actions"/);
    assert.match(html, /aria-expanded="true"/);
    assert.match(html, /role="menu"[^>]*class="[^"]*stackdiorama-dropdown-menu[^"]*panel-x/);
    assert.match(html, /background:#555555/);
    assert.match(html, /min-width:260px/);
    assert.match(html, /role="separator"/);
    assert.match(html, /role="group" aria-label="Danger zone"/);
    // Custom color reaches non-destructive items; destructive keeps danger class.
    assert.match(html, /data-menu-index="0"[^>]*style="color:#444444"/);
    assert.match(html, /data-menu-index="1"[^>]*stackdiorama-danger/);
  });

  it("renders ContextMenu area and open panel with customization", () => {
    const html = renderToStaticMarkup(React.createElement(ContextMenu, {
      items, open: true, color: "#666666", background: "#777777", radius: 10,
      className: "area-x", menuClassName: "ctx-panel-x",
      attributes: { "data-testid": "ctx-root", tabIndex: 2 },
    }, "Right click here"));
    assert.match(html, /stackdiorama-context-menu[^"]*area-x/);
    assert.match(html, /data-testid="ctx-root"/);
    assert.match(html, /tabindex="2"/);
    assert.match(html, /background:#777777/);
    assert.match(html, /border-radius:10px/);
    assert.match(html, /ctx-panel-x/);
    assert.match(html, /Right click here/);
  });

  it("chains attributes handlers on ContextMenu instead of clobbering them", () => {
    assert.match(source, /attributes\?\.onContextMenu\?\.\(event\)/);
    assert.match(source, /attributes\?\.onKeyDown\?\.\(event\)/);
  });
});
