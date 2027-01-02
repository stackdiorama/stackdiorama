import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";

const render = (name, variant) =>
  renderToStaticMarkup(React.createElement(icons[name], { size: 24, variant }));

describe("icon visual bugs", () => {
  it("keeps the Amazon a counter hollow in both variants", () => {
    for (const variant of ["mono", "original"]) {
      assert.match(render("AmazonIcon", variant), /fill-rule="evenodd"/);
    }
  });

  it("renders Alfamart at its real aspect with no inner border pill", () => {
    const html = render("AlfamartIcon", "original");
    assert.match(html, /width="74\.976"/);
    assert.doesNotMatch(html, /border:|background:#ffffff/);
    const square = render("AfterpayIcon", "original");
    assert.match(square, /width="24"/);
    assert.doesNotMatch(square, /border:|background:#ffffff/);
  });

  it("resolves class-based payment fills in mono instead of default black", () => {
    for (const name of ["AffirmIcon", "GoPayIcon", "NetellerIcon", "StripeIcon"]) {
      const html = render(name, "mono");
      assert.match(html, /currentColor/, name);
      assert.doesNotMatch(html, /<style/, name);
    }
  });

  it("gives hand-drawn stroke icons a real stroke", () => {
    for (const name of ["AmuseIcon", "AnghamiIcon", "BoomplayIcon", "CdbabyIcon", "FloIcon",
      "GaanaIcon", "JiosaavnIcon", "KkboxIcon", "LandrIcon", "MelonIcon", "MessageIcon",
      "QobuzIcon", "RSSIcon", "TunecoreIcon"]) {
      assert.match(render(name, "mono"), /stroke="currentColor"/, name);
    }
  });

  it("keeps gradient brand icons one color in mono", () => {
    for (const name of ["PythonIcon", "RubyIcon", "KotlinIcon", "PowerShellIcon", "RIcon"]) {
      assert.doesNotMatch(render(name, "mono"), /fill="url\(#/, name);
    }
  });

  it("does not share gradient ids between file type icons", () => {
    const tree = renderToStaticMarkup(React.createElement("div", null,
      ["WordIcon", "PowerPointIcon", "ExcelIcon"].map((name) =>
        React.createElement(icons[name], { key: name, variant: "original" }))));
    const ids = [...tree.matchAll(/id="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length);
  });

  it("renders Sony original dark on a white tile", () => {
    assert.match(render("SonyIcon", "original"), /color:#000000/);
  });
});

describe("named brand icons", () => {
  it("renders Lazada and Flaz at their real aspect, not tiny in a square", () => {
    assert.match(render("LazadaIcon", "original"), /width="91\.608"/);
    const flaz = render("FlazIcon", "original");
    assert.match(flaz, /viewBox="40 105 432 300"/);
    assert.match(flaz, /width="34\.56"/);
  });

  it("uses the official GitLab multi-tone segments in original only", () => {
    const original = render("GitLabIcon", "original");
    for (const color of ["#FC6D26", "#FCA326", "#E24329"]) assert.match(original, new RegExp(color));
    assert.doesNotMatch(render("GitLabIcon", "mono"), /#FC6D26|#FCA326|#E24329/);
  });

  it("keeps Discord, Facebook, Fedora and Fauna brand colors in original", () => {
    assert.match(render("DiscordIcon", "original"), /#5865F2/);
    assert.match(render("FacebookIcon", "original"), /#1877F2/);
    assert.match(render("FedoraIcon", "original"), /#51A2DA/);
    assert.match(render("FaunaIcon", "original"), /#3A1AB6/);
    for (const name of ["DiscordIcon", "FacebookIcon", "FedoraIcon", "FaunaIcon"]) {
      assert.match(render(name, "mono"), /currentColor/, name);
    }
  });
});
