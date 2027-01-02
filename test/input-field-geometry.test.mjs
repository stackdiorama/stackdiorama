import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Input } from "../dist/Input.js";
import { OtpInput, Stepper } from "../dist/OtpInput.js";
import { SearchField } from "../dist/SearchField.js";

const render = (component, props) =>
  renderToStaticMarkup(React.createElement(component, props));

describe("input field geometry (exact old Space)", () => {
  it("SearchField reserves icon and shortcut space inline", () => {
    const html = render(SearchField, { placeholder: "Search components" });
    assert.match(html, /height:2\.875rem/);
    assert.match(html, /padding-left:2\.625rem/);
    assert.match(html, /padding-right:calc\(3\.375rem \+ 0\.75rem\)/);
    assert.match(html, /border-radius:0\.5625rem/);
    assert.match(html, /left:0\.8125rem;width:1\.125rem;height:1\.125rem/);
    assert.match(html, /stackdiorama-search-field__shortcut[^>]*white-space:nowrap/);
    assert.match(html, /Ctrl K|Cmd K/);
  });

  it("Input matches SearchField padding with and without icon", () => {
    const plain = render(Input, { placeholder: "Search components" });
    assert.match(plain, /height:2\.875rem/);
    assert.match(plain, /padding-left:0\.875rem/);
    assert.match(plain, /padding-right:0\.875rem/);
    const withIcon = render(Input, {
      placeholder: "Email",
      icon: React.createElement("svg", { "data-icon": "mail" }),
    });
    assert.match(withIcon, /padding-left:2\.625rem/);
    assert.match(withIcon, /left:0\.8125rem;width:1\.125rem;height:1\.125rem/);
  });

  it("Stepper is fit-content, not a full-width pill", () => {
    const html = render(Stepper, { defaultValue: 2, label: "Quantity" });
    assert.match(html, /width:fit-content;max-width:100%/);
    assert.match(html, /height:2\.75rem/);
    assert.match(html, /border-radius:0\.5625rem/);
    assert.doesNotMatch(html, /border-radius:999px/);
    assert.match(html, /width:2\.625rem;height:100%/);
    assert.match(html, /width:max\(3\.5rem, 3ch\)/);
  });

  it("OtpInput boxes are 48x56 with the old filled and focus states", () => {
    const html = render(OtpInput, { length: 6, defaultValue: "12" });
    assert.match(html, /width:3rem;height:3\.5rem;font-size:1\.375rem/);
    assert.match(html, /min-w-0 flex-\[0_1_auto\]/);
    assert.match(html, /border-radius:0\.625rem/);
    assert.match(html, /border-color:var\(--stackdiorama-teal\)/);
    assert.match(html, /focus:\[box-shadow:0_0_0_0\.1875rem_rgba\(255,138,71,0\.22\)\]/);
  });
});

import { Calendar } from "../dist/Calendar.js";
import { DatePicker } from "../dist/DatePicker.js";
import { Select } from "../dist/Select.js";

describe("select chevron and calendar month/year", () => {
  it("native Select paints one chevron at the right, no-repeat", () => {
    const html = render(Select, {
      options: [{ value: "a", label: "A" }],
    });
    assert.match(html, /background-repeat:no-repeat/);
    assert.match(html, /background-position:right 0\.875rem center/);
    assert.match(html, /background-size:1rem/);
    assert.equal((html.match(/data:image\/svg/g) ?? []).length, 1);
  });

  it("DatePicker and Calendar expose a clear month and year picker", () => {
    const picker = render(DatePicker, { label: "Release date", defaultOpen: true });
    assert.match(picker, /aria-label="Choose month and year, currently/);
    assert.doesNotMatch(picker, /<select/);
    assert.match(picker, /z-index:60/);
    const calendar = render(Calendar, {});
    assert.match(calendar, /aria-label="Choose month and year, currently/);
    assert.doesNotMatch(calendar, /<select/);
  });
});

import { Checkbox } from "../dist/Checkbox.js";
import { Radio } from "../dist/Radio.js";
import { Switch } from "../dist/Switch.js";

describe("checkbox radio switch colors (exact old Space)", () => {
  it("checkbox and radio default to coral, switch to teal", () => {
    assert.match(render(Checkbox, { label: "A", defaultChecked: true }),
      /--stackdiorama-check-color:var\(--stackdiorama-coral, #ff5a5f\)/);
    assert.match(render(Radio, { label: "B", defaultChecked: true }),
      /--stackdiorama-check-color:var\(--stackdiorama-coral, #ff5a5f\)/);
    assert.match(render(Switch, { defaultChecked: true, "aria-label": "On" }),
      /background:var\(--stackdiorama-teal\)/);
    assert.match(render(Switch, { "aria-label": "Off" }),
      /background:var\(--stackdiorama-border-2\)/);
  });
});

import { ColorPicker } from "../dist/ColorPicker.js";
import { RatingStars } from "../dist/Rating.js";

describe("rating and color picker (exact old Space)", () => {
  it("RatingStars fills gold and empties border-2, keyboard ready", () => {
    const html = render(RatingStars, { defaultValue: 3 });
    assert.match(html, /role="radiogroup"/);
    assert.equal((html.match(/role="radio"/g) ?? []).length, 5);
    assert.match(html, /color:var\(--stackdiorama-gold, #ffc145\)/);
    assert.match(html, /color:var\(--stackdiorama-border-2, #d3d8e0\)/);
    assert.match(html, /fill="currentColor" stroke="none"/);
  });

  it("ColorPicker has spectrum, hue, native custom and brand swatches", () => {
    const html = render(ColorPicker, { label: "Accent color" });
    assert.match(html, /stackdiorama-color-picker__spectrum/);
    assert.match(html, /aria-label="Color spectrum, saturation and brightness"/);
    assert.match(html, /aria-label="Hue"/);
    assert.match(html, /type="color"[^>]*aria-label="Pick a custom color"|aria-label="Pick a custom color"[^>]*type="color"/);
    assert.match(html, /Sky #38BDF8/);
    assert.match(html, /Rose #F472B6/);
    assert.match(html, /width:2\.375rem;height:2\.375rem/);
  });
});
