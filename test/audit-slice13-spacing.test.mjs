import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildSync } from "esbuild";

const root = new URL("../", import.meta.url);
const cacheDir = join(root.pathname, "node_modules", ".cache");
mkdirSync(cacheDir, { recursive: true });

async function load(name) {
  const outfile = join(cacheDir, `stackdiorama-slice13-${name}-${process.pid}.mjs`);
  buildSync({
    entryPoints: [new URL(`src/${name}.tsx`, root).pathname],
    bundle: true,
    format: "esm",
    platform: "node",
    external: ["react"],
    outfile,
    logLevel: "silent",
  });
  return import(pathToFileURL(outfile).href);
}

const { Slider } = await load("Slider");
const { Skeleton } = await load("Skeleton");
const { Splitter } = await load("Splitter");
const { StatCard } = await load("StatCard");
const render = (component, props, children) =>
  renderToStaticMarkup(React.createElement(component, props, children));

describe("audit slice 13: rem spacing and Slider attributes", () => {
  it("uses rem spacing at the previous pixel equivalents", () => {
    const slider = render(Slider, { label: "Volume", defaultValue: 40, showValue: true });
    assert.match(slider, /h-\[2\.5rem\]/);
    assert.match(slider, /gap-\[0\.375rem\]/);
    assert.match(slider, /gap-\[0\.75rem\]/);
    assert.doesNotMatch(slider, /h-\[36px\]|gap-\[(6|12)px\]/);

    assert.match(render(Skeleton, { rows: 2 }), /gap-\[0\.5rem\]/);

    const splitter = render(Splitter, { first: "A", second: "B" });
    assert.match(splitter, /min-h-\[15rem\]/);
    assert.match(splitter, /gap-\[0\.25rem\]/);

    const stat = render(StatCard, { label: "Plays", value: "1", trend: "+1%" });
    assert.match(stat, /px-\[1rem\] py-\[0\.75rem\]/);
    assert.match(stat, /mt-\[0\.125rem\]/);
  });

  it("applies Slider attributes with direct props winning", () => {
    const html = render(Slider, {
      label: "Volume",
      defaultValue: 40,
      className: "direct-class",
      attributes: {
        id: "volume-slider",
        className: "attribute-class",
        "data-testid": "volume",
        "aria-label": "Attribute label",
        style: { opacity: 0.5 },
      },
    });
    assert.match(html, /id="volume-slider"/);
    assert.match(html, /data-testid="volume"/);
    assert.match(html, /attribute-class direct-class/);
    assert.match(html, /aria-label="Attribute label"/);
    assert.match(html, /opacity:0\.5/);

    const direct = render(Slider, {
      label: "Volume",
      "aria-label": "Direct label",
      attributes: { "aria-label": "Attribute label" },
    });
    assert.match(direct, /aria-label="Direct label"/);
  });

  it("chains attributes handlers before direct handlers", () => {
    const source = readFileSync(new URL("src/Slider.tsx", root), "utf8");
    assert.match(source, /attributes\?\.onChange\?\.\(event\); onChange\?\.\(event\); onValueChange/);
    assert.match(source, /attributes\?\.onPointerUp\?\.\(event\); onPointerUp\?\.\(event\); commit/);
    assert.match(source, /attributes\?\.onBlur\?\.\(event\); onBlur\?\.\(event\); commit/);
  });
});
