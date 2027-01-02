import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { IconTile } from "../dist/IconTile.js";

describe("IconTile original logo", () => {
  it("paints the whole tile white with a black icon name", () => {
    const html = renderToStaticMarkup(
      React.createElement(IconTile, { variant: "original", label: "Affirm" }, "logo"),
    );
    assert.match(html, /stackdiorama-icon-tile--original/);
    assert.match(html, /background:#ffffff/);
    assert.match(html, /color:#000000/);
    assert.match(html, /stackdiorama-icon-tile__label[^>]*style="[^"]*color:#000000/);
    assert.match(html, />Affirm</);
  });

  it("keeps mono tiles on theme tokens and stays customizable", () => {
    const html = renderToStaticMarkup(
      React.createElement(IconTile, { label: "Play", background: "#123456", color: "#abcdef" }, "icon"),
    );
    assert.match(html, /stackdiorama-icon-tile--mono/);
    assert.match(html, /background:#123456/);
    assert.match(html, /color:#abcdef/);
  });
});
