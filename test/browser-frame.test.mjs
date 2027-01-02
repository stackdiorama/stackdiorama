import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BrowserFrame } from "../dist/BrowserFrame.js";

const render = (props, children = "PAGE") =>
  renderToStaticMarkup(React.createElement(BrowserFrame, props, children));

describe("BrowserFrame", () => {
  it("matches the Space desktop browser chrome", () => {
    const html = render({
      url: "stackdio.id/oru",
      tabs: [{ title: "ORU - Stackdio", url: "stackdio.id/oru" }],
      viewport: "desktop",
      radius: 14,
    });
    assert.match(html, /data-viewport="desktop"/);
    assert.match(html, /max-width:61\.25rem/);
    assert.match(html, /border-radius:14px/);
    assert.match(html, /role="tablist"/);
    assert.match(html, /aria-selected="true"/);
    assert.match(html, /aria-label="New tab"/);
    assert.match(html, /aria-label="Back" disabled=""/);
    assert.match(html, /aria-label="Forward" disabled=""/);
    assert.match(html, /aria-label="Reload"/);
    assert.match(html, /value="stackdio\.id\/oru"/);
    assert.match(html, /aria-label="Bookmark this page" aria-pressed="false"/);
    assert.match(html, /aria-label="Browser menu"/);
    assert.match(html, /https:\/\/stackdio\.id\/oru/);
    assert.match(html, /viewport: desktop/);
    assert.match(html, /1 tab/);
    assert.match(html, /PAGE/);
  });

  it("supports tablet and mobile viewports, active tabs and bookmark state", () => {
    const tablet = render({
      viewport: "tablet",
      activeTab: 1,
      bookmarked: true,
      tabs: [
        { title: "Home", url: "stackdio.id" },
        { title: "ORU", url: "stackdio.id/oru" },
      ],
    });
    assert.match(tablet, /max-width:42\.5rem/);
    assert.match(tablet, /aria-pressed="true"/);
    assert.match(tablet, /2 tabs/);
    assert.match(render({ viewport: "mobile" }), /max-width:24\.375rem/);
  });

  it("can hide tabs and the status bar and customize the frame", () => {
    const html = render({
      showTabs: false,
      showStatusBar: false,
      gradient: true,
      gradientFrom: "#111111",
      gradientTo: "#222222",
      radius: 8,
      className: "custom-browser",
      attributes: { "data-testid": "browser" },
    });
    assert.doesNotMatch(html, /role="tablist"/);
    assert.doesNotMatch(html, /viewport: desktop/);
    assert.match(html, /linear-gradient\(120deg, #111111, #222222\)/);
    assert.match(html, /border-radius:8px/);
    assert.match(html, /custom-browser/);
    assert.match(html, /data-testid="browser"/);
  });

  it("merges attributes, derives insecure urls and shows custom colors", () => {
    const html = render({
      url: "http://example.com/page",
      color: "#123456",
      background: "#abcdef",
      radius: 6,
      className: "outer",
      attributes: {
        className: "from-attributes",
        "data-testid": "browser",
        style: { maxWidth: 500, borderRadius: 99 },
      },
    });
    assert.match(html, /http:\/\/example\.com\/page/);
    assert.doesNotMatch(html, /https:\/\/example\.com/);
    assert.match(html, /from-attributes outer/);
    assert.match(html, /max-width:500px/);
    assert.match(html, /border-radius:6px/);
    assert.match(html, /background:#abcdef/);
    assert.match(html, /background:transparent/);
    assert.match(html, /color:#123456/);
    assert.match(html, /aria-label="Close tab Stackdio" disabled=""/);
  });

  it("keeps specific section backgrounds over the frame gradient", () => {
    const html = render({
      gradient: true,
      gradientFrom: "#111111",
      gradientTo: "#222222",
      contentBackground: "#333333",
      tabs: [
        { title: "One", url: "one.example" },
        { title: "Two", url: "two.example" },
      ],
    });
    assert.match(html, /linear-gradient\(120deg, #111111, #222222\)/);
    assert.match(html, /background:#333333/);
    assert.match(html, /tabindex="-1"/);
    assert.doesNotMatch(html, /aria-label="Close tab One" disabled=""/);
  });

  it("differentiates chrome, safari, firefox, edge and minimal variants", () => {
    const chrome = render({ variant: "chrome" });
    assert.match(chrome, /data-variant="chrome"/);
    assert.match(chrome, /border-radius:0\.75rem/);
    assert.match(chrome, /border-radius:0\.625rem 0\.625rem 0 0/);
    // Glyph window controls sit right of the menu, minimize first.
    assert.ok(chrome.indexOf("Browser menu") < chrome.indexOf("Minimize window"));
    assert.ok(chrome.indexOf("Minimize window") < chrome.indexOf("Maximize window"));
    assert.ok(chrome.indexOf("Maximize window") < chrome.indexOf("Close window"));

    const safari = render({ variant: "safari" });
    // Traffic lights live in the tab bar, address is centered.
    assert.ok(
      safari.indexOf("stackdiorama-browser__dots") < safari.indexOf('role="tab"'),
    );
    assert.match(safari, /text-align:center/);
    assert.match(safari, /border-radius:0\.5rem;/);

    const firefox = render({ variant: "firefox" });
    assert.match(firefox, /border-radius:0\.625rem/);
    assert.ok(firefox.indexOf("Browser menu") < firefox.indexOf("Close window"));

    const edge = render({ variant: "edge" });
    assert.match(edge, /border-radius:0\.5rem/);
    assert.match(edge, /border-radius:0\.375rem/);

    const minimal = render({ variant: "minimal" });
    assert.doesNotMatch(minimal, /aria-label="Close window"/);
    assert.match(render({ variant: "minimal", showDots: true }), /Close window/);

    const fallback = render({});
    assert.ok(fallback.indexOf("Close window") < fallback.indexOf('aria-label="Back"'));
  });

  it("customizes window control and insecure icons", () => {
    const html = render({
      url: "http://example.com/page",
      closeIcon: React.createElement("span", { className: "custom-close" }, "X"),
      minimizeIcon: React.createElement("span", { className: "custom-min" }, "M"),
      maximizeIcon: React.createElement("span", { className: "custom-max" }, "F"),
      insecureIcon: React.createElement(
        "span",
        { className: "custom-insecure" },
        "OPEN",
      ),
    });
    assert.match(html, /custom-close/);
    assert.match(html, /custom-min/);
    assert.match(html, /custom-max/);
    assert.match(html, /custom-insecure/);
    assert.match(html, /http:\/\/example\.com\/page/);
  });

  it("lets an explicit width beat a size preset and maximizes full width", () => {
    const sized = render({ size: "sm" });
    assert.match(sized, /max-width:40rem/);
    const wide = render({ size: "sm", width: 900 });
    assert.match(wide, /width:900px/);
    assert.doesNotMatch(wide, /max-width:40rem/);
    const capped = render({ size: "sm", width: 900, maxWidth: 700 });
    assert.match(capped, /max-width:700px/);
    const maximized = render({ width: 500, defaultMaximized: true });
    assert.match(maximized, /width:100%/);
    assert.match(maximized, /max-width:none/);
    assert.match(maximized, /data-maximized="true"/);
  });

  it("keeps children mounted while minimized or closed", () => {
    const minimized = render({ defaultMinimized: true });
    assert.match(minimized, /data-minimized="true"/);
    assert.match(minimized, /aria-label="Restore window"/);
    assert.match(minimized, /display:none/);
    assert.match(minimized, /PAGE/);

    // No window controls visible: a restore bar prevents stranding.
    const stranded = render({ defaultMinimized: true, showDots: false });
    assert.match(stranded, /stackdiorama-browser__minimized/);
    assert.match(stranded, /Restore window/);
    assert.match(stranded, /PAGE/);
    const noChrome = render({
      defaultMinimized: true,
      showTabs: false,
      showAddressBar: false,
    });
    assert.match(noChrome, /Restore window/);

    const closed = render({ defaultClosed: true });
    assert.match(closed, /data-closed="true"/);
    assert.match(closed, /Reopen window/);
    assert.match(closed, /display:none/);
    assert.match(closed, /PAGE/);

    // Controlled close renders nothing; the parent owns reopening.
    assert.equal(render({ closed: true }), "");
  });

  it("falls back to a non-empty tab label", () => {
    const html = render({ tabs: [{ title: "  ", label: "", url: "" }] });
    assert.match(html, /aria-label="Close tab New tab"/);
    assert.match(html, />New tab</);
    const fromUrl = render({ tabs: [{ title: "", url: "example.com" }] });
    assert.match(fromUrl, /aria-label="Close tab example\.com"/);
  });
});
