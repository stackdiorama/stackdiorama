import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { ShopeeIcon } from "../dist/Icons/ShopeeIcon.js";

const CASES = [
  ["ShopeeIcon", "#EE4D2D"],
  ["TokopediaIcon", "#42B549"],
  ["LazadaIcon", "#000083"],
  ["AmazonIcon", "#FF9900"],
  ["EBayIcon", "#F12C2D"],
];

describe("ecommerce icons", () => {
  it("ships per-file mono and original ecommerce brand icons", () => {
    for (const [name, brandColor] of CASES) {
      assert.equal(typeof icons[name], "function", name);
      const mono = renderToStaticMarkup(React.createElement(icons[name], { size: 24 }));
      assert.match(mono, /currentColor/, name + " mono");
      assert.ok(!mono.toUpperCase().includes(brandColor), name + " mono leaks brand color");
      assert.match(mono, /preserveAspectRatio="xMidYMid meet"/, name + " contained");
      const original = renderToStaticMarkup(
        React.createElement(icons[name], { size: 24, variant: "original" }),
      );
      assert.ok(original.toUpperCase().includes(brandColor), name + " original color");
    }
    const shopee = renderToStaticMarkup(React.createElement(ShopeeIcon, { size: 24 }));
    assert.match(shopee, /viewBox="0 0 24 24"/);
  });
});
