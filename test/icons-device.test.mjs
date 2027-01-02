import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { PhoneIcon } from "../dist/Icons/PhoneIcon.js";
import { TvIcon } from "../dist/Icons/TvIcon.js";

const NAMES = [
  "PhoneIcon", "SmartphoneIcon", "TabletIcon", "LaptopIcon",
  "WatchIcon", "TvIcon", "MonitorIcon",
];

describe("device icons", () => {
  it("ships per-file phone, tablet, laptop, watch, and tv icons", () => {
    for (const name of NAMES) assert.equal(typeof icons[name], "function", name);
    for (const Icon of [PhoneIcon, TvIcon]) {
      const html = renderToStaticMarkup(React.createElement(Icon, { size: 24 }));
      assert.match(html, /viewBox="0 0 24 24"/);
      assert.match(html, /width="24"/);
      assert.match(html, /stroke="currentColor"/);
      assert.match(html, /stroke-width="2"/);
    }
  });
});
