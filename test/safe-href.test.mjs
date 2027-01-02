import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Banner } from "../dist/Banner.js";
import { BottomNav } from "../dist/BottomNav.js";
import { Breadcrumb } from "../dist/Breadcrumb.js";
import { EmptyState } from "../dist/EmptyState.js";
import { FullCard } from "../dist/FullCard.js";
import { Hero } from "../dist/Hero.js";
import { HeroCanvasLogo } from "../dist/HeroCanvasLogo.js";
import { List } from "../dist/List.js";
import { NotificationBell } from "../dist/Notifications.js";
import { DashboardShell } from "../dist/DashboardShell.js";
import { MusicCard } from "../dist/MusicCard.js";
import { Sidebar } from "../dist/Sidebar.js";

const blocked = [
  "javascript:alert(1)",
  " JaVaScRiPt:alert(1)",
  "\u0001javascript:alert(1)",
  "java\tscript:alert(1)",
  "java\nscript:alert(1)",
  "vbscript:msgbox(1)",
  "data:text/html,<script>alert(1)</script>",
  " DATA:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==",
];

const safe = [
  "https://example.com/docs",
  "http://example.com/docs",
  "mailto:team@example.com",
  "tel:+62215550100",
  "/relative/path",
  "relative/path",
  "#anchor",
  "//example.com/protocol-relative",
];

function assertNoBlockedHref(html) {
  assert.doesNotMatch(html, /href="[^"]*(javascript|vbscript|data):/i);
  assert.doesNotMatch(html, /React has blocked/);
}

describe("safe href across components", () => {
  it("blocks script-bearing schemes in Banner, BottomNav and Breadcrumb", () => {
    for (const href of blocked) {
      assertNoBlockedHref(renderToStaticMarkup(
        React.createElement(Banner, { title: "Note", action: { label: "Open", href } }),
      ));
      assertNoBlockedHref(renderToStaticMarkup(
        React.createElement(BottomNav, { nav: [{ label: "Item", href }] }),
      ));
      assertNoBlockedHref(renderToStaticMarkup(
        React.createElement(Breadcrumb, { items: [{ label: "Item", href }] }),
      ));
    }
  });

  it("blocks script-bearing schemes in action and row components", () => {
    for (const href of blocked) {
      assertNoBlockedHref(renderToStaticMarkup(
        React.createElement(EmptyState, { title: "Empty", actionLabel: "Go", actionHref: href }),
      ));
      assertNoBlockedHref(renderToStaticMarkup(
        React.createElement(Hero, { title: "Hero", primaryAction: { label: "Go", href } }),
      ));
      assertNoBlockedHref(renderToStaticMarkup(
        React.createElement(HeroCanvasLogo, { title: "Hero", primaryAction: { label: "Go", href } }),
      ));
      assertNoBlockedHref(renderToStaticMarkup(
        React.createElement(List, { items: [{ id: "row", title: "Row", href }] }),
      ));
      assertNoBlockedHref(renderToStaticMarkup(
        React.createElement(NotificationBell, {
          open: true,
          notifications: [{ id: "note", title: "Note", href }],
        }),
      ));
      assertNoBlockedHref(renderToStaticMarkup(
        React.createElement(FullCard, {
          title: "Card",
          titleHref: href,
          primaryAction: { label: "Go", href },
        }),
      ));
    }
  });

  it("keeps safe schemes, relative paths and anchors unchanged", () => {
    for (const href of safe) {
      const html = renderToStaticMarkup(
        React.createElement(Banner, { title: "Note", action: { label: "Open", href } }),
      );
      assert.ok(html.includes(`href="${href}"`), href);
      const nav = renderToStaticMarkup(
        React.createElement(BottomNav, { nav: [{ label: "Item", href }] }),
      );
      assert.ok(nav.includes(`href="${href}"`), href);
    }
  });

  it("does not let BottomNav attributes replace the item href", () => {
    const html = renderToStaticMarkup(
      React.createElement(BottomNav, {
        nav: [{ label: "Item", attributes: { href: blocked[0] } }],
      }),
    );
    assertNoBlockedHref(html);
    assert.match(html, /role="button"/);
  });

  it("still renders the label when a link is blocked", () => {
    const html = renderToStaticMarkup(
      React.createElement(Hero, {
        title: "Hero",
        primaryAction: { label: "Go", href: blocked[0] },
      }),
    );
    assert.match(html, /<button[^>]*>.*Go.*<\/button>/);
  });
});

describe("safe rel on _blank links", () => {
  const ext = { href: "https://example.com/x", target: "_blank", rel: "opener sponsored" };

  function assertSafeRel(html) {
    assert.doesNotMatch(html, /rel="[^"]*\bopener\b(?!")/);
    assert.match(html, /rel="[^"]*noopener[^"]*noreferrer[^"]*"/);
  }

  it("cannot be overridden by a caller rel in action components", () => {
    assertSafeRel(renderToStaticMarkup(React.createElement(Banner, { title: "N", action: { label: "Go", ...ext } })));
    assertSafeRel(renderToStaticMarkup(React.createElement(HeroCanvasLogo, { title: "H", primaryAction: { label: "Go", ...ext } })));
    assertSafeRel(renderToStaticMarkup(React.createElement(FullCard, {
      title: "Card", titleHref: ext.href, titleTarget: "_blank", titleRel: "opener",
      primaryAction: { label: "Go", ...ext },
    })));
    assertSafeRel(renderToStaticMarkup(React.createElement(MusicCard, {
      title: "Song", titleHref: ext.href, titleTarget: "_blank", titleRel: "opener",
    })));
  });

  it("cannot be overridden in nav components or their attributes", () => {
    assertSafeRel(renderToStaticMarkup(React.createElement(BottomNav, { nav: [{ label: "Item", ...ext }] })));
    assertSafeRel(renderToStaticMarkup(React.createElement(Breadcrumb, {
      items: [{ label: "Ext", ...ext }, { label: "Now", href: "/now" }],
    })));
    assertSafeRel(renderToStaticMarkup(React.createElement(DashboardShell, {
      nav: [{ label: "Ext", href: ext.href, attributes: { target: "_blank", rel: "opener" } }],
    }, "body")));
    assertSafeRel(renderToStaticMarkup(React.createElement(Sidebar, {
      nav: [{ label: "Ext", href: ext.href, attributes: { target: "_blank", rel: "opener" } }],
    })));
  });

  it("keeps caller tokens, adds noopener to noreferrer-only spots, leaves _self rel alone", () => {
    const banner = renderToStaticMarkup(React.createElement(Banner, { title: "N", action: { label: "Go", ...ext } }));
    assert.match(banner, /rel="sponsored noopener noreferrer"/);
    assertSafeRel(renderToStaticMarkup(React.createElement(Hero, { title: "H", primaryAction: { label: "Go", ...ext } })));
    assertSafeRel(renderToStaticMarkup(React.createElement(EmptyState, {
      title: "E", actionLabel: "Go", actionHref: ext.href, actionTarget: "_blank",
    })));
    const self = renderToStaticMarkup(React.createElement(Banner, {
      title: "N", action: { label: "Go", href: ext.href, target: "_self", rel: "author" },
    }));
    assert.match(self, /rel="author"/);
  });

  it("forces safe rel for case variants of the _blank keyword", () => {
    for (const target of ["_BLANK", "_Blank", "_bLaNk"]) {
      assertSafeRel(renderToStaticMarkup(React.createElement(Banner, {
        title: "N", action: { label: "Go", href: ext.href, target, rel: "opener sponsored" },
      })));
      assertSafeRel(renderToStaticMarkup(React.createElement(BottomNav, {
        nav: [{ label: "Item", href: ext.href, target, rel: "opener" }],
      })));
      assertSafeRel(renderToStaticMarkup(React.createElement(Sidebar, {
        nav: [{ label: "Ext", href: ext.href, attributes: { target, rel: "opener" } }],
      })));
    }
  });
});
