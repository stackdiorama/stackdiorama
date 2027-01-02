import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildSync } from "esbuild";

const root = new URL("../", import.meta.url);
const source = readFileSync(new URL("src/Toast.tsx", root), "utf8");

// Bundle the single component so this audit does not depend on a full build.
const cacheDir = join(root.pathname, "node_modules", ".cache");
mkdirSync(cacheDir, { recursive: true });
const outfile = join(cacheDir, `stackdiorama-toast-audit-${process.pid}.mjs`);
buildSync({
  entryPoints: [new URL("src/Toast.tsx", root).pathname],
  bundle: true,
  format: "esm",
  platform: "node",
  external: ["react"],
  outfile,
  logLevel: "silent",
});
const { Toast } = await import(pathToFileURL(outfile).href);
const render = (props, children) =>
  renderToStaticMarkup(React.createElement(Toast, props, children));

describe("audit: Toast", () => {
  it("keeps the previous defaults: soft, md, neutral, status, no close button", () => {
    const html = render({ title: "Saved" });
    assert.match(html, /stackdiorama-toast--neutral/);
    assert.match(html, /stackdiorama-toast--soft/);
    assert.match(html, /stackdiorama-toast--md/);
    assert.match(html, /\[padding:0\.8125rem_1rem\]/);
    assert.match(html, /role="status"/);
    assert.match(html, /<svg/);
    assert.doesNotMatch(html, /stackdiorama-toast__close/);
  });

  it("shows the close button for onDismiss and for the onClose alias", () => {
    assert.match(render({ title: "A", onDismiss() {} }), /aria-label="Dismiss notification"/);
    assert.match(render({ title: "A", onClose() {} }), /stackdiorama-toast__close/);
    assert.match(render({ title: "A", onClose() {}, dismissLabel: "Hide" }), /aria-label="Hide"/);
    // Both aliases fire, and a second dismiss is ignored.
    assert.match(source, /callbacks\.current\.onDismiss\?\.\(\);\s+callbacks\.current\.onClose\?\.\(\);/);
    assert.match(source, /if \(dismissed\.current\) return;/);
  });

  it("exposes onAction with a built-in action button and a custom action slot", () => {
    const builtIn = render({ title: "Deleted", actionLabel: "Undo", onAction() {} });
    assert.match(builtIn, /<button[^>]*class="stackdiorama-toast__action[^>]*>Undo<\/button>/);
    const slot = render(
      { title: "Deleted", actionLabel: "Undo", onAction() {}, action: React.createElement("span", null, "CUSTOM") },
    );
    assert.match(slot, /CUSTOM/);
    assert.doesNotMatch(slot, />Undo</);
    assert.match(source, /event\.stopPropagation\(\); onAction\?\.\(\);/);
    assert.match(source, /event\.stopPropagation\(\); onAction\?\.\(\);/);
  });

  it("chains onClick and the attributes handlers instead of replacing them", () => {
    assert.match(source, /attributes\?\.onClick\?\.\(event\); onClick\?\.\(event\);/);
    for (const name of ["onMouseEnter", "onMouseLeave", "onPointerDown", "onPointerMove", "onPointerUp", "onPointerCancel"]) {
      assert.match(source, new RegExp(`attributes\\?\\.${name}\\?\\.\\(event\\)`), name);
    }
    const html = render({
      title: "A",
      className: "extra",
      attributes: { id: "toast-1", role: "note", className: "from-attrs", "data-kind": "sync" },
    });
    assert.match(html, /id="toast-1"/);
    assert.match(html, /role="note"/);
    assert.match(html, /data-kind="sync"/);
    assert.match(html, /from-attrs/);
    assert.match(html, /extra/);
  });

  it("supports variant solid and outline per tone", () => {
    const solid = render({ title: "Boom", tone: "danger", variant: "solid" });
    assert.match(solid, /stackdiorama-toast--solid/);
    assert.match(solid, /background:var\(--stackdiorama-danger\)/);
    assert.match(solid, /color:#fff/);
    assert.match(solid, /role="alert"/);
    const outline = render({ title: "Careful", tone: "warning", variant: "outline" });
    assert.match(outline, /background:transparent/);
    assert.match(outline, /border-color:#b8860b/);
    // A custom background on solid keeps the themed text color.
    const custom = render({ title: "A", variant: "solid", background: "#eeeeee" });
    assert.match(custom, /background:#eeeeee/);
    assert.doesNotMatch(custom, /color:#fff/);
  });

  it("supports size sm and lg", () => {
    assert.match(render({ title: "A", size: "sm" }), /stackdiorama-toast--sm/);
    assert.match(render({ title: "A", size: "sm" }), /\[padding:0\.625rem_0\.75rem\]/);
    assert.match(render({ title: "A", size: "lg" }), /stackdiorama-toast--lg/);
    assert.match(render({ title: "A", size: "lg" }), /\[padding:1rem_1\.25rem\]/);
  });

  it("applies color, background, radius and gradient customization", () => {
    const html = render({
      title: "A", color: "#111111", background: "#222222", radius: 4,
    });
    assert.match(html, /color:#111111/);
    assert.match(html, /background:#222222/);
    assert.match(html, /border-radius:4px/);
    const gradient = render({
      title: "A", gradient: true, gradientFrom: "#333333", gradientTo: "#444444", radius: "2rem",
    });
    assert.match(gradient, /linear-gradient\(135deg, #333333, #444444\)/);
    assert.match(gradient, /border-radius:2rem/);
    // gradient={false} must not clobber an explicit gradient background.
    const kept = render({
      title: "A", gradient: false, background: "linear-gradient(90deg, #000000, #ffffff)",
    });
    assert.match(kept, /linear-gradient\(90deg, #000000, #ffffff\)/);
    // An explicit style wins over the customization props.
    const styled = render({
      title: "A", background: "#222222", color: "#111111",
      style: { background: "#abcdef", color: "#fedcba" },
    });
    assert.match(styled, /background:#abcdef/);
    assert.match(styled, /color:#fedcba/);
  });

  it("supports custom and hidden icons, children, description and count", () => {
    const custom = render(
      { title: "A", description: "Details", count: 3, icon: React.createElement("span", null, "ICON") },
      React.createElement("span", null, "CHILD"),
    );
    assert.match(custom, /ICON/);
    assert.match(custom, /Details/);
    assert.match(custom, /CHILD/);
    assert.match(custom, /3<\/span>/);
    const hidden = render({ title: "A", icon: null });
    assert.doesNotMatch(hidden, /stackdiorama-toast__icon/);
    const info = render({ title: "A", tone: "info" });
    assert.match(info, /stackdiorama-toast--info/);
    assert.match(info, /role="status"/);
    const close = render({
      title: "A", onDismiss() {}, closeIcon: React.createElement("span", null, "X-CUSTOM"),
    });
    assert.match(close, /X-CUSTOM/);
  });
});
