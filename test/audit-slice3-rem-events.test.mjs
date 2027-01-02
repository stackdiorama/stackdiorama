import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Button } from "../dist/Button.js";
import { ButtonGroup, Fab } from "../dist/ButtonGroup.js";
import { Calendar } from "../dist/Calendar.js";
import { Card } from "../dist/Card.js";
import { Carousel } from "../dist/Carousel.js";
import { CartList } from "../dist/CartList.js";
import { Chart } from "../dist/Chart.js";

describe("slice 3 rem spacing and events", () => {
  it("uses rem spacing and type sizes, keeping hairline borders in px", () => {
    const button = renderToStaticMarkup(React.createElement(Button, null, "Go"));
    assert.match(button, /h-\[2\.75rem\]/);
    assert.match(button, /\[padding:0_1\.125rem\]/);
    assert.match(button, /text-\[0\.90625rem\]/);
    assert.match(button, /gap-\[0\.5rem\]/);
    assert.match(button, /\[border:0\.0625rem_solid_transparent\]/);
    assert.doesNotMatch(button, /\[0-9.]+px\]/);

    const group = renderToStaticMarkup(
      React.createElement(ButtonGroup, { items: [{ label: "A" }, { label: "B" }] }),
    );
    assert.match(group, /min-h-\[2\.5rem\]/);
    assert.match(group, /\[padding:0\.5625rem_1rem\]/);

    const fab = renderToStaticMarkup(React.createElement(Fab, { label: "Add" }));
    assert.match(fab, /height:3\.5rem/);
    assert.match(fab, /padding:0 1\.25rem/);

    const card = renderToStaticMarkup(
      React.createElement(Card, { title: "T", footer: "F" }, "Body"),
    );
    assert.match(card, /p-\[1\.25rem\]/);
    assert.match(card, /mt-\[1rem\]/);
    assert.match(card, /rounded-\[0\.875rem\]/);

    const calendar = renderToStaticMarkup(
      React.createElement(Calendar, { defaultMonth: "2027-01-01", size: "sm" }),
    );
    assert.match(calendar, /min-height:2rem/);
    assert.match(calendar, /width:2\.25rem;height:2\.25rem/);

    const carousel = renderToStaticMarkup(
      React.createElement(Carousel, {
        slides: [{ label: "One" }, { label: "Two" }],
      }),
    );
    assert.match(carousel, /rounded-\[0\.75rem\]/);
    assert.match(carousel, /gap-\[0\.625rem\]/);
    assert.match(carousel, /min-h-\[2\.125rem\]/);

    const cart = renderToStaticMarkup(
      React.createElement(CartList, {
        items: [{ id: "1", title: "Tee", quantity: 1, price: "$9" }],
      }),
    );
    assert.match(cart, /padding:0\.6875rem 0\.8125rem/);
    assert.match(cart, /gap:0\.8125rem/);
    assert.match(cart, /font-size:0\.875rem/);
  });

  it("chains CartList row attribute handlers instead of dropping them", () => {
    const source = readFileSync(new URL("../dist/CartList.js", import.meta.url), "utf8");
    assert.match(source, /rowOnClick\?\./);
    assert.match(source, /itemOnClick\?\./);
    assert.match(source, /rowOnPointerDown\?\./);
    assert.match(source, /itemOnKeyDown\?\./);
  });

  it("keeps Carousel slide aria/inert state and section color customization", () => {
    const html = renderToStaticMarkup(React.createElement(Carousel, {
      color: "#123456",
      style: { color: undefined, marginTop: 4 },
      slides: [
        { label: "One", attributes: { "aria-hidden": false, inert: false } },
        { label: "Two", attributes: { "aria-hidden": false, inert: false } },
      ],
    }));
    assert.match(html, /color:#123456/);
    assert.match(html, /margin-top:4px/);
    // The inactive slide stays hidden/inert even if attributes say otherwise.
    assert.match(html, /aria-hidden="true" inert="" class="stackdiorama-carousel__slide[^>]*aria-label="Two"/);
  });

  it("chains Chart attributes handlers with direct handlers", () => {
    const source = readFileSync(new URL("../dist/Chart.js", import.meta.url), "utf8");
    assert.match(source, /figureProps/);
    assert.match(source, /fromAttributes/);
    const html = renderToStaticMarkup(React.createElement(Chart, {
      data: [{ label: "A", value: 1 }],
      attributes: { id: "chart-1", onClick: () => {} },
      onClick: () => {},
    }));
    assert.match(html, /id="chart-1"/);
    assert.match(html, /cursor-pointer/);
  });
});
