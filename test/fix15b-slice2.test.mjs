import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Avatar } from "../dist/Avatar.js";
import { AvatarGroup } from "../dist/AvatarGroup.js";
import { Badge } from "../dist/Badge.js";
import { Banner } from "../dist/Banner.js";
import { BottomNav } from "../dist/BottomNav.js";
import { Breadcrumb } from "../dist/Breadcrumb.js";
import { BrowserFrame } from "../dist/BrowserFrame.js";

const render = (type, props, children) =>
  renderToStaticMarkup(React.createElement(type, props, children));
const src = (name) =>
  readFileSync(new URL(`../src/${name}.tsx`, import.meta.url), "utf8");

describe("fix15b slice2 Avatar..BrowserFrame", () => {
  it("internal defaults are rem, explicit numeric props stay px", () => {
    assert.match(render(Avatar, { alt: "Ada Lovelace" }), /width:2\.625rem/);
    assert.match(render(Avatar, { alt: "Ada Lovelace", size: 42 }), /width:42px/);
    assert.match(
      render(AvatarGroup, { people: [{ name: "A B" }, { name: "C D" }], max: 1 }),
      /width:2\.625rem/,
    );
    assert.match(render(Badge, null, "New"), /rounded-\[0\.375rem\]/);
    assert.match(render(Badge, null, "New"), /text-\[0\.6875rem\]/);
    assert.match(render(Banner, { title: "Hi" }), /border-radius:0\.625rem/);
    assert.match(render(Banner, { title: "Hi" }), /font-size:0\.84375rem/);
    assert.match(
      render(BottomNav, { nav: [{ label: "Home", href: "/" }] }),
      /border-radius:1\.125rem/,
    );
    assert.match(
      render(BottomNav, { size: "md", nav: [{ label: "Home", href: "/" }] }),
      /min-height:3\.375rem/,
    );
    assert.match(
      render(Breadcrumb, { items: [{ label: "Home", href: "/" }, { label: "Here" }] }),
      /font-size:0\.84375rem/,
    );
    const frame = render(BrowserFrame, null, "Body");
    assert.match(frame, /max-width:61\.25rem/);
    assert.match(frame, /border-radius:0\.875rem/);
    assert.match(frame, /min-height:20rem/);
    assert.match(frame, /height:0\.1875rem/);
  });

  it("dark tones stay readable via light-dark text and borders", () => {
    assert.match(render(Badge, { tone: "danger" }, "Bad"), /light-dark\(#8c1d13,#f5a9a1\)/);
    assert.match(render(Badge, { tone: "orange" }, "Warn"), /light-dark\(#9a4a12,#f2b183\)/);
    assert.match(render(Badge, { tone: "teal" }, "Live"), /#8fd8c8/);
    assert.match(
      render(Banner, { tone: "info", title: "Hi" }),
      /border:1px solid light-dark\(#BFD9F5,#2A4A66\)/,
    );
  });

  it("gradient={false} drops a gradient background, style longhand wins", () => {
    const avatar = render(Avatar, {
      alt: "Ada",
      gradient: false,
      background: "linear-gradient(90deg, red, blue)",
    });
    assert.doesNotMatch(avatar, /linear-gradient/);
    const badge = render(
      Badge,
      { gradient: true, style: { backgroundColor: "#123456" } },
      "New",
    );
    assert.doesNotMatch(badge, /linear-gradient/);
    assert.match(badge, /background-color:#123456/);
  });

  it("clickable Avatar image and Banner are keyboard reachable", () => {
    const img = render(Avatar, {
      alt: "Ada",
      src: "/a.png",
      onClick: () => {},
    });
    assert.match(img, /role="button"/);
    assert.match(img, /tabindex="0"/);
    const banner = render(Banner, { title: "Hi", onClick: () => {} });
    assert.match(banner, /tabindex="0"/);
    // Nested remove-button keys do not activate a clickable Badge.
    assert.match(src("Badge"), /event\.target !== event\.currentTarget/);
  });

  it("Breadcrumb and BottomNav chain attribute handlers, keep modified clicks native", () => {
    assert.match(src("Breadcrumb"), /attributesOnClick\?\.\(event\)/);
    assert.match(src("Breadcrumb"), /item\.attributes as/);
    assert.match(src("BottomNav"), /event\.metaKey \|\| event\.ctrlKey/);
    assert.match(src("BottomNav"), /target === undefined \|\| target === "_self"/);
  });

  it("BrowserFrame loading bar is announced only while loading", () => {
    const loading = render(BrowserFrame, { loading: true }, "Body");
    assert.match(loading, /role="progressbar" aria-label="Loading page"/);
    const idle = render(BrowserFrame, { loading: false }, "Body");
    assert.doesNotMatch(idle, /role="progressbar"/);
    assert.match(src("BrowserFrame"), /cancelAnimationFrame\(loadingFrame\.current\)/);
  });
});
