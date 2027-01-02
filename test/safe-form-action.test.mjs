import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Button } from "../dist/Button.js";
import { ButtonGroup, Fab, SplitButton, ToggleButton } from "../dist/ButtonGroup.js";
import { Chip } from "../dist/Chip.js";
import { IconButton } from "../dist/IconButton.js";
import { IconTile } from "../dist/IconTile.js";
import { Input } from "../dist/Input.js";
import { safeFormAction } from "../dist/safeHref.js";

const blocked = [
  "javascript:alert(1)",
  " JaVaScRiPt:alert(1)",
  "java\tscript:alert(1)",
  "vbscript:msgbox(1)",
  "data:text/html,<script>alert(1)</script>",
  " DATA:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==",
];

const safe = [
  "https://example.com/submit",
  "http://example.com/submit",
  "/relative/submit",
  "relative/submit",
];

function renders(formAction) {
  return [
    renderToStaticMarkup(React.createElement(Button, { type: "submit", formAction }, "Go")),
    renderToStaticMarkup(React.createElement(Chip, { type: "submit", formAction, label: "Chip" })),
    renderToStaticMarkup(React.createElement(IconButton, { type: "submit", formAction, label: "Icon" })),
    renderToStaticMarkup(React.createElement(IconButton, {
      type: "submit",
      label: "Icon",
      attributes: { formAction },
    })),
    renderToStaticMarkup(React.createElement(IconTile, { type: "submit", formAction, label: "Tile" })),
    renderToStaticMarkup(React.createElement(Input, { type: "submit", formAction, value: "Send" })),
    renderToStaticMarkup(React.createElement(ToggleButton, { type: "submit", formAction }, "Toggle")),
    renderToStaticMarkup(React.createElement(Fab, { type: "submit", attributes: { formAction } }, "+")),
    renderToStaticMarkup(React.createElement(ButtonGroup, {
      items: [{ label: "Item", attributes: { type: "submit", formAction } }],
    })),
    renderToStaticMarkup(React.createElement(SplitButton, {
      type: "submit",
      formAction,
      label: "Main",
      toggleAttributes: { formAction },
      options: [{ label: "Option", value: "option", attributes: { type: "submit", formAction } }],
    })),
  ];
}

describe("safe formAction across submit controls", () => {
  it("blocks script-bearing schemes everywhere a consumer formAction lands", () => {
    for (const formAction of blocked) {
      for (const html of renders(formAction)) {
        assert.doesNotMatch(html, /formAction="[^"]*(javascript|vbscript|data):/i);
        assert.doesNotMatch(html, /React has blocked/);
      }
    }
  });

  it("keeps safe string actions unchanged", () => {
    for (const formAction of safe) {
      for (const html of renders(formAction)) {
        assert.ok(html.includes(`formAction="${formAction}"`), html);
      }
    }
  });

  it("passes function form actions through untouched", () => {
    const action = () => {};
    assert.equal(safeFormAction(action), action);
    assert.equal(safeFormAction(undefined), undefined);
  });

  it("does not fall back to a safe attributes value when props are blocked", () => {
    const html = renderToStaticMarkup(React.createElement(ToggleButton, {
      type: "submit",
      formAction: "data:text/html,<script>alert(1)</script>",
      attributes: { formAction: "https://example.com/submit" },
    }, "Toggle"));
    assert.doesNotMatch(html, /formAction=/i);
  });
});
