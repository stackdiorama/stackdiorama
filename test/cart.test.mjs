import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AddToCart } from "../dist/AddToCart.js";
import { CartList } from "../dist/CartList.js";

describe("AddToCart", () => {
  it("renders the idle label with per-component types", () => {
    const html = renderToStaticMarkup(React.createElement(AddToCart, null));
    assert.match(html, /Add to cart/);
    assert.match(html, /data-state="idle"/);
    assert.doesNotMatch(html, /aria-busy/);
    assert.ok(existsSync(new URL("../dist/AddToCart.d.ts", import.meta.url)));
  });

  it("renders loading as disabled, busy, with spinner and custom label", () => {
    const html = renderToStaticMarkup(React.createElement(AddToCart, {
      defaultState: "loading", loadingLabel: "Wait a moment",
    }));
    assert.match(html, /Wait a moment/);
    assert.match(html, /disabled=""/);
    assert.match(html, /aria-busy="true"/);
    assert.match(html, /stackdiorama-spinner/);
  });

  it("renders a progress bar instead of a spinner when asked", () => {
    const html = renderToStaticMarkup(React.createElement(AddToCart, {
      defaultState: "loading", indicator: "progress",
    }));
    assert.match(html, /role="progressbar"/);
    assert.match(html, /aria-valuenow="0"/);
    assert.doesNotMatch(html, /stackdiorama-spinner/);
  });

  it("renders the success state with its label and check icon", () => {
    const html = renderToStaticMarkup(React.createElement(AddToCart, {
      defaultState: "success", successLabel: "In your cart",
    }));
    assert.match(html, /In your cart/);
    assert.match(html, /data-state="success"/);
    assert.match(html, /m4 12 5 5L20 6/);
  });
});

describe("CartList", () => {
  const items = [
    { id: "1", title: "ORU Tee", subtitle: "Size M", quantity: 1, price: "$24" },
    { id: "2", title: "Mada Ikiteiru", subtitle: "Album", quantity: 2, price: "$18" },
  ];

  it("renders items with a labelled delete button per row", () => {
    const html = renderToStaticMarkup(React.createElement(CartList, { items }));
    assert.match(html, /ORU Tee/);
    assert.match(html, /aria-label="Delete ORU Tee"/);
    assert.match(html, /aria-label="Delete Mada Ikiteiru"/);
    assert.match(html, /ArrowLeft/);
    assert.ok(existsSync(new URL("../dist/CartList.d.ts", import.meta.url)));
  });

  it("renders custom item content and a custom delete label", () => {
    const html = renderToStaticMarkup(React.createElement(CartList, {
      items: [{ id: "9", title: "Custom", content: React.createElement("em", null, "Anything") }],
      deleteLabel: (item) => `Remove ${item.title}`,
      deleteIcon: null,
    }));
    assert.match(html, /<em>Anything<\/em>/);
    assert.match(html, /aria-label="Remove Custom"/);
  });

  it("renders the empty state when there are no items", () => {
    const html = renderToStaticMarkup(React.createElement(CartList, { items: [] }));
    assert.match(html, /Your cart is empty\./);
  });
});
