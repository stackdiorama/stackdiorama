import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { Quality4KIcon } from "../dist/Icons/Quality4KIcon.js";

const NAMES = [
  "Quality240pIcon", "Quality360pIcon", "Quality480pIcon", "QualitySDIcon",
  "Quality720pIcon", "QualityHDIcon", "Quality1080pIcon", "QualityFullHDIcon",
  "Quality1440pIcon", "Quality2KIcon", "QualityQHDIcon", "Quality4KIcon",
  "QualityUHDIcon", "Quality8KIcon", "QualityHDRIcon", "QualityHDR10Icon",
  "QualityHDR10PlusIcon", "QualityDolbyVisionIcon", "QualityDolbyAtmosIcon",
  "Quality60FpsIcon", "Quality120FpsIcon", "Quality3DIcon",
];

describe("resolution quality icons", () => {
  it("ships per-file mono and original quality icons with clear labels", () => {
    for (const name of NAMES) assert.equal(typeof icons[name], "function", name);
    const mono = renderToStaticMarkup(React.createElement(Quality4KIcon, { size: 24 }));
    assert.match(mono, />4K</);
    assert.match(mono, /currentColor/);
    const original = renderToStaticMarkup(
      React.createElement(Quality4KIcon, { size: 24, variant: "original" }),
    );
    assert.match(original, />4K</);
    assert.match(original, /#7C4DFF/);
    const fullHd = renderToStaticMarkup(React.createElement(icons.QualityFullHDIcon));
    assert.match(fullHd, />FullHD</);
  });
});

describe("resolution icons without a desktop frame", () => {
  it("renders label only, no monitor rect or stand", () => {
    for (const name of NAMES) {
      for (const variant of ["mono", "original"]) {
        const html = renderToStaticMarkup(React.createElement(icons[name], { size: 24, variant }));
        assert.doesNotMatch(html, /<rect/, `${name} ${variant}`);
        assert.doesNotMatch(html, /M9 21\.5h6/, `${name} ${variant}`);
      }
    }
  });

  it("uses the Dolby double-D brand mark with wordmark", () => {
    for (const [name, label] of [["QualityDolbyAtmosIcon", "ATMOS"], ["QualityDolbyVisionIcon", "VISION"]]) {
      const html = renderToStaticMarkup(React.createElement(icons[name], { size: 24, variant: "original" }));
      assert.match(html, />DOLBY</, name);
      assert.match(html, new RegExp(`>${label}<`), name);
      assert.match(html, /fill-rule="evenodd"/, name);
      assert.match(html, /#000000/, name);
    }
  });
});
