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

const src = (name) =>
  readFileSync(new URL(`../src/${name}.tsx`, import.meta.url), "utf8");
const render = (type, props, children) =>
  renderToStaticMarkup(React.createElement(type, props, children));

describe("slice2 Avatar..BrowserFrame audit", () => {
  it("Badge and Banner tones follow color-scheme, not dark: variant only", () => {
    for (const name of ["Badge", "Banner"]) {
      assert.match(src(name), /light-dark\(/, name);
      assert.doesNotMatch(src(name), / dark:\[/, name);
    }
    assert.match(render(Badge, { tone: "teal" }, "Live"), /light-dark\(#dff3ef,#17332e\)/);
    assert.match(
      render(Banner, { tone: "info", title: "Hi" }),
      /light-dark\(#EFF6FF,#16283A\)/,
    );
  });

  it("internal spacing defaults are rem, user numeric props stay px", () => {
    assert.match(render(Badge, null, "New"), /padding:0\.1875rem_0\.5625rem/);
    assert.match(render(Banner, { title: "Hi" }), /padding:0\.875rem 1rem/);
    assert.match(
      render(Breadcrumb, { items: [{ label: "Home", href: "/" }, { label: "Here" }] }),
      /gap:0\.4375rem/,
    );
    assert.match(
      render(BottomNav, { size: "md", nav: [{ label: "Home", href: "/" }] }),
      /padding:0\.5rem/,
    );
    assert.match(
      render(AvatarGroup, { people: [{ name: "A B" }, { name: "C D" }] }),
      /margin-left:-0\.625rem/,
    );
    assert.match(render(BrowserFrame, null, "Body"), /padding:0\.5625rem 0\.625rem/);
    // Explicit numeric customization is unchanged (React px).
    assert.match(
      render(BottomNav, { padding: 10, nav: [{ label: "Home", href: "/" }] }),
      /padding:10px/,
    );
  });

  it("clickable Avatar, AvatarGroup children and Badge are keyboard reachable", () => {
    const avatar = render(Avatar, { alt: "Ada Lovelace", onClick: () => {} });
    assert.match(avatar, /role="button"/);
    assert.match(avatar, /tabindex="0"/);
    const group = render(
      AvatarGroup,
      { onAvatarClick: () => {} },
      React.createElement(Avatar, { alt: "Ada Lovelace" }),
    );
    assert.match(group, /role="button"/);
    const badge = render(Badge, { onClick: () => {} }, "New");
    assert.match(badge, /role="button"/);
    assert.match(badge, /tabindex="0"/);
    // Non-clickable avatar keeps its image semantics.
    assert.match(render(Avatar, { alt: "Ada Lovelace" }), /role="img"/);
  });

  it("Avatar children win over fallback and loading is customizable", () => {
    assert.match(
      render(Avatar, { alt: "Ada Lovelace", fallback: "FB" }, "Kid"),
      />Kid</,
    );
    assert.match(
      render(Avatar, { alt: "Ada", src: "/a.png", loading: "eager" }),
      /loading="eager"/,
    );
    assert.match(render(Avatar, { alt: "Ada", src: "/a.png" }), /loading="lazy"/);
  });

  it("Banner action style overrides built-in resets", () => {
    const html = render(Banner, {
      title: "Hi",
      action: { label: "Go", href: "/go", style: { textDecoration: "underline" } },
    });
    assert.match(html, /text-decoration:underline/);
  });
});
