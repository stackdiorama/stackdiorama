import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CartList } from "../dist/CartList.js";

describe("CartList customization", () => {
  it("formats numeric prices and shows subtotal with checkout", () => {
    const html = renderToStaticMarkup(React.createElement(CartList, {
      items: [{ id: "1", title: "Tee", quantity: 2, priceAmount: 12.5 }],
      currency: "USD", locale: "en-US", onCheckout: () => {},
    }));
    assert.match(html, /\$12\.50/);
    assert.match(html, /Subtotal/);
    assert.match(html, /\$25\.00/);
    assert.match(html, /Checkout/);
  });

  it("applies variant, size, gradient, and merged attributes", () => {
    const html = renderToStaticMarkup(React.createElement(CartList, {
      items: [{ id: "1", title: "Tee", quantity: 1, price: "$9" }],
      variant: "divided", size: "sm", gradient: true,
      gradientFrom: "#111111", gradientTo: "#222222",
      className: "outer", attributes: { className: "from-attributes", id: "cart" },
    }));
    assert.match(html, /data-variant="divided"/);
    assert.match(html, /data-size="sm"/);
    assert.match(html, /linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(html, /outer/);
    assert.match(html, /from-attributes/);
    assert.match(html, /id="cart"/);
  });

  it("renders custom empty text, description, and action", () => {
    const html = renderToStaticMarkup(React.createElement(CartList, {
      items: [], emptyText: "Nothing here yet", emptyDescription: "Add a track.",
      emptyActionLabel: "Browse", onEmptyAction: () => {},
      background: "#fafafa", color: "#123456", radius: 16,
    }));
    assert.match(html, /Nothing here yet/);
    assert.match(html, /Add a track\./);
    assert.match(html, /Browse/);
    assert.match(html, /background:#fafafa/);
    assert.match(html, /color:#123456/);
    assert.match(html, /border-radius:16px/);
  });

  it("disables stepper buttons at quantity bounds", () => {
    const html = renderToStaticMarkup(React.createElement(CartList, {
      items: [{ id: "1", title: "Tee", quantity: 1 }],
      minQuantity: 1, maxQuantity: 1,
    }));
    assert.match(html, /aria-label="Decrease quantity" disabled=""/);
    assert.match(html, /aria-label="Increase quantity" disabled=""/);
  });
});
