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
const outfile = join(cacheDir, `stackdiorama-tabs-install-${process.pid}.mjs`);
buildSync({
  entryPoints: [new URL("src/Tabs.tsx", root).pathname],
  bundle: true,
  format: "esm",
  platform: "node",
  external: ["react"],
  outfile,
  logLevel: "silent",
});
const { Tabs } = await import(pathToFileURL(outfile).href);

const commands = [
  { value: "npm", label: "npm", content: "npm install @stackdio/stackdiorama" },
  { value: "pnpm", label: "pnpm", content: "pnpm add @stackdio/stackdiorama" },
  { value: "yarn", label: "Yarn", content: "yarn add @stackdio/stackdiorama" },
  { value: "bun", label: "Bun", content: "bun add @stackdio/stackdiorama" },
];

describe("Tabs install commands", () => {
  it("shows one command per tab panel", () => {
    for (const item of commands) {
      const html = renderToStaticMarkup(
        React.createElement(Tabs, { label: "Package manager", value: item.value, items: commands }),
      );
      assert.match(html, /role="tablist" aria-label="Package manager"/);
      assert.equal((html.match(/role="tab"/g) ?? []).length, 4);
      assert.equal((html.match(/role="tabpanel"/g) ?? []).length, 1);
      assert.ok(html.includes(item.content), item.value);
      for (const other of commands) {
        if (other.value !== item.value) assert.ok(!html.includes(other.content), other.value);
      }
    }
  });

  it("marks the active segmented tab with the surface background", () => {
    const html = renderToStaticMarkup(
      React.createElement(Tabs, { label: "Package manager", value: "pnpm", items: commands }),
    );
    assert.match(html, /stackdiorama-tabs--segmented/);
    assert.match(html, /aria-selected="true"[^>]*\[background:var\(--stackdiorama-surface\)\]/);
    const pill = renderToStaticMarkup(
      React.createElement(Tabs, { label: "Package manager", value: "pnpm", items: commands, variant: "pill" }),
    );
    assert.match(pill, /aria-selected="true"[^>]*style="[^"]*background:var\(--stackdiorama-slate\)/);
    assert.match(pill, /aria-selected="true"[^>]*style="[^"]*color:#fff/);
  });

  it("keeps custom active colors", () => {
    const html = renderToStaticMarkup(
      React.createElement(Tabs, {
        value: "npm",
        items: commands,
        activeBackground: "#123456",
        activeColor: "#abcdef",
      }),
    );
    assert.match(html, /background:#123456/);
    assert.match(html, /color:#abcdef/);
  });
});
