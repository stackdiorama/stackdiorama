import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { iconCategories } from "../dist/Icons/categories.js";
import BlibliIcon from "../dist/Icons/BlibliIcon.js";
import SwiftPaymentIcon from "../dist/Icons/SwiftPaymentIcon.js";

const render = (name, variant = "mono") =>
  renderToStaticMarkup(React.createElement(icons[name], { size: 24, variant }));

const NEW = [
  "BlibliIcon", "BukalapakIcon", "AliExpressIcon", "AlibabaIcon",
  "GojekIcon", "GrabIcon", "TravelokaIcon", "TiketComIcon",
  "ShopeePayIcon", "XenditIcon", "JNEIcon", "JTExpressIcon",
  "SiCepatIcon", "PosIndonesiaIcon", "UpworkIcon", "FreelancerIcon",
  "FiverrIcon", "WeChatPayIcon", "AdyenIcon", "CheckoutComIcon",
  "MPesaIcon", "PixIcon", "BoletoIcon", "IdealIcon", "SepaIcon",
  "SwiftPaymentIcon",
];

describe("commerce, payment, logistics icons", () => {
  it("ships per-file default and named exports for the new slice", () => {
    assert.equal(typeof BlibliIcon, "function");
    assert.equal(typeof SwiftPaymentIcon, "function");
    for (const name of NEW) assert.equal(typeof icons[name], "function", name);
    for (const alias of ["TiketIcon", "JAndTExpressIcon", "WeixinPayIcon",
      "CheckoutIcon", "MPESAIcon", "IDealIcon", "SEPAIcon", "SWIFTIcon",
      "PhonePeIcon"]) {
      assert.equal(typeof icons[alias], "function", alias);
    }
  });

  it("renders mono in currentColor and original in real brand colors", () => {
    for (const name of NEW) {
      const mono = render(name);
      assert.match(mono, /currentColor/, name + " mono");
      assert.match(mono, /preserveAspectRatio="xMidYMid meet"/, name);
      assert.doesNotMatch(mono, /border:|background:#ffffff/, name + " no pill");
      const original = render(name, "original");
      assert.match(original, /#[0-9a-fA-F]{6}/, name + " original color");
      assert.doesNotMatch(original, /border:/, name + " original no border");
    }
    assert.match(render("GrabIcon", "original"), /#00B14F/i);
    assert.match(render("WeChatPayIcon", "original"), /#07C160/i);
    assert.match(render("TravelokaIcon", "original"), /#434343/i);
    assert.match(render("FreelancerIcon", "original"), /#161F2B/i);
  });

  it("keeps Afterpay a mint circle with a black chain", () => {
    const html = render("AfterpayIcon", "original");
    assert.match(html, /#B2FCE4/i);
    assert.match(html, /#000000/);
    assert.match(render("AfterpayIcon"), /currentColor/);
  });

  it("does not render Visa oversized and keeps wide marks wide", () => {
    assert.match(render("VisaIcon", "original"), /width="53\.232"/);
    assert.match(render("VisaIcon", "original"), /height="17\.28"/);
    assert.match(render("TokopediaIcon", "original"), /width="96"/);
    assert.match(render("EBayIcon", "original"), /width="59\.88"/);
    assert.match(render("LazadaIcon", "original"), /width="91\.608"/);
  });

  it("keeps the Amazon a counter hollow and Tether green", () => {
    for (const variant of ["mono", "original"]) {
      assert.match(render("AmazonIcon", variant), /fill-rule="evenodd"/);
    }
    assert.match(render("TetherIcon", "original"), /#26A17B/i);
    assert.match(render("UsdtIcon", "original"), /#26A17B/i);
  });

  it("separates Indomaret mono bands so they do not merge", () => {
    const mono = render("IndomaretIcon");
    assert.match(mono, /currentColor/);
    assert.match(mono, /stroke:var\(--stackdiorama-surface/);
  });

  it("categorises the slice across brand, payment, ecommerce, logistics", () => {
    const byLabel = Object.fromEntries(
      iconCategories.map((category) => [category.label, category.icons]),
    );
    for (const name of ["BlibliIcon", "GrabIcon", "AlipayIcon"]) {
      assert.ok(byLabel.Brand.includes(name), "Brand " + name);
    }
    for (const name of ["AlipayIcon", "WeChatPayIcon", "ShopeePayIcon",
      "XenditIcon", "AdyenIcon", "CheckoutComIcon", "MPesaIcon",
      "PixIcon", "BoletoIcon", "IdealIcon", "SepaIcon",
      "SwiftPaymentIcon"]) {
      assert.ok(byLabel.Payment.includes(name), "Payment " + name);
    }
    for (const name of ["BlibliIcon", "BukalapakIcon", "AliExpressIcon",
      "AlibabaIcon", "UpworkIcon", "FiverrIcon"]) {
      assert.ok(byLabel.Ecommerce.includes(name), "Ecommerce " + name);
    }
    for (const name of ["JNEIcon", "JTExpressIcon", "SiCepatIcon",
      "PosIndonesiaIcon"]) {
      assert.ok(byLabel.Logistics.includes(name), "Logistics " + name);
    }
    for (const name of ["TravelokaIcon", "TiketComIcon"]) {
      assert.ok(byLabel.Travel.includes(name), "Travel " + name);
    }
    const known = new Set(Object.keys(icons));
    for (const category of iconCategories) {
      for (const name of category.icons) {
        assert.ok(known.has(name), category.label + " unknown " + name);
      }
    }
  });
});
