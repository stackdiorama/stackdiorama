import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildSync } from "esbuild";

const root = new URL("../", import.meta.url);
const source = readFileSync(new URL("src/AddToCart.tsx", root), "utf8");

// Bundle the single component so this audit does not depend on a full build.
const cacheDir = join(root.pathname, "node_modules", ".cache");
mkdirSync(cacheDir, { recursive: true });
const outfile = join(cacheDir, `stackdiorama-addtocart-audit-${process.pid}.mjs`);
buildSync({
  entryPoints: [new URL("src/AddToCart.tsx", root).pathname],
  bundle: true,
  format: "esm",
  platform: "node",
  external: ["react"],
  outfile,
  logLevel: "silent",
});
const { AddToCart } = await import(pathToFileURL(outfile).href);
const render = (props, children) =>
  renderToStaticMarkup(React.createElement(AddToCart, props, children));

describe("audit: AddToCart", () => {
  it("keeps the solid default with plus icon and no gradient", () => {
    const html = render(null);
    assert.match(html, /Add to cart/);
    assert.match(html, /data-state="idle"/);
    assert.doesNotMatch(html, /linear-gradient/);
    assert.match(html, /border-radius:0\.75rem/);
  });

  it("honours pill instead of forcing the default radius", () => {
    assert.match(render({ pill: true }), /border-radius:62\.4375rem/);
    assert.match(render({ pill: true, radius: 4 }), /border-radius:0\.25rem/);
  });

  it("uses color as the gradient first stop and tone when color is unset", () => {
    assert.match(
      render({ gradient: true, color: "#111111" }),
      /linear-gradient\(120deg, #111111,/,
    );
    assert.match(
      render({ variant: "gradient", tone: "teal" }),
      /linear-gradient\(120deg, var\(--stackdiorama-teal\),/,
    );
  });

  it("keeps color effective as text color over an explicit background", () => {
    const html = render({ color: "#123456", background: "#eeeeee" });
    assert.match(html, /background:#eeeeee/);
    assert.match(html, /color:#123456/);
  });

  it("leftIcon is the idle icon and never replaces the success check", () => {
    const idle = render({ leftIcon: React.createElement("span", null, "LEFT") });
    assert.match(idle, />LEFT</);
    const success = render({
      leftIcon: React.createElement("span", null, "LEFT"),
      defaultState: "success",
    });
    assert.doesNotMatch(success, />LEFT</);
    assert.match(success, /m4 12 5 5L20 6/);
  });

  it("guards re-entry, honours onClick cancellation, and locks error width", () => {
    assert.match(source, /if \(disabled \|\| busy \|\| busyRef\.current\) return;/);
    assert.match(source, /onClick\?\.\(event\);\s+\/\/[^\n]*\n\s+if \(event\.defaultPrevented\) return;/);
    assert.match(source, /lockedWidth && current !== "idle"/);
    assert.doesNotMatch(source, /current !== "error"\s*\n?\s*\? \{ minWidth/);
  });

  it("schedules the return to idle before success and error callbacks", () => {
    const success = source.indexOf("later(successDuration");
    assert.ok(success > -1 && success < source.indexOf('change("success")'));
    const error = source.indexOf("later(errorDuration");
    assert.ok(error > -1 && error < source.indexOf('change("error")'));
  });
});
