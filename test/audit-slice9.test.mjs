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
const outfile = join(cacheDir, `stackdiorama-slice9-audit-${process.pid}.mjs`);
buildSync({
  stdin: {
    contents: [
      'export { MediaUpload } from "./src/MediaUpload.tsx";',
      'export { Messenger } from "./src/Messenger.tsx";',
      'export { Modal } from "./src/Modal.tsx";',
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
const { MediaUpload, Messenger, Modal, MultiSelect, MusicCard, Navbar } =
  await import(pathToFileURL(outfile).href);
const render = (component, props, children) =>
  renderToStaticMarkup(React.createElement(component, props, children));

describe("audit slice 9: MediaUpload, Messenger, Modal, MultiSelect, MusicCard, Navbar", () => {
  it("uses rem spacing (exact px equivalents) in the slice", () => {
    for (const name of ["MediaUpload.tsx", "Messenger.tsx", "Modal.tsx", "MultiSelect.tsx", "MusicCard.tsx", "Navbar.tsx"]) {
      assert.doesNotMatch(src(name), /\b(?:gap|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr)-\[\d+(?:\.\d+)?px\]/, name);
      assert.doesNotMatch(src(name), /\[(?:padding|margin|gap)(?:-[a-z]+)?:[^\]]*\dpx/, name);
    }
    assert.match(render(Modal, { open: true, title: "Hi" }), /p-\[1\.625rem\]/);
    assert.match(render(Navbar, {}), /px-\[1rem\] py-\[0\.625rem\]/);
  });

  it("MediaUpload secondary action is a real button and remove label is honoured", () => {
    const html = render(MediaUpload, { secondaryLabel: "Browse library", onSecondaryClick: () => {} });
    assert.match(html, /<button type="button"[^>]*> Browse library<\/button>/);
    assert.match(src("MediaUpload.tsx"), /aria-label=\{`\$\{removeLabel\} \$\{item\.name\}`\}/);
    assert.doesNotMatch(src("MediaUpload.tsx"), /aria-label=\{`Delete /);
  });

  it("Messenger keeps the draft when a send cannot run and hovers with the theme token", () => {
    const source = src("Messenger.tsx");
    assert.match(source, /if \(!draft\.trim\(\) \|\| !active \|\| disabled \|\| sending\) return;/);
    assert.doesNotMatch(source, /coral-dark/);
    const html = render(Messenger, {
      conversations: [{ id: "1", name: "Yui", messages: [] }],
    });
    assert.match(html, /px-\[0\.875rem\]/);
  });

  it("Modal chains attributes.onClick and closes only once", () => {
    const source = src("Modal.tsx");
    assert.match(source, /attributes\?\.onClick\?\.\(event\)/);
    assert.match(source, /if \(!onCloseRef\.current \|\| timer\.current\) return;/);
    assert.match(source, /if \(!open\) \{ setEntered\(false\); return; \}/);
  });

  it("MultiSelect chains attributes.onKeyDown and uses the danger token", () => {
    const source = src("MultiSelect.tsx");
    assert.match(source, /attributes\?\.onKeyDown\?\.\(event\)/);
    assert.doesNotMatch(source, /#d92d20/);
    const html = render(MultiSelect, { options: ["A"], error: "Required" });
    assert.match(html, /--stackdiorama-danger/);
    assert.match(html, /aria-label="Toggle options"/);
  });

  it("MusicCard gradient defaults follow theme tokens and verified is announced", () => {
    const html = render(MusicCard, {
      title: "Yui",
      variant: "artist",
      verified: true,
      initials: "Y",
      gradient: true,
      gradientVia: "#123456",
    });
    assert.match(html, /linear-gradient\(120deg, var\(--stackdiorama-coral\), #123456 55%, var\(--stackdiorama-gold\)\)/);
    assert.match(html, /role="img" aria-label="Verified"/);
  });

  it("Navbar brand is keyboard operable only when clickable", () => {
    assert.doesNotMatch(render(Navbar, {}), /role="button"/);
    const html = render(Navbar, { onBrandClick: () => {} });
    assert.match(html, /role="button" tabindex="0"/);
    assert.match(src("Navbar.tsx"), /event\.currentTarget\.click\(\)/);
  });
});
