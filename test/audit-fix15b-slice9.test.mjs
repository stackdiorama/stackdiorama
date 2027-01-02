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
const outfile = join(cacheDir, `stackdiorama-fix15b-slice9-${process.pid}.mjs`);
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
const slice = ["MediaUpload.tsx", "Messenger.tsx", "Modal.tsx", "MultiSelect.tsx", "MusicCard.tsx", "Navbar.tsx"];

describe("fix15b slice 9: MediaUpload, Messenger, Modal, MultiSelect, MusicCard, Navbar", () => {
  it("sizes, type, breakpoints and sidebar width are rem (exact old Space px / 16)", () => {
    for (const name of slice) {
      const bad = [...src(name).matchAll(/(?<![\w.])(\d+(?:\.\d+)?)px/g)]
        .filter((match) => Number(match[1]) >= 2);
      assert.deepEqual(bad.map((match) => match[0]), [], name);
    }
    assert.match(render(Modal, { open: true, title: "Hi" }), /\[width:min\(28\.75rem,100%\)\]/);
    assert.match(render(Drawer, { open: true, title: "Menu" }), /\[width:min\(16\.375rem,92vw\)\]/);
    assert.match(render(Messenger, { conversations: [{ id: "1", name: "Yui", messages: [] }] }),
      /--stackdiorama-messenger-sidebar:18\.25rem/);
    assert.match(render(MusicCard, { title: "Yui", variant: "artist", initials: "Y" }),
      /w-\[6\.5rem\] h-\[6\.5rem\]/);
    assert.match(render(MediaUpload, { radius: "1rem" }), /border-radius:1rem/);
    assert.match(src("MediaUpload.tsx"), /radius\?: number \| string;/);
  });

  it("events fire once: MultiSelect keydown, Messenger active, nested card/navbar keys", () => {
    const multi = src("MultiSelect.tsx");
    assert.equal(multi.match(/attributes\?\.onKeyDown\?\.\(event\)/g).length, 1);
    assert.match(multi, /if \(next === isOpen\) return;/);
    assert.match(src("Messenger.tsx"), /if \(changed\) onActiveChange\?\.\(id\);/);
    assert.match(src("MusicCard.tsx"), /event\.target === event\.currentTarget/);
    assert.match(src("Navbar.tsx"), /event\.target === event\.currentTarget/);
    assert.match(render(Navbar, { onBrandClick: () => {} }), /role="button" tabindex="0"/);
    assert.match(render(MultiSelect, { options: ["A"], defaultOpen: true }), /role="listbox"/);
  });

  it("Drawer drag chains attributes, primary button only, cancel never closes", () => {
    const modal = src("Drawer.tsx");
    for (const handler of ["onPointerDown", "onPointerMove", "onPointerUp", "onPointerCancel"]) {
      assert.match(modal, new RegExp(`attributes\\?\\.${handler}\\?\\.\\(event\\)`), handler);
    }
    assert.match(modal, /event\.pointerType === "mouse" && event\.button !== 0/);
    assert.match(modal, /endDrag\(\);/);
    assert.match(modal, /endDrag\(true\)/);
    assert.match(modal, /Math\.abs\(offset\) > 56/);
    assert.match(modal, /\[touch-action:pan-y\]/);
  });

  it("dark/customizable surfaces use theme tokens, gradient stays opt-in", () => {
    const messenger = render(Messenger, {
      conversations: [{ id: "1", name: "Yui", messages: [{ id: "m", text: "Hi", own: true }] }],
    });
    assert.match(messenger, /var\(--stackdiorama-surface\)/);
    assert.doesNotMatch(src("Messenger.tsx"), /rgba\(255,138,71/);
    assert.match(src("Messenger.tsx"), /color-mix\(in_srgb,var\(--stackdiorama-orange\)_20%,transparent\)/);
    const solid = render(MusicCard, { title: "Yui", background: "#123456", gradient: false });
    assert.match(solid, /background:#123456/);
    assert.doesNotMatch(solid, /linear-gradient/);
  });
});
