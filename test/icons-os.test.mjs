import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { WindowsIcon } from "../dist/Icons/WindowsIcon.js";

const NAMES = [
  "WindowsIcon", "MacOSIcon", "LinuxIcon", "AndroidIcon", "IOSIcon",
  "UbuntuIcon", "DebianIcon", "FedoraIcon", "ArchLinuxIcon",
];

describe("operating system icons", () => {
  it("ships per-file mono and original OS icons", () => {
    for (const name of NAMES) {
      assert.equal(typeof icons[name], "function", name);
      const mono = renderToStaticMarkup(React.createElement(icons[name], { size: 24 }));
      assert.match(mono, /viewBox="0 0 24 24"/, name);
      assert.match(mono, /currentColor/, name);
      const original = renderToStaticMarkup(
        React.createElement(icons[name], { size: 24, variant: "original" }),
      );
      assert.match(original, /color:#[0-9A-Fa-f]{6}/, name);
    }
    const windows = renderToStaticMarkup(
      React.createElement(WindowsIcon, { variant: "original" }),
    );
    assert.match(windows, /#0078D4/);
  });
});
