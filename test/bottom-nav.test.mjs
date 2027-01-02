import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as main from "../dist/index.js";
import { MobileBottomNav } from "../dist/MobileBottomNav.js";

const nav = [
  { label: "Home", href: "/", icon: React.createElement("svg") },
  { label: "Search", href: "/search", badge: "New" },
  { label: "Profile", href: "/profile" },
];
const render = (props) =>
  renderToStaticMarkup(React.createElement(main.BottomNav, { nav, ...props }));

describe("BottomNav variants", () => {
  it("renders the static Space bar by default", () => {
    const html = render({ active: "/" });
    assert.match(html, /stackdiorama-bottom-nav--static/);
    assert.match(html, /data-variant="static"/);
    assert.match(html, /border-radius:1\.125rem/);
    assert.match(html, /aria-current="page"/);
    assert.match(html, />Home</);
  });

  it("renders floating, sticky and stacked placements", () => {
    const floating = render({ variant: "floating" });
    assert.match(floating, /stackdiorama-bottom-nav--floating/);
    assert.match(floating, /is-safe-area/);
    assert.match(floating, /is-blur/);
    assert.match(floating, /border-radius:0\.875rem/);

    const sticky = render({ variant: "sticky", offset: 12 });
    assert.match(sticky, /stackdiorama-bottom-nav--sticky/);
    assert.match(sticky, /bottom:12px/);
    assert.doesNotMatch(sticky, /is-safe-area/);

    const stacked = render({ variant: "stacked" });
    assert.match(stacked, /stackdiorama-bottom-nav--stacked/);
    assert.match(stacked, /is-safe-area/);
    assert.match(stacked, /border-radius:0/);
  });

  it("honors offset, inset, blur, safeArea and icon-only customization", () => {
    const html = render({
      variant: "floating", offset: 16, inset: 20, blur: false,
      showLabels: false, radius: 18, background: "#111111", color: "#eeeeee",
    });
    assert.match(html, /left:1.25rem/);
    assert.match(html, /right:1.25rem/);
    assert.match(html, /safe-area-inset-bottom/);
    assert.match(html, /\+ 1rem/);
    assert.doesNotMatch(html, /is-blur/);
    assert.match(html, /is-icon-only/);
    assert.match(html, /aria-label="Home"/);
    assert.doesNotMatch(html, />Home</);
    assert.match(html, /border-radius:18px/);
    assert.match(html, /background:#111111/);
  });

  it("ships the variant geometry in the stylesheet", () => {
    const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
    assert.match(css, /\.stackdiorama-bottom-nav--floating \{[^}]*position: fixed;[^}]*left: 0.625rem;[^}]*right: 0.625rem;/s);
    assert.match(css, /\.stackdiorama-bottom-nav--sticky \{[^}]*position: sticky;/s);
    assert.match(css, /\.stackdiorama-bottom-nav--stacked \{[^}]*position: fixed;[^}]*left: 0;[^}]*right: 0;[^}]*bottom: 0;/s);
    assert.match(css, /@media \(min-width: 64\.0625rem\) \{\s*\.stackdiorama-bottom-nav\.stackdiorama-mobile-bottom-nav \{\s*display: none;/);
  });
});

describe("MobileBottomNav", () => {
  it("exports from the main entry and its own subpath file", () => {
    assert.equal(typeof main.MobileBottomNav, "function");
    assert.equal(typeof MobileBottomNav, "function");
  });

  it("floats above the safe area and hides on desktop by default", () => {
    const html = renderToStaticMarkup(
      React.createElement(MobileBottomNav, { nav, active: "/search" }),
    );
    assert.match(html, /stackdiorama-mobile-bottom-nav/);
    assert.match(html, /stackdiorama-bottom-nav--floating/);
    assert.match(html, /aria-current="page"/);
  });

  it("supports the stacked tab bar and always-visible mode", () => {
    const html = renderToStaticMarkup(
      React.createElement(MobileBottomNav, {
        nav, variant: "stacked", hideOnDesktop: false,
      }),
    );
    assert.match(html, /stackdiorama-bottom-nav--stacked/);
    assert.doesNotMatch(html, /stackdiorama-mobile-bottom-nav/);
  });
});

describe("BottomNav customization", () => {
  it("supports items, size, defaultActive and gradient via/angle", () => {
    const html = renderToStaticMarkup(
      React.createElement(main.BottomNav, {
        items: [
          { label: "Home", href: "/", icon: React.createElement("svg") },
          { label: "Search", href: "/search", value: "search", badge: "New" },
        ],
        size: "lg", defaultActive: "search", gradient: true,
        gradientFrom: "#000000", gradientVia: "#888888",
        gradientTo: "#ffffff", gradientAngle: 90, blurAmount: 20,
        gap: 9, itemRadius: 7, iconSize: 26, labelSize: 13,
        activeColor: "#ff0000", activeBackground: "#00ff00",
        badgeBackground: "#0000ff",
      }),
    );
    assert.match(html, /data-size="lg"/);
    assert.match(html, /linear-gradient\(90deg, #000000, #888888 55%, #ffffff\)/);
    assert.match(html, /backdrop-filter:blur\(20px\)/);
    assert.match(html, /gap:0\.5625rem/);
    assert.match(html, /border-radius:7px/);
    assert.match(html, /width:26px/);
    assert.match(html, /font-size:13px/);
    assert.match(html, /color:#ff0000/);
    assert.match(html, /background:#00ff00/);
    assert.match(html, /background:#0000ff/);
    assert.equal((html.match(/aria-current="page"/g) || []).length, 1);
  });

  it("renders children without nav and honors gradient={false}", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        main.BottomNav,
        { gradient: false, background: "#123456" },
        React.createElement("span", null, "Only child"),
      ),
    );
    assert.match(html, /background:#123456/);
    assert.match(html, />Only child</);
  });

  it("supports per-item disabled, target, class, style and attributes", () => {
    const html = render({
      nav: [
        { label: "Home", href: "/", disabled: true },
        {
          label: "External", href: "https://example.com", target: "_blank",
          ariaLabel: "External site", className: "mine",
          style: { color: "pink" }, attributes: { "data-track": "x" },
        },
      ],
    });
    assert.match(html, /aria-disabled="true"/);
    assert.match(html, /tabindex="-1"/);
    assert.match(html, /target="_blank"/);
    assert.match(html, /rel="noopener noreferrer"/);
    assert.match(html, /aria-label="External site"/);
    assert.match(html, /class="[^"]*mine/);
    assert.match(html, /color:pink/);
    assert.match(html, /data-track="x"/);
  });

  it("keeps stacked offset and safe-area padding separate", () => {
    const html = render({ variant: "stacked", offset: 4, padding: 10, inset: 8 });
    assert.match(html, /bottom:4px/);
    assert.match(html, /padding-bottom:calc\(10px \+ max\(env\(safe-area-inset-bottom/);
    assert.match(html, /left:8px/);
  });

  it("supports renderItem, leading/trailing and right labels", () => {
    const html = render({
      leading: React.createElement("span", null, "Lead"),
      trailing: React.createElement("span", null, "Trail"),
      renderItem: (item, state) =>
        React.createElement("span", null, `${item.label}:${state.index}`),
    });
    assert.match(html, />Lead</);
    assert.match(html, />Trail</);
    assert.match(html, />Home:0</);

    const right = render({ labelPosition: "right", showIcons: false });
    assert.match(right, /flex-direction:row/);
  });

  it("honors attributes aria-label and style borderRadius", () => {
    const html = render({
      attributes: { "aria-label": "Primary", style: { borderRadius: 99 } },
      nav: [{
        label: "Home", href: "/",
        attributes: { "aria-label": "Go home", "data-track": "home" },
      }],
    });
    assert.match(html, /<nav[^>]*aria-label="Primary"/);
    assert.match(html, /border-radius:99px/);
    assert.match(html, /<a[^>]*aria-label="Go home"/);
    // An explicit label/radius prop still wins over attributes.
    const explicit = render({
      label: "Main", radius: 4,
      attributes: { "aria-label": "Primary", style: { borderRadius: 99 } },
    });
    assert.match(explicit, /<nav[^>]*aria-label="Main"/);
    assert.match(explicit, /border-radius:4px/);
  });

  it("tints inactive items with color and keeps the active highlight", () => {
    const html = render({ active: "/", color: "#666666" });
    const anchors = html.match(/<a [^>]*>/g) || [];
    assert.doesNotMatch(anchors[0], /color:#666666/);
    assert.match(anchors[1], /color:#666666/);
    const active = render({
      active: "/", color: "#666666", activeColor: "#ff0000",
      nav: [
        { label: "Home", href: "/", color: "#111111" },
        { label: "Search", href: "/search", color: "#222222" },
      ],
    });
    const activeAnchors = active.match(/<a [^>]*>/g) || [];
    assert.match(activeAnchors[0], /color:#ff0000/);
    assert.match(activeAnchors[1], /color:#222222/);
  });

  it("applies offset, inset, maxWidth and zIndex to every variant", () => {
    const html = render({
      variant: "static", offset: 6, inset: 10, maxWidth: 500, zIndex: 42,
    });
    assert.match(html, /bottom:6px/);
    assert.match(html, /left:10px/);
    assert.match(html, /right:10px/);
    assert.match(html, /max-width:31\.25rem/);
    assert.match(html, /z-index:42/);
    assert.doesNotMatch(html, /data-size=/);
  });

  it("adds safe-area clearance on top of string padding", () => {
    const html = render({
      variant: "stacked", padding: "8px 12px 20px",
    });
    assert.match(html, /padding:8px 12px 20px/);
    assert.match(html, /padding-bottom:calc\(20px \+ max\(env\(safe-area-inset-bottom/);
    const single = render({ variant: "sticky", safeArea: true, padding: "10px" });
    assert.match(single, /padding-bottom:calc\(10px \+ max\(env\(safe-area-inset-bottom/);
  });

  it("blurs static bars on request and never when blur is false", () => {
    assert.match(render({ blur: true }), /backdrop-filter:blur\(0\.875rem\)/);
    assert.match(render({ blurAmount: "1rem" }), /backdrop-filter:blur\(1rem\)/);
    assert.doesNotMatch(
      render({ variant: "floating", blur: false, blurAmount: 20 }),
      /backdrop-filter/,
    );
  });

  it("renders href-less button items, zero badges and sized svg icons", () => {
    const html = render({
      iconSize: 26,
      nav: [
        { label: "Action", value: "action", badge: 0, icon: React.createElement("svg") },
        { label: "Home", href: "/" },
      ],
    });
    assert.match(html, /role="button"/);
    assert.match(html, /tabindex="0"/);
    assert.match(html, /<em[^>]*aria-label="0"/);
    assert.match(html, /<svg[^>]*style="width:26px;height:26px"/);
  });

  it("matches active by value before href and falls back for a bad angle", () => {
    const html = render({
      active: "search",
      nav: [
        { label: "Search", href: "/search", value: "search" },
        { label: "Odd", href: "search" },
      ],
    });
    assert.equal((html.match(/aria-current="page"/g) || []).length, 1);
    assert.match(html, /<a href="\/search" class="is-active"/);
    const gradient = render({
      gradient: true, gradientVia: "#888888", gradientAngle: Number.NaN,
    });
    assert.match(gradient, /linear-gradient\(135deg,/);
    const covered = render({
      gradient: true, gradientVia: "#888888",
      style: { backgroundColor: "#123456" },
    });
    assert.match(covered, /background-color:#123456/);
    assert.doesNotMatch(covered, /linear-gradient/);
  });
});

describe("browser icons", () => {
  it("ships per-file mono and original browser icons", async () => {
    for (const name of [
      "Chrome", "Firefox", "Safari", "Edge", "Opera", "Brave", "Vivaldi", "Arc", "Tor",
      "Yandex", "SamsungInternet", "UcBrowser", "DuckDuckGo", "Ecosia", "Waterfox",
      "LibreWolf", "Mullvad", "Floorp", "Zen",
    ]) {
      const mod = await import(`../dist/Icons/${name}Icon.js`);
      const Icon = mod[`${name}Icon`];
      assert.equal(typeof Icon, "function", name);
      // Official Wikimedia artwork, not invented geometry.
      const source = readFileSync(new URL(`../src/Icons/${name}Icon.tsx`, import.meta.url), "utf8");
      assert.match(source, /Official artwork:/, name);
      for (const variant of ["mono", "original"]) {
        const html = renderToStaticMarkup(React.createElement(Icon, { variant, size: 20 }));
        assert.match(html, /<svg/, `${name} ${variant}`);
        assert.match(html, /viewBox="0 0 24 24"/, `${name} ${variant}`);
        assert.match(html, /width="20"/, `${name} ${variant}`);
        assert.match(html, /<path/, `${name} ${variant}`);
      }
      const mono = renderToStaticMarkup(React.createElement(Icon, { variant: "mono" }));
      assert.match(mono, /currentColor/, `${name} mono recolors`);
    }
  });

  it("keeps Chrome and Firefox mono segments readable", async () => {
    const { ChromeIcon } = await import("../dist/Icons/ChromeIcon.js");
    const chrome = renderToStaticMarkup(React.createElement(ChromeIcon, { variant: "mono" }));
    // Three official segments at distinct opacities, not one flat disc.
    assert.match(chrome, /fill-opacity="0.45"/);
    assert.match(chrome, /fill-opacity="0.7"/);
    assert.match(chrome, /stroke-width="1.6"/);
    const { FirefoxIcon } = await import("../dist/Icons/FirefoxIcon.js");
    const firefox = renderToStaticMarkup(React.createElement(FirefoxIcon, { variant: "mono" }));
    // Solid fox wrap plus globe at 0.35, not a collapsed silhouette.
    assert.match(firefox, /fill-opacity="0.35"/);
    assert.equal((firefox.match(/<path/g) || []).length, 2);
  });
});
