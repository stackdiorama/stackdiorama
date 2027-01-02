import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DescriptionList } from "../dist/DescriptionList.js";

const items = [
  { id: "artist", label: "Artist", value: "ORU", hint: "Fictional band" },
  { id: "genre", label: "Genre", value: "Rock", disabled: true },
];

describe("DescriptionList", () => {
  it("renders prefixed classes and customization props", () => {
    const html = renderToStaticMarkup(React.createElement(DescriptionList, {
      items, title: "Details", footer: "Footer", bordered: true, striped: true,
      color: "#123456", background: "#abcdef", radius: "20px",
      className: "extra-class", style: { opacity: 0.9 },
      attributes: { id: "details", "data-kind": "meta", className: "attr-class" },
    }, "Child content"));
    assert.match(html, /stackdiorama-description-list--bordered/);
    assert.match(html, /stackdiorama-description-list--striped/);
    assert.match(html, /stackdiorama-description-list__item/);
    assert.match(html, /stackdiorama-description-list__label/);
    assert.match(html, /stackdiorama-description-list__value/);
    assert.match(html, /attr-class/);
    assert.match(html, /extra-class/);
    assert.match(html, /id="details"/);
    assert.match(html, /data-kind="meta"/);
    assert.match(html, /color:#123456/);
    assert.match(html, /background:#abcdef/);
    assert.match(html, /border-radius:20px/);
    assert.match(html, /opacity:0\.9/);
    assert.match(html, /Child content/);
    assert.doesNotMatch(html, /is-bordered|is-striped/);
  });

  it("renders a gradient background when enabled", () => {
    const html = renderToStaticMarkup(React.createElement(DescriptionList, {
      items, gradient: true, gradientFrom: "#111111", gradientTo: "#222222",
    }));
    assert.match(html, /linear-gradient\(135deg, #111111, #222222\)/);
  });

  it("makes enabled items keyboard-focusable buttons only when a handler is set", () => {
    const plain = renderToStaticMarkup(React.createElement(DescriptionList, { items }));
    assert.doesNotMatch(plain, /role="button"/);

    const html = renderToStaticMarkup(React.createElement(DescriptionList, {
      items, onSelect: () => {},
    }));
    assert.match(html, /role="button" tabindex="0"/);
    assert.match(html, /stackdiorama-description-list__item--clickable/);
    assert.match(html, /stackdiorama-description-list__item--disabled/);
    assert.match(html, /aria-disabled="true"/);
    assert.equal((html.match(/role="button"/g) ?? []).length, 1);
  });

  it("merges per-item className, style, and attributes", () => {
    const html = renderToStaticMarkup(React.createElement(DescriptionList, {
      items: [{
        id: "a", label: "A", value: "1", className: "item-class",
        style: { opacity: 0.5 },
        attributes: { "data-item": "a", className: "item-attr-class", style: { marginTop: 4 } },
      }],
    }));
    assert.match(html, /data-item="a"/);
    assert.match(html, /item-attr-class/);
    assert.match(html, /item-class/);
    assert.match(html, /margin-top:4px/);
    assert.match(html, /opacity:0\.5/);
    assert.doesNotMatch(html, /role="button"/);
  });

  it("makes an item clickable from its own onClick or attributes.onClick", () => {
    const byItem = renderToStaticMarkup(React.createElement(DescriptionList, {
      items: [{ id: "a", label: "A", value: "1", onClick: () => {} }],
    }));
    assert.match(byItem, /role="button" tabindex="0"/);

    const byAttributes = renderToStaticMarkup(React.createElement(DescriptionList, {
      items: [{ id: "a", label: "A", value: "1", attributes: { onClick: () => {} } }],
    }));
    assert.match(byAttributes, /role="button" tabindex="0"/);

    const disabled = renderToStaticMarkup(React.createElement(DescriptionList, {
      items: [{ id: "a", label: "A", value: "1", disabled: true, onClick: () => {} }],
    }));
    assert.doesNotMatch(disabled, /role="button"/);
    assert.match(disabled, /aria-disabled="true"/);
  });

  it("uses rem sizing, dark-aware colors, root icon, and variant class", () => {
    const html = renderToStaticMarkup(React.createElement(DescriptionList, {
      items, title: "Details", icon: "i", variant: "striped", size: "lg",
      copyable: true, footer: "Footer",
    }));
    assert.match(html, /stackdiorama-description-list--striped/);
    assert.match(html, /stackdiorama-description-list--lg/);
    assert.match(html, /stackdiorama-description-list__header-icon/);
    assert.match(html, /border-radius:0\.75rem/);
    assert.match(html, /font-size:0\.875rem/);
    assert.match(html, /light-dark\(#282d35, #f2f4f7\)/);
    assert.doesNotMatch(html, /[0-9]px/);
  });

  it("renders the empty label and copy buttons", () => {
    const empty = renderToStaticMarkup(React.createElement(DescriptionList, { items: [] }));
    assert.match(empty, /stackdiorama-description-list__empty/);
    assert.match(empty, /No details/);

    const html = renderToStaticMarkup(React.createElement(DescriptionList, { items, copyable: true }));
    assert.match(html, /aria-label="Copy Artist"/);
    assert.match(html, /stackdiorama-description-list__copy/);
  });
});
