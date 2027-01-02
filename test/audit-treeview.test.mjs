import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { TreeView } from "../dist/index.js";

const source = readFileSync(new URL("../src/TreeView.tsx", import.meta.url), "utf8");
const nodes = [
  {
    id: "src",
    label: "src",
    children: [
      { id: "app", label: "App.tsx" },
      { id: "locked", label: "locked", disabled: true, children: [{ id: "secret", label: "secret" }] },
    ],
  },
  { id: "readme", label: "README.md", icon: React.createElement("span", null, "NODE-ICON") },
];
const render = (props = {}, children) =>
  renderToStaticMarkup(React.createElement(TreeView, { nodes, ...props }, children));

describe("audit: TreeView events", () => {
  it("declares and wires onSelect, onExpand, onToggle and onChange", () => {
    for (const name of ["onSelect", "onExpand", "onToggle", "onChange", "onExpandedChange"]) {
      assert.match(source, new RegExp(`${name}\\?:`), name);
      assert.match(source, new RegExp(`${name}\\?\\.\\(`), `${name} is never called`);
    }
    // Expansion reports toggle, expand (only when opening) and the legacy
    // expanded-ids callback; onChange fires once with the final state.
    assert.match(source, /onToggle\?\.\(node, nowExpanded, nextExpandedIds\)/);
    assert.match(source, /if \(nowExpanded\) onExpand\?\.\(node, nextExpandedIds\)/);
    assert.match(source, /onChange\?\.\(nextSelected, nextExpandedIds, node\)/);
    // Disabled nodes cannot select or toggle by click or keyboard.
    assert.match(source, /const activate = \(node: TreeNode, id: string, selectNode: boolean, toggleNode: boolean\) => \{\s+if \(node\.disabled\) return;/);
  });

  it("renders expanded and selected state with tree semantics", () => {
    const html = render({ expandedIds: ["src"], selectedId: "app" });
    assert.match(html, /role="tree"/);
    assert.match(html, /aria-label="Tree"/);
    assert.match(html, /aria-expanded="true"/);
    assert.match(html, /aria-selected="true"/);
    assert.match(html, /aria-level="2"/);
    assert.match(html, /aria-disabled="true"/);
    assert.match(html, /App\.tsx/);
    assert.doesNotMatch(html, /secret/);
  });
});

describe("audit: TreeView customization", () => {
  it("applies color, background, gradient, radius, className, style and attributes", () => {
    const html = render({
      color: "#123456",
      background: "#abcdef",
      radius: 12,
      className: "custom-tree",
      style: { marginTop: 4 },
      attributes: { id: "files", "data-kind": "repo", className: "from-attributes", "aria-label": "Files" },
    }, React.createElement("span", null, "EXTRA"));
    assert.match(html, /id="files"/);
    assert.match(html, /data-kind="repo"/);
    assert.match(html, /aria-label="Files"/);
    assert.match(html, /custom-tree/);
    assert.match(html, /from-attributes/);
    assert.match(html, /color:#123456/);
    assert.match(html, /background:#abcdef/);
    assert.match(html, /border-radius:12px/);
    assert.match(html, /margin-top:4px/);
    assert.match(html, /EXTRA/);
    // An explicit ariaLabel wins over attributes["aria-label"].
    assert.match(
      render({ ariaLabel: "Explicit", attributes: { "aria-label": "Files" } }),
      /aria-label="Explicit"/,
    );

    const gradient = render({ gradient: true, gradientFrom: "#111111", gradientTo: "#222222" });
    assert.match(gradient, /linear-gradient\(135deg, #111111, #222222\)/);
    const solid = render({ gradient: false, background: "#333333" });
    assert.match(solid, /background:#333333/);
    assert.doesNotMatch(solid, /linear-gradient/);
    // An explicit style wins over the gradient props.
    const styled = render({ gradient: true, style: { background: "#654321" } });
    assert.match(styled, /background:#654321/);
  });

  it("uses the icon prop as the default node icon, below node.icon", () => {
    const html = render({ icon: React.createElement("span", null, "DEFAULT-ICON") });
    assert.match(html, /DEFAULT-ICON/);
    assert.match(html, /NODE-ICON/);
    const hidden = render({
      showIcons: false,
      icon: React.createElement("span", null, "DEFAULT-ICON"),
    });
    assert.doesNotMatch(hidden, /DEFAULT-ICON/);
    assert.doesNotMatch(hidden, /NODE-ICON/);
  });

  it("renders variant and size modifiers with distinct metrics", () => {
    const plain = render();
    assert.match(plain, /stackdiorama-tree-view--plain/);
    assert.match(plain, /stackdiorama-tree-view--md/);
    assert.match(plain, /padding-top:6px/);
    assert.doesNotMatch(plain, /border:1px solid/);

    const card = render({ variant: "card" });
    assert.match(card, /stackdiorama-tree-view--card/);
    assert.match(card, /border:1px solid var\(--stackdiorama-border\)/);
    assert.match(card, /background:var\(--stackdiorama-surface\)/);
    assert.match(card, /border-radius:8px/);
    // A background prop replaces the card surface.
    assert.match(render({ variant: "card", background: "#abcdef" }), /background:#abcdef/);

    const outline = render({ variant: "outline", radius: 3 });
    assert.match(outline, /stackdiorama-tree-view--outline/);
    assert.match(outline, /border:1px solid/);
    assert.match(outline, /border-radius:3px/);

    assert.match(render({ size: "sm" }), /stackdiorama-tree-view--sm/);
    assert.match(render({ size: "sm" }), /font-size:12px/);
    assert.match(render({ size: "sm" }), /padding-top:4px/);
    assert.match(render({ size: "lg" }), /stackdiorama-tree-view--lg/);
    assert.match(render({ size: "lg" }), /padding-top:8px/);
    assert.match(render({ size: "lg", expandedIds: ["src"] }), /padding-left:34px/);
  });
});
