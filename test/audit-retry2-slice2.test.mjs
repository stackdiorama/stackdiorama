import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AvatarGroup } from "../dist/AvatarGroup.js";
import { BottomNav } from "../dist/BottomNav.js";
import { Breadcrumb } from "../dist/Breadcrumb.js";
import { initialsFromName } from "../dist/Avatar.js";

const render = (type, props, children) =>
  renderToStaticMarkup(React.createElement(type, props, children));

describe("retry2 slice2 Avatar..BrowserFrame", () => {
  it("explicit current breadcrumb suppresses the last-item default", () => {
    const html = render(Breadcrumb, {
      items: [
        { label: "Home", href: "/", current: true },
        { label: "Here", href: "/here" },
      ],
    });
    assert.equal((html.match(/aria-current="page"/g) || []).length, 1);
    assert.match(html, /href="\/here"/);
  });

  it("overflow tile drops a gradient background when gradient is off", () => {
    const html = render(AvatarGroup, {
      people: [{ name: "A B" }, { name: "C D" }, { name: "E F" }],
      max: 2,
      gradient: false,
      background: "linear-gradient(90deg, red, blue)",
    });
    assert.doesNotMatch(html, /linear-gradient/);
  });

  it("initials keep whole graphemes", () => {
    assert.equal(initialsFromName("E\u0301mile Zola"), "E\u0301Z");
    assert.equal(initialsFromName("\u{1F600} Smith"), "\u{1F600}S");
  });

  it("disabled bottom-nav item renders no href", () => {
    const html = render(BottomNav, {
      nav: [{ label: "Home", href: "/", disabled: true }],
    });
    assert.doesNotMatch(html, /href=/);
    assert.match(html, /aria-disabled="true"/);
  });
});
