import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DashboardShell } from "../dist/DashboardShell.js";
import { Sidebar } from "../dist/Sidebar.js";

const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
const shellSource = readFileSync(
  new URL("../src/DashboardShell.tsx", import.meta.url),
  "utf8",
);

describe("DashboardShell and Sidebar match Space", () => {
  it("renders floating shell, subtitle, backdrop, footer, secondary", () => {
    const html = renderToStaticMarkup(React.createElement(DashboardShell, {
      brand: "Stackdio", title: "Dashboard", subtitle: "At a glance",
      sidebarColorScheme: "custom", sidebarCustomColor: "#147a6b",
      sidebarFooter: React.createElement("span", null, "Sign out"),
      nav: [
        { label: "Dashboard", href: "#d", active: true, group: "Main menu" },
        { label: "Analytics", href: "#a", badge: "12", group: "Business", secondary: true },
      ],
    }, "Content"));
    assert.match(html, /stackdiorama-shell--floating/);
    assert.match(html, /data-color-scheme="custom"/);
    assert.match(html, /--stackdiorama-sb-custom:#147a6b/);
    assert.match(html, /At a glance/);
    assert.match(html, /stackdiorama-shell__backdrop/);
    assert.match(html, /is-secondary/);
    assert.match(html, /Sign out/);
  });
  it("merges attributes, customization, labels and disabled nav items", () => {
    const html = renderToStaticMarkup(React.createElement(DashboardShell, {
      nav: [
        { label: "Home", href: "#home", active: true, badge: "3" },
        { label: "Locked", href: "#locked", disabled: true },
      ],
      expanded: false,
      gradient: true, gradientFrom: "#111111", gradientTo: "#222222",
      color: "#333333", radius: "18px",
      className: "custom-shell",
      attributes: { className: "attr-shell", "data-testid": "shell", style: { marginTop: 4 } },
      style: { color: "#444444" },
      navLabel: "Primary", closeLabel: "Hide menu",
      toggleLabel: (expanded) => (expanded ? "Hide" : "Show"),
      sidebarClassName: "custom-sidebar", topClassName: "custom-top",
      contentClassName: "custom-content", contentColor: "#555555",
      activeColor: "#ffffff", activeBackground: "#000000",
      onSidebarToggle: () => {}, onNavigate: () => {}, onItemClick: () => {},
    }, "Body"));
    // Prefix classes survive attributes.className instead of being replaced.
    assert.match(html, /stackdiorama-shell stackdiorama-shell--floating stackdiorama-shell--size-md is-collapsed attr-shell custom-shell/);
    assert.match(html, /data-testid="shell"/);
    assert.match(html, /data-mode="floating"/);
    assert.match(html, /data-expanded="false"/);
    assert.match(html, /background:linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(html, /border-radius:18px/);
    assert.match(html, /margin-top:4px/);
    // Explicit style wins over the color prop, per customize.ts.
    assert.match(html, /color:#444444/);
    assert.match(html, /aria-label="Primary"/);
    assert.match(html, /aria-label="Show"/);
    assert.match(html, /custom-sidebar/);
    assert.match(html, /custom-top/);
    assert.match(html, /custom-content/);
    assert.match(html, /stackdiorama-shell__link is-active/);
    assert.match(html, /stackdiorama-shell__badge/);
    assert.match(html, /aria-disabled="true"/);
    assert.match(html, /is-disabled/);
  });
  it("renders app sidebar mini rail and docs sidebar distinctly", () => {
    const app = renderToStaticMarkup(React.createElement(Sidebar, {
      brand: "Stackdio", collapsed: true, colorScheme: "dark",
      nav: [{ label: "Dashboard", href: "#d", active: true, group: "Main menu", badge: "12" }],
    }));
    assert.match(app, /is-app is-collapsed/);
    assert.match(app, /data-color-scheme="dark"/);
    assert.match(app, /stackdiorama-sidebar__label/);
    const docs = renderToStaticMarkup(React.createElement(Sidebar, {
      title: "Stackdiorama",
      categories: [{ label: "Layout", icon: "grid", items: [{ label: "DashboardShell", href: "#shell" }] }],
    }));
    assert.match(docs, /is-docs/);
  });
  it("starts closed on mobile and only opens from the toggle button", () => {
    // Initial state follows the mobile width, the mount pass closes a
    // server-rendered shell hydrated on a phone, and crossing into the
    // mobile width closes an open drawer. Nothing auto-opens.
    assert.match(shellSource, /defaultExpanded \?\? !isMobileWidth\(\)/);
    assert.match(shellSource, /window\.matchMedia\("\(max-width: 45rem\)"\)\.matches/);
    assert.match(shellSource, /query\.addEventListener\("change", onWidthChange\)/);
    assert.match(shellSource, /if \(event\.matches && !controlledRef\.current\)/);
    assert.doesNotMatch(shellSource, /setExpandedRef\.current\(true\)/);
    assert.match(shellSource, /onToggleClick\?\.\(!isExpanded, event\)/);
    assert.match(shellSource, /aria-controls=\{sidebarId\}/);
  });
  it("uses rem sizes, follows the device theme, and exposes variant, size, icon", () => {
    assert.doesNotMatch(shellSource, /\[[^\]]*\dpx\]/);
    assert.doesNotMatch(shellSource, /cookie|localStorage|data-theme/);
    const html = renderToStaticMarkup(React.createElement(DashboardShell, {
      nav: [{ label: "Home", href: "#home", attributes: { "data-testid": "home-link" } }],
      variant: "docked", size: "lg",
      icon: React.createElement("span", null, "Menu"),
      radius: 16, topRadius: 8, sidebarRadius: 12, contentRadius: 4,
      onOpen: () => {}, onClose: () => {}, onOpenChange: () => {},
      onClick: () => {}, onToggleClick: () => {},
      attributes: { onClick: () => {} },
    }, "Body"));
    assert.match(html, /stackdiorama-shell--docked stackdiorama-shell--size-lg/);
    assert.match(html, /data-variant="docked"/);
    assert.match(html, /data-size="lg"/);
    // Unset theme stays auto so prefers-color-scheme decides.
    assert.match(html, /data-color-scheme="auto"/);
    assert.doesNotMatch(html, /data-theme/);
    assert.match(html, /border-radius:1rem/);
    assert.match(html, /width:2\.75rem/);
    assert.match(html, />Menu</);
    assert.match(html, /data-testid="home-link"/);
  });
  it("keeps Space dimensions in CSS", () => {
    for (const needle of ["width: 14.5rem", "width: 4.5rem", "height: 4rem", "height: 3.5rem",
      "margin: 0.75rem 0 0.75rem 0.75rem", "min(14.5rem, calc(100% - 8.8125rem))", "--stackdiorama-sb-bg: var(--stackdiorama-slate)"]) {
      assert.ok(css.includes(needle), needle);
    }
  });
});
