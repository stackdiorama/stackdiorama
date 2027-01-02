import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as main from "../dist/index.js";

const root = new URL("../", import.meta.url);
const PROPS = ["color", "background", "gradient", "gradientFrom", "gradientTo", "radius"];
// Not component props: a bag of per-section props for Foundations, whose
// own FoundationsProps declares the customization props.
const NOT_COMPONENT_PROPS = new Set(["FoundationsSectionProps"]);

// Every interface in src/, so `extends` chains (BaseCardProps,
// HeroBaseProps, BottomNavProps, Omit<PlayerProps, ...>, ...) resolve to
// the props they actually inherit instead of being skipped.
function interfaceIndex(files) {
  const byName = new Map();
  for (const file of files) {
    const source = readFileSync(new URL(`src/${file}`, root), "utf8");
    for (const [, name, extendsClause, body] of source.matchAll(/(?:export )?interface (\w+)([^{]*)\{\n([\s\S]*?)\n\}/g)) {
      if (!byName.has(name)) byName.set(name, []);
      byName.get(name).push({ extendsClause, body });
    }
  }
  return byName;
}

function declaresProp(byName, name, prop, seen = new Set()) {
  if (seen.has(name)) return false;
  seen.add(name);
  for (const { extendsClause, body } of byName.get(name) ?? []) {
    if (new RegExp(`^\\s+${prop}\\?:`, "m").test(body)) return true;
    for (const base of extendsClause.match(/[A-Za-z_]\w*/g) ?? []) {
      if (["extends", "Omit", "Partial", "Pick"].includes(base)) continue;
      if (declaresProp(byName, base, prop, seen)) return true;
    }
  }
  return false;
}

describe("customizable: every component", () => {
  it("declares color, background, gradient, gradientFrom, gradientTo and radius", () => {
    const files = readdirSync(new URL("src/", root)).filter((name) => name.endsWith(".tsx"));
    assert.ok(files.length >= 70);
    const byName = interfaceIndex(files);
    for (const file of files) {
      const source = readFileSync(new URL(`src/${file}`, root), "utf8");
      if (file === "Drawer.tsx") continue;
      if (!source.includes("export function")) continue; // re-export shim
      const interfaces = [...source.matchAll(/export interface (\w+Props)([^{]*)\{([\s\S]*?)\n\}/g)];
      assert.ok(interfaces.length > 0, `${file} has no Props interface`);
      for (const [, name] of interfaces) {
        if (NOT_COMPONENT_PROPS.has(name)) continue;
        for (const prop of PROPS) {
          assert.ok(declaresProp(byName, name, prop), `${file} ${name} is missing ${prop}`);
        }
      }
    }
  });

  it("renders gradient, background, color and radius from props", () => {
    const gradient = renderToStaticMarkup(React.createElement(main.Card, {
      gradient: true, gradientFrom: "#111111", gradientTo: "#222222", radius: 4,
    }, "x"));
    assert.match(gradient, /linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(gradient, /border-radius:4px/);

    const solid = renderToStaticMarkup(React.createElement(main.Button, {
      variant: "gradient", gradient: false, background: "#333333",
    }, "x"));
    assert.match(solid, /background:#333333/);
    assert.doesNotMatch(solid, /style="[^"]*linear-gradient/);

    const field = renderToStaticMarkup(React.createElement(main.Input, {
      color: "#444444", background: "#555555", radius: 6, "aria-label": "Name",
    }));
    assert.match(field, /color:#444444/);
    assert.match(field, /background:#555555/);
    assert.match(field, /border-radius:0\.375rem/);
  });

  it("customStyle lets an explicit style win", () => {
    const style = main.customStyle(
      { background: "#000000" },
      { gradient: true, gradientFrom: "#111111", gradientTo: "#222222", radius: 8 },
      { background: "#abcdef" },
    );
    assert.equal(style.background, "#abcdef");
    assert.equal(style.borderRadius, 8);
  });
});
