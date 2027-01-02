import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MonthYearPicker } from "../dist/MonthYearPicker.js";
import { MonthYearSelect } from "../dist/MonthYearSelect.js";

const invalid = new Date("not a date");
const currentYear = String(new Date().getFullYear());

describe("month and year pickers with an Invalid Date", () => {
  it("renders MonthYearPicker for the current month instead of throwing", () => {
    const html = renderToStaticMarkup(React.createElement(MonthYearPicker, {
      value: invalid,
      onChange: () => {},
    }));
    assert.match(html, new RegExp(`>${currentYear}<`));
    assert.doesNotMatch(html, /NaN|Invalid/);
  });

  it("ignores invalid MonthYearPicker bounds", () => {
    const html = renderToStaticMarkup(React.createElement(MonthYearPicker, {
      value: new Date(2027, 0, 15),
      min: invalid,
      max: invalid,
      onChange: () => {},
    }));
    assert.match(html, />2027</);
    assert.doesNotMatch(html, /disabled=""/);
  });

  it("renders MonthYearSelect options without NaN", () => {
    const html = renderToStaticMarkup(React.createElement(MonthYearSelect, {
      value: invalid,
      min: invalid,
      max: invalid,
      onChange: () => {},
    }));
    assert.match(html, new RegExp(`value="${currentYear}"`));
    assert.doesNotMatch(html, /NaN/);
  });

  it("keeps a valid MonthYearSelect value and bounds", () => {
    const html = renderToStaticMarkup(React.createElement(MonthYearSelect, {
      value: new Date(2027, 0, 15),
      min: new Date(2026, 0, 1),
      max: new Date(2028, 11, 31),
      onChange: () => {},
    }));
    assert.match(html, /value="2027"/);
    assert.match(html, /value="2026"/);
    assert.match(html, /value="2028"/);
    assert.doesNotMatch(html, /value="2025"/);
  });
});
