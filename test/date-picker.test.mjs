import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DatePicker } from "../dist/DatePicker.js";

const render = (props, children) =>
  renderToStaticMarkup(React.createElement(DatePicker, props, children));

describe("date picker", () => {
  it("renders controlled value, placeholder, label and disabled state", () => {
    assert.match(render({ value: "2027-01-15", label: "Release" }), /Jan/);
    assert.match(render({ value: null, placeholder: "Pick a day" }), /placeholder="Pick a day"/);
    assert.match(render({ value: "2027-01-15", disabled: true }), /disabled=""/);
    assert.match(render({ value: "2027-01-15", name: "day" }),
      /type="hidden" name="day" value="2027-01-15"/);
  });

  it("uses children as the label when label is omitted", () => {
    assert.match(render({ value: "2027-01-15" }, "Start day"),
      /<label[^>]*>Start day<\/label>/);
    const both = render({ value: "2027-01-15", label: "Start" }, "Extra");
    assert.match(both, /<label[^>]*>Start<\/label>/);
    assert.match(both, /Extra/);
  });

  it("applies variant, size and customization props", () => {
    const html = render({
      value: "2027-01-15", variant: "pill", size: "lg", defaultOpen: true,
      color: "#123456", background: "#abcdef", radius: "0.25rem",
      className: "stackdiorama-custom", placeholder: "Day",
      icon: React.createElement("span", null, "icon"),
      attributes: { "data-testid": "picker", className: "attr" },
      style: { marginTop: "1rem" },
    });
    assert.match(html, /data-variant="pill"/);
    assert.match(html, /data-size="lg"/);
    assert.match(html, /data-testid="picker"/);
    assert.match(html, /stackdiorama-custom/);
    assert.match(html, /attr/);
    assert.match(html, /color:#123456/);
    assert.match(html, /background:#abcdef/);
    assert.match(html, /border-radius:0\.25rem/);
    assert.match(html, /margin-top:1rem/);
    assert.match(html, /min-height:3rem/);
    assert.match(html, />icon</);
    const gradient = render({ gradient: true, gradientFrom: "#111111", gradientTo: "#222222" });
    assert.match(gradient, /linear-gradient\(135deg, #111111, #222222\)/);
  });

  it("sizes in rem and follows the color scheme instead of forcing light", () => {
    const html = render({ defaultOpen: true, defaultMonth: "2027-01-01", value: "2027-01-15" });
    assert.match(html, /min-height:2\.875rem/);
    assert.match(html, /min\(21\.25rem, calc\(100vw - 2rem\)\)/);
    assert.match(html, /light-dark\(#ffffff, #1d2129\)/);
    assert.doesNotMatch(html, /background:var\(--stackdiorama-surface, #fff\)/);
    // Spacing and sizes are rem; only hairline borders stay in px.
    assert.doesNotMatch(html, /(?:min-height|width|height|padding|margin|gap|font-size|border-radius):[0-9.]+px/);
  });

  it("opens by default on the controlled month with a selected day", () => {
    const html = render({ defaultOpen: true, month: "2027-02-01", value: "2027-02-14" });
    assert.match(html, /aria-expanded="true"/);
    assert.match(html, /February 2027/);
    assert.match(html, /aria-selected="true"[^>]*>14<\/button>/);
  });

  it("keeps out-of-range days disabled, clickable only for onDayClick", () => {
    const bounded = render({
      defaultOpen: true, defaultMonth: "2027-01-01", min: "2027-01-10", max: "2027-01-20",
    });
    assert.match(bounded, /__nav--prev"[^>]*disabled=""/);
    assert.match(bounded, /__nav--next"[^>]*disabled=""/);
    const clickable = render({
      defaultOpen: true, defaultMonth: "2027-01-01",
      min: "2027-01-10", onDayClick: () => {},
    });
    assert.match(clickable, /aria-disabled="true"/);
  });
});
