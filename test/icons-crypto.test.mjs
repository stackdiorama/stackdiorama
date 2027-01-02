import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { SolanaIcon } from "../dist/Icons/SolanaIcon.js";
import { UsdtIcon } from "../dist/Icons/UsdtIcon.js";

const names = ["BitcoinIcon", "EthereumIcon", "SolanaIcon", "TetherIcon", "UsdtIcon"];
const brand = {
  BitcoinIcon: "#F7931A",
  EthereumIcon: "#627EEA",
  SolanaIcon: "#9945FF",
  TetherIcon: "#26A17B",
  UsdtIcon: "#26A17B",
};

describe("crypto icons", () => {
  it("exports Bitcoin, Ethereum, Solana and USDT per-file, mono and original", () => {
    for (const name of names) {
      assert.equal(typeof icons[name], "function", name);
      const mono = renderToStaticMarkup(React.createElement(icons[name], { size: 24 }));
      const orig = renderToStaticMarkup(
        React.createElement(icons[name], { size: 24, variant: "original" }),
      );
      assert.match(mono, /viewBox="0 0 24 24"/, name);
      assert.match(mono, /fill="currentColor"/, name);
      assert.ok(orig.includes(brand[name]), `${name} original brand color`);
    }
    assert.equal(typeof SolanaIcon, "function");
    assert.equal(typeof UsdtIcon, "function");
    const solana = renderToStaticMarkup(
      React.createElement(SolanaIcon, { size: 24, variant: "original" }),
    );
    assert.match(solana, /#14F195/);
    assert.match(solana, /linearGradient/);
  });
});
