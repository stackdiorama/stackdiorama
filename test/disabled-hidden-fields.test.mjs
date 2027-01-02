import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DatePicker } from "../dist/DatePicker.js";
import { MultiSelect } from "../dist/MultiSelect.js";
import { RangeSlider } from "../dist/RangeSlider.js";
import { Select } from "../dist/Select.js";
import { TimePicker } from "../dist/TimePicker.js";

const hidden = (html) => html.match(/<input type="hidden"[^>]*>/g) ?? [];

describe("disabled hidden form fields", () => {
  it("keeps disabled values out of form submission", () => {
    const cases = [
      React.createElement(Select, {
        variant: "custom", name: "choice", value: "a", disabled: true,
        options: [{ value: "a", label: "A" }],
      }),
      React.createElement(MultiSelect, {
        name: "tags", value: ["a"], disabled: true,
        options: [{ value: "a", label: "A" }],
      }),
      React.createElement(DatePicker, {
        name: "day", value: "2027-01-15", disabled: true,
      }),
      React.createElement(TimePicker, {
        name: "at", value: "09:30", disabled: true,
      }),
      React.createElement(RangeSlider, {
        names: ["low", "high"], value: [20, 80], disabled: true,
      }),
    ];
    for (const element of cases) {
      const fields = hidden(renderToStaticMarkup(element));
      assert.ok(fields.length > 0);
      for (const field of fields) assert.match(field, / disabled=""/);
    }
  });

  it("still submits enabled values", () => {
    const html = renderToStaticMarkup(React.createElement(Select, {
      variant: "custom", name: "choice", value: "a",
      options: [{ value: "a", label: "A" }],
    }));
    assert.deepEqual(hidden(html), [
      '<input type="hidden" name="choice" value="a"/>',
    ]);
  });
});
