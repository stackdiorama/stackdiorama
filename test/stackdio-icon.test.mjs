import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { StackdioIcon } from "../dist/Icons/StackdioIcon.js";

describe("Stackdio icon", () => {
  it("ships per-file original and mono variants", () => {
    assert.equal(icons.StackdioIcon, StackdioIcon);
    const mono = renderToStaticMarkup(React.createElement(StackdioIcon, { size: 24 }));
    assert.match(mono, /viewBox="-58 0 828 828"/);
    assert.match(mono, /currentColor/);
    assert.match(mono, /opacity="0.45"/);
    const original = renderToStaticMarkup(
      React.createElement(StackdioIcon, { size: 24, variant: "original" }),
    );
    assert.match(original, /#ffc145/);
    assert.match(original, /#ff8a47/);
    assert.match(original, /#ff5a5f/);
    assert.doesNotMatch(original, /currentColor/);
  });
});
