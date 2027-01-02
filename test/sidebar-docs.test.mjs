import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildSync } from "esbuild";

const root = new URL("../", import.meta.url);
const cacheDir = join(root.pathname, "node_modules", ".cache");
mkdirSync(cacheDir, { recursive: true });
const outfile = join(cacheDir, `stackdiorama-sidebar-docs-${process.pid}.mjs`);
buildSync({
  entryPoints: [new URL("src/Sidebar.tsx", root).pathname],
  bundle: true,
  format: "esm",
  platform: "node",
  external: ["react"],
  outfile,
  logLevel: "silent",
});
const { Sidebar } = await import(pathToFileURL(outfile).href);

const categories = [
  ["Foundations", "layers", 9],
  ["Primitives", "bolt", 6],
  ["Forms", "pencil", 7],
  ["Selection", "check-circle", 7],
  ["Feedback", "bell", 3],
  ["Navigation", "menu", 4],
  ["Layout", "grid", 30],
  ["Media/Player", "play", 12],
  ["Data Display", "list", 10],
  ["Overlay", "layers", 4],
  ["Icons", "star", 3],
].map(([label, icon, count]) => ({
  label,
  icon,
  items: Array.from({ length: count }, (_, index) => ({
    label: `${label} ${index + 1}`,
    href: `#${label}-${index + 1}`,
  })),
}));

describe("docs Sidebar", () => {
  it("shows 95 components, icons, and only the active category open", () => {
    const html = renderToStaticMarkup(
      React.createElement(Sidebar, {
        title: "Stackdiorama",
        subtitle: "95 components",
        active: "#Navigation-3",
        home: { label: "Overview", href: "/", icon: "home" },
        quickLinks: [
          { label: "How to install", href: "/install/", icon: "download" },
          { label: "Usage", href: "/usage/", icon: "code" },
          { label: "Credits", href: "/credits/", icon: "music" },
        ],
        categories,
      }),
    );
    assert.match(html, /95 components/);
    assert.doesNotMatch(html, /100 of 100/);
    assert.equal((html.match(/stackdiorama-sidebar__icon/g) ?? []).length, 26);
    // The open category row and its chevron both report expanded.
    assert.equal((html.match(/aria-expanded="true"/g) ?? []).length, 2);
    assert.match(html, /Navigation 3/);
    assert.doesNotMatch(html, /Foundations 1/);
    assert.ok(html.indexOf("Overview") < html.indexOf("How to install"));
    assert.ok(html.indexOf("How to install") < html.indexOf("Usage"));
    assert.ok(html.indexOf("Usage") < html.indexOf("Credits"));
    assert.ok(html.indexOf("Credits") < html.indexOf("Foundations"));
    assert.ok(html.indexOf("Foundations") < html.indexOf("Primitives"));
    assert.ok(html.indexOf("Overlay") < html.indexOf("Icons"));
  });

  it("keeps every category collapsed without an active item", () => {
    const html = renderToStaticMarkup(
      React.createElement(Sidebar, { categories }),
    );
    assert.doesNotMatch(html, /aria-expanded="true"/);
    assert.doesNotMatch(html, /Foundations 1/);
  });
});
