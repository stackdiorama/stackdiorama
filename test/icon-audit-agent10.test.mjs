import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { iconCategories } from "../dist/Icons/categories.js";

const render = (name, variant) =>
  renderToStaticMarkup(React.createElement(icons[name], { size: 24, variant }));

describe("icon audit agent10 fixes", () => {
  it("renders Settings as a gear, not a sun", () => {
    const html = render("SettingsIcon", "mono");
    assert.match(html, /r="3\.4"/);
    assert.notEqual(html, render("SunIcon", "mono"));
  });

  it("renders Browser as a globe, not a window", () => {
    const html = render("BrowserIcon", "mono");
    assert.match(html, /<circle cx="12" cy="12" r="9"/);
    assert.doesNotMatch(html, /<rect/);
    assert.doesNotMatch(html, /variant=/);
  });

  it("renders Google original in four brand colors and mono in one", () => {
    const original = render("GoogleIcon", "original");
    for (const color of ["#EA4335", "#FBBC05", "#34A853", "#4285F4"]) {
      assert.match(original, new RegExp(color), color);
    }
    const mono = render("GoogleIcon", "mono");
    assert.match(mono, /fill="currentColor"/);
    assert.doesNotMatch(mono, /#EA4335|#FBBC05|#34A853|#4285F4/);
  });

  it("knocks mono details out through a mask instead of painting white", () => {
    for (const name of ["VisaIcon", "UcBrowserIcon", "LibreWolfIcon", "VivaldiIcon"]) {
      const html = render(name, "mono");
      assert.match(html, /<mask id="stackdiorama-mono-/, name);
      assert.match(html, /fill="currentColor" mask="url\(#stackdiorama-mono-/, name);
      assert.doesNotMatch(html, /stackdiorama-surface|#ffffff"[^>]*mask/, name);
    }
    const ids = ["VisaIcon", "MastercardIcon"].map(
      (name) => /mask id="([^"]+)"/.exec(render(name, "mono"))[1],
    );
    assert.notEqual(ids[0], ids[1]);
  });

  it("keeps Chrome and Cloudflare mono gaps unpainted", () => {
    for (const name of ["ChromeIcon", "CloudflareIcon"]) {
      assert.doesNotMatch(render(name, "mono"), /stackdiorama-surface/, name);
    }
  });

  it("ships standalone-valid artwork without editor or xlink junk", () => {
    assert.doesNotMatch(render("BSIIcon", "original"), /sodipodi/);
    for (const name of ["GoIcon", "LinkAjaIcon"]) {
      assert.doesNotMatch(render(name, "original"), /xlink:href/, name);
    }
  });

  it("lists named icons under every category they belong to", () => {
    const byName = new Map();
    for (const category of iconCategories) {
      for (const name of category.icons) {
        byName.set(name, [...(byName.get(name) ?? []), category.label]);
      }
    }
    assert.deepEqual(byName.get("FlazIcon").sort(), ["Brand", "Hosting"]);
    assert.deepEqual(byName.get("OvhIcon").sort(), ["Brand", "Cloud Provider", "Hosting"]);
    assert.deepEqual(byName.get("CPanelIcon").sort(), ["Brand", "Control Panel"]);
    assert.deepEqual(byName.get("PleskIcon").sort(), ["Brand", "Control Panel"]);
    assert.deepEqual(byName.get("FedoraIcon").sort(), ["Brand", "Operating System"]);
    assert.deepEqual(byName.get("AlipayIcon").sort(), ["Brand", "Payment"]);
  });
});
