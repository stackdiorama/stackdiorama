import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { ReactIcon } from "../dist/Icons/ReactIcon.js";

const names = ["ReactIcon", "VueIcon", "AngularIcon", "NextJsIcon", "NuxtIcon", "SvelteIcon",
  "AstroIcon", "RemixIcon", "SolidIcon", "EmberIcon", "LaravelIcon", "DjangoIcon"];

describe("framework icons", () => {
  it("exports all 12 per-file framework icons, mono and original", () => {
    for (const name of names) {
      assert.equal(typeof icons[name], "function", name);
      assert.ok(existsSync(new URL(`../dist/Icons/${name}.d.ts`, import.meta.url)), name);
      const mono = renderToStaticMarkup(React.createElement(icons[name], { size: 24 }));
      const orig = renderToStaticMarkup(React.createElement(icons[name], { size: 24, variant: "original" }));
      assert.match(mono, /viewBox="0 0 24 24"/, name);
      assert.match(mono, /currentColor/, name);
      assert.match(orig, /viewBox="0 0 24 24"/, name);
      assert.match(orig, /#[0-9A-F]{6}/, name);
    }
    assert.equal(typeof ReactIcon, "function");
  });

  it("renders official multi-color original artwork", () => {
    const vue = renderToStaticMarkup(React.createElement(icons.VueIcon, { variant: "original" }));
    assert.match(vue, /#41B883/);
    assert.match(vue, /#34495E/);
    const angular = renderToStaticMarkup(React.createElement(icons.AngularIcon, { variant: "original" }));
    assert.match(angular, /linearGradient/);
    assert.match(angular, /#E40035/);
    assert.match(angular, /#6C00F5/);
    const svelte = renderToStaticMarkup(React.createElement(icons.SvelteIcon, { variant: "original" }));
    assert.match(svelte, /#FF3E00/);
    assert.match(svelte, /#FFFFFF/);
    const react = renderToStaticMarkup(React.createElement(icons.ReactIcon, { variant: "original" }));
    assert.match(react, /#61DAFB/);
    assert.match(react, /ellipse/);
  });
});
