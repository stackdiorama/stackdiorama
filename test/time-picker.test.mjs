import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { TimePicker } from "../dist/TimePicker.js";

const render = (props, children) =>
  renderToStaticMarkup(React.createElement(TimePicker, props, children));

describe("time picker", () => {
  it("renders controlled value, placeholder and disabled state", () => {
    assert.match(render({ value: "09:30", label: "Start" }), /value="09:30"/);
    assert.match(render({ value: null, placeholder: "Pick a time" }), /placeholder="Pick a time"/);
    assert.match(render({ value: "09:30", disabled: true }), /disabled=""/);
  });

  it("formats 12h and custom format without changing the value", () => {
    assert.match(render({ value: "13:05", format: "12h", name: "at" }), /value="1:05 PM"/);
    assert.match(render({ value: "13:05", format: "12h", name: "at" }), /type="hidden" name="at" value="13:05"/);
    assert.match(render({ value: "13:05", format: (value) => `at ${value}` }), /value="at 13:05"/);
    assert.match(render({ value: "13:05", hour12: true, format: "24h" }), /value="13:05"/);
  });

  it("uses children as the label when label is omitted", () => {
    assert.match(render({ value: "09:30" }, "Start time"), /<label[^>]*>Start time<\/label>/);
    const both = render({ value: "09:30", label: "Start" }, "Extra");
    assert.match(both, /<label[^>]*>Start<\/label>/);
    assert.match(both, /Extra/);
  });

  it("applies variant, size and customization props", () => {
    const html = render({
      value: "09:30",
      variant: "filled",
      size: "lg",
      color: "#123456",
      background: "#abcdef",
      radius: 4,
      className: "stackdiorama-custom",
      attributes: { "data-testid": "picker" },
    });
    assert.match(html, /data-variant="filled"/);
    assert.match(html, /data-size="lg"/);
    assert.match(html, /data-testid="picker"/);
    assert.match(html, /stackdiorama-custom/);
    assert.match(html, /color:#123456/);
    assert.match(html, /background:#abcdef/);
    assert.match(html, /border-radius:4px/);
    const gradient = render({ gradient: true, gradientFrom: "#111111", gradientTo: "#222222" });
    assert.match(gradient, /linear-gradient\(135deg, #111111, #222222\)/);
  });

  it("opens by default with step minutes and the exact min minute", () => {
    const html = render({ defaultOpen: true, defaultValue: "09:07", min: "09:07", step: 15 });
    assert.match(html, /aria-expanded="true"/);
    assert.match(html, /aria-selected="true"[^>]*>07<\/button>/);
    assert.match(html, />30<\/button>/);
  });

  it("uses roving tabindex so one option per column is tabbable", () => {
    const html = render({ defaultOpen: true, defaultValue: "09:30", hour12: true });
    const options = [...html.matchAll(/role="option"[^>]*tabindex="(-?\d+)"/g)];
    assert.equal(options.length, 12 + 12 + 2);
    assert.equal(options.filter((match) => match[1] === "0").length, 3);
    assert.match(html, /aria-selected="true" tabindex="0"/);
  });

  it("ignores invalid values instead of clamping them", () => {
    const html = render({ value: "25:99", name: "at", placeholder: "Pick" });
    assert.match(html, /placeholder="Pick"/);
    assert.match(html, /type="hidden" name="at" value=""/);
  });
});
