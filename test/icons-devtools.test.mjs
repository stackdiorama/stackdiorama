import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { DockerIcon } from "../dist/Icons/DockerIcon.js";

const names = ["DockerIcon", "KubernetesIcon", "GitIcon", "NpmIcon", "NodeIcon", "PythonIcon"];

describe("dev tool icons", () => {
  it("exports all 6 per-file dev tool icons, mono and original", () => {
    for (const name of names) {
      assert.equal(typeof icons[name], "function", name);
      const mono = renderToStaticMarkup(React.createElement(icons[name], { size: 24 }));
      const orig = renderToStaticMarkup(React.createElement(icons[name], { size: 24, variant: "original" }));
      assert.match(mono, /viewBox="0 0 24 24"/, name);
      assert.match(mono, /fill="currentColor"/, name);
      assert.match(orig, /(color:|fill=")#[0-9A-Fa-f]{3,6}/, name);
      assert.notEqual(orig, mono, name);
    }
    assert.equal(typeof DockerIcon, "function");
  });
});
