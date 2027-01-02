import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  ButtonGroup,
  Fab,
  SplitButton,
  ToggleButton,
} from "../dist/ButtonGroup.js";

const h = React.createElement;
const render = (component, props, children) =>
  renderToStaticMarkup(h(component, props, children));

describe("ToggleButton", () => {
  it("keeps the default unpressed and pressed looks", () => {
    const off = render(ToggleButton, null, "Bold");
    assert.match(off, /aria-pressed="false"/);
    assert.match(off, /background:var\(--stackdiorama-surface\)/);
    const on = render(ToggleButton, { defaultPressed: true }, "Bold");
    assert.match(on, /aria-pressed="true"/);
    assert.match(on, /is-pressed/);
    assert.match(on, /background:var\(--stackdiorama-coral-strong\)/);
  });

  it("honors variant, gradient, pressed overrides, radius, size and icon", () => {
    const gradient = render(
      ToggleButton,
      {
        pressed: true,
        variant: "gradient",
        gradientFrom: "#111111",
        gradientTo: "#222222",
        radius: 7,
        size: "lg",
        icon: h("span", null, "I"),
        iconPosition: "right",
      },
      0,
    );
    assert.match(gradient, /background:linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(gradient, /border-radius:0.4375rem/);
    assert.match(gradient, /min-h-\[3rem\]/);
    assert.match(gradient, />0<\/span><span>I</);

    const pressed = render(
      ToggleButton,
      {
        pressed: true,
        color: "#111111",
        background: "#222222",
        pressedColor: "#333333",
        pressedBackground: "#444444",
      },
      "Bold",
    );
    assert.match(pressed, /color:#333333/);
    assert.match(pressed, /background:#444444/);

    const outline = render(ToggleButton, { variant: "outline" }, "Bold");
    assert.match(outline, /background:transparent/);
    assert.match(outline, /data-variant="outline"/);
  });

  it("forwards attributes, native props, className and style", () => {
    const html = render(
      ToggleButton,
      {
        title: "Hint",
        "data-track": "bold",
        className: "extra-class",
        style: { marginTop: 4 },
        attributes: { id: "bold-toggle", className: "attr-class" },
      },
      "Bold",
    );
    assert.match(html, /title="Hint"/);
    assert.match(html, /data-track="bold"/);
    assert.match(html, /id="bold-toggle"/);
    assert.match(html, /attr-class/);
    assert.match(html, /extra-class/);
    assert.match(html, /margin-top:4px/);
  });
});

describe("Fab", () => {
  it("keeps the default icon-only look and accessible name", () => {
    const html = render(Fab, null);
    assert.match(html, /aria-label="Primary action"/);
    assert.match(html, /border-radius:62.4375rem/);
    assert.match(html, /min-width:3\.5rem/);
    assert.match(html, /<svg/);
  });

  it("honors label, children, icon, placement, variant and radius", () => {
    const extended = render(
      Fab,
      { label: h("em", null, "Create"), placement: "bottom-right", offset: 16, radius: 12 },
      null,
    );
    assert.match(extended, /is-extended/);
    assert.match(extended, /<em>Create<\/em>/);
    assert.match(extended, /position:fixed/);
    assert.match(extended, /bottom:1rem/);
    assert.match(extended, /right:1rem/);
    assert.match(extended, /border-radius:0.75rem/);

    const hiddenIcon = render(Fab, { icon: null, extended: false }, "Create");
    assert.match(hiddenIcon, /aria-label="Create"/);
    assert.doesNotMatch(hiddenIcon, /<svg/);
    assert.doesNotMatch(hiddenIcon, />Create</);

    const gradient = render(
      Fab,
      { variant: "gradient", gradientFrom: "#111111", gradientTo: "#222222", size: "sm" },
      null,
    );
    assert.match(gradient, /background:linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(gradient, /min-width:2\.5rem/);
  });
});

describe("ButtonGroup", () => {
  const items = [
    { label: "Day", value: "day" },
    { label: "Week", value: "week" },
  ];

  it("keeps the legacy item rendering and selected styling", () => {
    const html = render(ButtonGroup, {
      items,
      value: "week",
      color: "#111111",
      background: "#222222",
    });
    assert.match(html, /role="group"/);
    assert.match(html, /aria-pressed="false" data-value="day"/);
    assert.match(html, /aria-pressed="true" data-value="week"/);
    assert.match(html, /is-selected/);
    assert.match(html, /background:#222222/);
  });

  it("honors orientation, attached, variant, size and radius", () => {
    const html = render(ButtonGroup, {
      items,
      orientation: "vertical",
      attached: false,
      variant: "outline",
      size: "sm",
      radius: 9,
    });
    assert.match(html, /flex-col/);
    assert.match(html, /gap-\[0\.5rem\]/);
    assert.match(html, /aria-orientation="vertical"/);
    assert.match(html, /data-variant="outline"/);
    assert.match(html, /min-h-\[2rem\]/);
    assert.match(html, /border-radius:0.5625rem/);
  });

  it("honors per-item and selected customization, icon and attributes", () => {
    const html = render(ButtonGroup, {
      value: "b",
      color: "#555555",
      background: "#666666",
      items: [
        { label: "A", value: "a", color: "#111111", icon: h("span", null, "I") },
        {
          label: 0,
          value: "b",
          color: "#222222",
          selectedColor: "#333333",
          selectedBackground: "#444444",
          className: "item-class",
          attributes: { "data-track": "b-item" },
        },
      ],
    });
    assert.match(html, /color:#111111/);
    assert.match(html, /color:#333333/);
    assert.match(html, /background:#444444/);
    assert.doesNotMatch(html, /color:#222222/);
    assert.match(html, />I</);
    assert.match(html, />0</);
    assert.match(html, /item-class/);
    assert.match(html, /data-track="b-item"/);
  });

  it("styles the container in children mode and forwards attributes", () => {
    const html = render(
      ButtonGroup,
      {
        color: "#111111",
        background: "#222222",
        radius: 6,
        className: "group-class",
        attributes: { id: "actions", "aria-label": "Actions" },
      },
      h("button", { type: "button" }, "One"),
    );
    assert.match(html, /id="actions"/);
    assert.match(html, /aria-label="Actions"/);
    assert.match(html, /group-class/);
    assert.match(html, /background:#222222/);
    assert.match(html, /border-radius:0.375rem/);
    assert.match(html, />One</);
  });
});

describe("SplitButton", () => {
  const options = [
    { label: "Save draft", value: "draft" },
    { label: "Save copy", value: "copy", disabled: true },
  ];

  it("keeps the default joined look with a closed menu", () => {
    const html = render(SplitButton, { label: "Save", options });
    assert.match(html, /stackdiorama-split-button__main/);
    assert.match(html, />Save</);
    assert.match(html, /aria-label="More options"/);
    assert.match(html, /aria-haspopup="menu"/);
    assert.match(html, /aria-expanded="false"/);
    assert.doesNotMatch(html, /role="menu"/);
  });

  it("honors per-segment, menu and per-option customization", () => {
    const html = render(SplitButton, {
      label: "Save",
      options: [
        {
          label: "Draft",
          value: "draft",
          color: "#111111",
          background: "#222222",
          radius: 4,
          icon: h("span", null, "D"),
          attributes: { "data-track": "draft" },
        },
      ],
      defaultOpen: true,
      align: "end",
      mainBackground: "#333333",
      toggleBackground: "#444444",
      mainRadius: 3,
      toggleRadius: 5,
      menuBackground: "#555555",
      menuRadius: 8,
      mainClassName: "main-class",
      toggleClassName: "toggle-class",
      menuClassName: "menu-class",
    });
    assert.match(html, /background:#333333/);
    assert.match(html, /background:#444444/);
    assert.match(html, /border-top-left-radius:0.1875rem/);
    assert.match(html, /border-top-right-radius:0.3125rem/);
    assert.match(html, /background:#555555/);
    assert.match(html, /border-radius:0.5rem/);
    assert.match(html, /main-class/);
    assert.match(html, /toggle-class/);
    assert.match(html, /menu-class/);
    assert.match(html, /right-0/);
    assert.match(html, /role="menuitem"/);
    assert.match(html, /color:#111111/);
    assert.match(html, /background:#222222/);
    assert.match(html, /data-track="draft"/);
  });

  it("honors vertical orientation, variant, size, icon and children", () => {
    const html = render(
      SplitButton,
      {
        options,
        orientation: "vertical",
        variant: "outline",
        size: "lg",
        icon: h("span", null, "S"),
        toggleIcon: null,
      },
      0,
    );
    assert.match(html, /flex-col/);
    assert.match(html, /data-orientation="vertical"/);
    assert.match(html, /data-variant="outline"/);
    assert.match(html, /min-h-\[3rem\]/);
    assert.match(html, />S</);
    assert.match(html, />0</);
    assert.doesNotMatch(html, /<svg/);
  });
});

describe("ButtonGroup file events", () => {
  const source = readFileSync(
    new URL("../src/ButtonGroup.tsx", import.meta.url),
    "utf8",
  );

  it("fires every ToggleButton and Fab callback", () => {
    assert.match(source, /onPressedChange\?\.\(next\);/);
    assert.match(source, /onChange\?\.\(next, event\);/);
    assert.match(source, /onToggle\?\.\(next, event\);/);
    assert.match(source, /attributes\?\.onClick\?\.\(event\);/);
  });

  it("fires every ButtonGroup and item callback", () => {
    assert.match(source, /onValueChange\?\.\(itemValue\);/);
    assert.match(source, /item\.onSelect\?\.\(itemValue, item, index, event\);/);
    assert.match(source, /item\.onChange\?\.\(itemValue, item, index, event\);/);
    assert.match(source, /item\.onToggle\?\.\(itemValue, item, index, event\);/);
    assert.match(source, /onSelect\?\.\(itemValue, item, index, event\);/);
    assert.match(source, /onChange\?\.\(itemValue, item, index, event\);/);
    assert.match(source, /onToggle\?\.\(itemValue, item, index, event\);/);
  });

  it("fires every SplitButton and option callback", () => {
    assert.match(source, /option\.onSelect\?\.\(option, index, event\);/);
    assert.match(source, /option\.onChange\?\.\(option, index, event\);/);
    assert.match(source, /onSelect\?\.\(option, index, event\);/);
    assert.match(source, /onChange\?\.\(option, index, event\);/);
    assert.match(source, /onOpenChange\?\.\(next\);/);
    assert.match(source, /onToggle\?\.\(next\);/);
    assert.match(source, /mainAttributes\?\.onClick\?\.\(event\);/);
    assert.match(source, /toggleAttributes\?\.onClick\?\.\(event\);/);
  });
});
