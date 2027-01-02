import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildSync } from "esbuild";

const root = new URL("../", import.meta.url);
const src = (name) => readFileSync(new URL(`src/${name}`, root), "utf8");
const cacheDir = join(root.pathname, "node_modules", ".cache");
mkdirSync(cacheDir, { recursive: true });
const outfile = join(cacheDir, `stackdiorama-retry9-${process.pid}.mjs`);
buildSync({
  stdin: {
    contents: [
      'export { MediaUpload } from "./src/MediaUpload.tsx";',
      'export { Messenger } from "./src/Messenger.tsx";',
      'export { Modal } from "./src/Modal.tsx";',
      'export { Drawer } from "./src/Drawer.tsx";',
      'export { MultiSelect } from "./src/MultiSelect.tsx";',
      'export { MusicCard } from "./src/MusicCard.tsx";',
      'export { Navbar } from "./src/Navbar.tsx";',
    ].join("\n"),
    resolveDir: root.pathname,
    loader: "ts",
  },
  bundle: true,
  format: "esm",
  platform: "node",
  external: ["react"],
  outfile,
  logLevel: "silent",
});
const { MediaUpload, Messenger, Modal, Drawer, MultiSelect, MusicCard, Navbar } =
  await import(pathToFileURL(outfile).href);
const render = (component, props, children) =>
  renderToStaticMarkup(React.createElement(component, props, children));

describe("retry 9: MediaUpload, Messenger, Modal, MultiSelect, MusicCard, Navbar", () => {
  it("stale exit-close timer is cancelled when open toggles", () => {
    const modal = src("Modal.tsx");
    assert.match(modal, /if \(timer\.current\) \{ clearTimeout\(timer\.current\); timer\.current = null; \}/);
    assert.match(render(Modal, { open: true, title: "Hi" }), /role="dialog"/);
    assert.equal(render(Modal, { open: false, title: "Hi" }), "");
  });

  it("Drawer drag is single-pointer and resets when closed mid-drag", () => {
    const modal = src("Drawer.tsx");
    assert.match(modal, /dragPointer\.current = event\.pointerId;/);
    assert.match(modal, /dragPointer\.current !== event\.pointerId/);
    assert.match(modal, /if \(dragPointer\.current === event\.pointerId\) endDrag\(true\)/);
    assert.match(modal, /if \(dragPointer\.current === event\.pointerId\) endDrag\(\)/);
    assert.match(modal, /dragPointer\.current !== null\) return;/);
    assert.match(modal, /setDragging\(false\);[\s\S]*setDragOffset\(0\);/);
    assert.match(render(Drawer, { open: true, title: "Menu" }), /\[touch-action:pan-y\]/);
  });

  it("MultiSelect resets stale active/query and ignores keys while disabled", () => {
    const multi = src("MultiSelect.tsx");
    assert.match(multi, /if \(!isOpen \|\| disabled\) \{\s*setActiveIndex\(-1\);\s*setQuery\(""\);/);
    assert.match(multi, /activeIndex >= visible\.length/);
    assert.match(multi, /if \(event\.defaultPrevented \|\| disabled\) return;/);
    assert.equal(multi.match(/attributes\?\.onKeyDown\?\.\(event\)/g).length, 1);
    assert.match(multi, /aria-expanded=\{isOpen && !disabled\}/);
    const html = render(MultiSelect, { options: ["A"], defaultOpen: true, disabled: true });
    assert.match(html, /aria-expanded="false"/);
    assert.doesNotMatch(html, /role="listbox"/);
  });

  it("MediaUpload retry respects disabled, progress and columns are clamped", () => {
    const media = src("MediaUpload.tsx");
    assert.match(media, /function clampProgress\(progress: number\): number/);
    assert.equal((media.match(/clampProgress\(item\.progress\)/g) ?? []).length, 5);
    assert.match(media, /Number\.isFinite\(columns\) \? Math\.max\(1, Math\.floor\(columns\)\) : 1/);
    assert.equal((media.match(/queue\.retry\(item\)[\s\S]{0,120}?disabled=\{disabled\}/g) ?? []).length, 2);
    assert.match(render(MediaUpload, { disabled: true }), /aria-disabled="true"/);
  });

  it("Messenger announces sending, Like cannot silently drop, callback stays fresh", () => {
    const messenger = src("Messenger.tsx");
    assert.match(messenger, /\}, \[items, onConversationsChange\]\);/);
    assert.match(messenger, /disabled=\{disabled \|\| \(!onLike && sending\)\}/);
    const html = render(Messenger, {
      conversations: [{
        id: "1",
        name: "Yui",
        messages: [{ id: "m", text: "Hi", own: true, status: "sending" }],
      }],
    });
    assert.match(html, /sr-only">Sending</);
  });

  it("nested interactive clicks do not also fire MusicCard or Navbar brand", () => {
    for (const name of ["MusicCard.tsx", "Navbar.tsx"]) {
      assert.match(src(name), /closest\(\s*"button, a, input, select, textarea, \[role='button'\]"/, name);
      assert.match(src(name), /nested !== event\.currentTarget\) return;/, name);
    }
    assert.match(render(MusicCard, { title: "Yui", onClick: () => {} }), /role="button" tabindex="0"/);
    assert.match(render(Navbar, { onBrandClick: () => {} }), /role="button" tabindex="0"/);
    assert.doesNotMatch(render(Navbar, {}), /role="button"/);
  });
});
