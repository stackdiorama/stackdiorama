import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DatePicker } from "../dist/DatePicker.js";
import { DescriptionList } from "../dist/DescriptionList.js";
import { DeviceFrame } from "../dist/DeviceFrame.js";

const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const render = (type, props, children) =>
  renderToStaticMarkup(React.createElement(type, props, children));

describe("retry5 slice5 DatePicker DescriptionList DeviceFrame", () => {
  it("DatePicker rejects rollover and malformed ISO values", () => {
    for (const value of ["2026-02-31", "2026-13-01", "2026-2-03", "2026-02-03x"]) {
      const html = render(DatePicker, { value, name: "day" });
      assert.match(html, /value=""/, value);
      assert.doesNotMatch(html, /stackdiorama-date-picker__clear"/, value);
    }
    const ok = render(DatePicker, { value: "2026-02-28", name: "day" });
    assert.match(ok, /name="day" value="2026-02-28"/);
  });

  it("DatePicker range-only value is clearable and submitted", () => {
    const html = render(DatePicker, {
      range: true, rangeValue: ["2026-03-04", null], name: "trip",
    });
    assert.match(html, /stackdiorama-date-picker__clear"/);
    assert.match(html, /name="trip" value="2026-03-04"/);
    assert.match(src("DatePicker.tsx"), /next = \[rangeISO\[0\], iso\]/);
    assert.match(src("DatePicker.tsx"), /clearable && hasValue/);
  });

  it("DatePicker keeps one tabbable day when month is controlled elsewhere", () => {
    const html = render(DatePicker, {
      value: "2026-01-15", month: "2026-06-01", defaultOpen: true,
    });
    const tabbable = html.match(/tabindex="0"/g) ?? [];
    assert.equal(tabbable.length, 1);
    assert.match(src("DatePicker.tsx"), /shiftMonthKeepingDay\(viewMonth, focusedDate\.getDate\(\), -1\)/);
  });

  it("DescriptionList copy failure paths and duplicate ids are safe", () => {
    const html = render(DescriptionList, {
      copyable: true,
      items: [
        { id: "same", label: "A", value: "1" },
        { id: "same", label: "B", value: "2" },
      ],
    });
    assert.equal((html.match(/stackdiorama-description-list__copy/g) ?? []).length, 2);
    const source = src("DescriptionList.tsx");
    assert.match(source, /onCopyError\?\.\(item, index\);\s+return;/);
    assert.match(source, /navigator\.clipboard\?\.writeText/);
    assert.match(source, /area\.readOnly = true/);
  });

  it("DeviceFrame omnibox strips scheme and hides lock for http", () => {
    const https = render(DeviceFrame, {
      variant: "chrome", url: "https://stackdio.id/oru",
    }, "Face");
    assert.match(https, />stackdio\.id</);
    assert.match(https, />\/oru</);
    assert.doesNotMatch(https, />https:</);
    const http = render(DeviceFrame, {
      variant: "chrome", url: "http://stackdio.id/oru",
    }, "Face");
    assert.doesNotMatch(http, /<rect x="5" y="11"/);
  });

  it("DeviceFrame sanitizes tab count and watch gradient=false is solid", () => {
    const tabs = render(DeviceFrame, { variant: "chrome", tabCount: Number.NaN }, "Face");
    assert.match(tabs, />3<\/span>/);
    const many = render(DeviceFrame, { variant: "chrome", tabCount: 123.9 }, "Face");
    assert.match(many, />99<\/span>/);
    const watch = render(DeviceFrame, {
      variant: "watch", gradient: false, background: "#333333", title: "Song",
    });
    assert.doesNotMatch(watch, /linear-gradient/);
  });
});
