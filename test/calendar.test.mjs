import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Calendar } from "../dist/Calendar.js";
import { DatePicker } from "../dist/DatePicker.js";

const variants = [
  "default", "rounded", "square", "pill",
  "bordered", "ghost", "gradient", "today-outline",
];

describe("Calendar and DatePicker match the Space", () => {
  it("renders every Space day-button variant", () => {
    for (const variant of variants) {
      const html = renderToStaticMarkup(React.createElement(Calendar, {
        variant,
        value: new Date(2027, 0, 15),
        defaultMonth: new Date(2027, 0, 1),
      }));
      assert.match(html, new RegExp(`data-variant="${variant}"`), variant);
      assert.match(html, /January 2027/, variant);
      assert.match(html, />Mo</, variant);
      assert.match(html, /aria-selected="true"/, variant);
    }
  });

  it("renders a selected range with in-range days", () => {
    const html = renderToStaticMarkup(React.createElement(Calendar, {
      variant: "pill",
      range: true,
      rangeValue: [new Date(2027, 0, 15), new Date(2027, 0, 20)],
      defaultMonth: new Date(2027, 0, 1),
    }));
    assert.equal((html.match(/aria-selected="true"/g) ?? []).length, 2);
    assert.match(html, /is-in-range|inrange|border-radius:999px/);
  });

  it("renders DatePicker range value like the Space usage", () => {
    const html = renderToStaticMarkup(React.createElement(DatePicker, {
      variant: "pill",
      range: true,
      rangeValue: ["2027-01-15", "2027-01-20"],
      label: "Release date",
    }));
    assert.match(html, /Release date/);
    assert.match(html, /Jan/);
  });
});

describe("Calendar customization", () => {
  const render = (props, children) =>
    renderToStaticMarkup(React.createElement(Calendar, props, children));

  it("applies color, background, radius and merges attributes", () => {
    const html = render({
      defaultMonth: "2027-01-01", color: "rgb(1,2,3)",
      background: "rgb(4,5,6)", radius: 24, className: "mine",
      attributes: { id: "cal", className: "attr", style: { marginTop: 7 } },
      style: { marginBottom: 9 },
    });
    assert.match(html, /color:rgb\(1,2,3\)/);
    assert.match(html, /background:rgb\(4,5,6\)/);
    assert.match(html, /border-radius:1.5rem/);
    assert.match(html, /class="[^"]*attr mine"/);
    assert.match(html, /id="cal"/);
    assert.match(html, /margin-top:7px/);
    assert.match(html, /margin-bottom:9px/);
  });

  it("toggles the gradient with gradientFrom and gradientTo", () => {
    const on = render({
      defaultMonth: "2027-01-01", gradient: true,
      gradientFrom: "#111111", gradientTo: "#222222", background: "#333333",
    });
    assert.match(on, /linear-gradient\(135deg, #111111, #222222\)/);
    const off = render({
      defaultMonth: "2027-01-01", gradient: false, background: "#333333",
    });
    assert.match(off, /background:#333333/);
    assert.doesNotMatch(off, /linear-gradient/);
  });

  it("supports size, firstDay, locale, renderDay and children", () => {
    const html = render({
      defaultMonth: "2027-01-01", size: "sm", firstDay: 0,
      renderDay: (day) => React.createElement("em", null, `D${day.date.getDate()}`),
    }, React.createElement("p", null, "kid"));
    assert.match(html, /data-size="sm"/);
    assert.match(html, /min-height:2rem/);
    assert.ok(html.indexOf(">Su<") < html.indexOf(">Mo<"));
    assert.match(html, /<em>D15<\/em>/);
    assert.match(html, /<p>kid<\/p>/);
    assert.match(render({ defaultMonth: "2027-01-01", locale: "de-DE" }), /Januar 2027/);
  });

  it("honors min, max and disabled, and keeps disabled days clickable for onDayClick", () => {
    const bounded = render({ defaultMonth: "2027-01-01", min: "2027-01-10", max: "2027-01-20" });
    assert.match(bounded, /__prev"[^>]*disabled=""/);
    assert.match(bounded, /__next"[^>]*disabled=""/);
    const disabled = render({ defaultMonth: "2027-01-01", disabled: true, showTodayButton: true });
    assert.equal((disabled.match(/disabled=""/g) ?? []).length, 46);
    const clickable = render({
      defaultMonth: "2027-01-01", disabledDates: ["2027-01-15"], onDayClick: () => {},
    });
    assert.match(clickable, /aria-disabled="true"/);
    assert.doesNotMatch(clickable, /disabled=""/);
  });
});
