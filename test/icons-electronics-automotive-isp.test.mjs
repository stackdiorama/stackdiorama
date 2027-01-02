import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as Icons from "../dist/Icons/index.js";
import { iconCategories } from "../dist/Icons/categories.js";
import OppoIcon from "../dist/Icons/OppoIcon.js";
import MercedesBenzIcon from "../dist/Icons/MercedesBenzIcon.js";
import TelkomselIcon from "../dist/Icons/TelkomselIcon.js";

const render = (Component, props = {}) =>
  renderToStaticMarkup(React.createElement(Component, props));

const ELECTRONICS = [
  "AppleIcon", "SamsungIcon", "XiaomiIcon", "MiIcon", "OppoIcon", "VivoIcon",
  "RealmeIcon", "AsusIcon", "LenovoIcon", "AcerIcon", "HpIcon", "DellIcon",
  "MsiIcon", "SonyIcon", "LgIcon", "PanasonicIcon", "SharpIcon", "PhilipsIcon",
  "ToshibaIcon", "HuaweiIcon", "OnePlusIcon", "GooglePixelIcon", "MotorolaIcon",
  "NokiaIcon", "IntelIcon", "AmdIcon", "NvidiaIcon", "QualcommIcon",
  "MediaTekIcon", "LogitechIcon", "RazerIcon", "CorsairIcon", "JblIcon",
  "BoseIcon", "SennheiserIcon", "CanonIcon", "NikonIcon", "FujifilmIcon",
  "GoProIcon", "DjiIcon", "HisenseIcon", "MikroTikIcon", "TpLinkIcon",
];
const AUTOMOTIVE = [
  "ToyotaIcon", "TeslaIcon", "BmwIcon", "MercedesBenzIcon", "MercedesIcon",
  "AudiIcon", "VolkswagenIcon", "VwIcon", "HondaIcon", "HyundaiIcon", "KiaIcon",
  "FordIcon", "NissanIcon", "MitsubishiIcon", "SuzukiIcon", "DaihatsuIcon",
  "WulingIcon", "BydIcon", "CheryIcon", "MgIcon", "MazdaIcon", "SubaruIcon",
  "VolvoIcon", "PorscheIcon", "FerrariIcon", "LamborghiniIcon",
];
const ISP = [
  "VerizonIcon", "AttIcon", "TMobileIcon", "VodafoneIcon", "OrangeIcon",
  "TelkomselIcon", "IndosatIcon", "XlSmartIcon", "XlIcon", "AxisIcon",
  "SmartfrenIcon", "IndiHomeIcon", "AolIcon", "SoftBankIcon",
];

describe("electronics, automotive and ISP icons", () => {
  it("exports every slice icon and alias", () => {
    for (const name of [...ELECTRONICS, ...AUTOMOTIVE, ...ISP]) {
      assert.equal(typeof Icons[name], "function", name);
    }
    assert.equal(Icons.MiIcon, Icons.XiaomiIcon);
    assert.equal(Icons.VwIcon, Icons.VolkswagenIcon);
    assert.equal(Icons.MercedesIcon, Icons.MercedesBenzIcon);
    assert.equal(Icons.XlIcon, Icons.XlSmartIcon);
    assert.equal(OppoIcon, Icons.OppoIcon);
    assert.equal(MercedesBenzIcon, Icons.MercedesBenzIcon);
    assert.equal(TelkomselIcon, Icons.TelkomselIcon);
  });

  it("categorizes the slice across Brand, Device, Electronics, Automotive and ISP", () => {
    const byLabel = new Map(iconCategories.map((c) => [c.label, c.icons]));
    for (const name of [...ELECTRONICS, ...AUTOMOTIVE, ...ISP]) {
      assert.ok(byLabel.get("Brand").includes(name), `Brand ${name}`);
    }
    for (const name of ELECTRONICS) {
      assert.ok(byLabel.get("Electronics").includes(name), `Electronics ${name}`);
    }
    for (const name of AUTOMOTIVE) {
      assert.ok(byLabel.get("Automotive").includes(name), `Automotive ${name}`);
    }
    for (const name of ISP) {
      assert.ok(byLabel.get("ISP / Telecom").includes(name), `ISP ${name}`);
    }
    for (const name of ["OppoIcon", "HpIcon", "SonyIcon", "CanonIcon", "GoProIcon"]) {
      assert.ok(byLabel.get("Device").includes(name), `Device ${name}`);
    }
  });

  it("renders original in real brand colors and mono in currentColor", () => {
    const spots = [
      ["OppoIcon", /#006b33/i], ["HpIcon", /#024ad8/i], ["CanonIcon", /#bf1920/i],
      ["NvidiaIcon", /#76b900/i], ["FordIcon", /#064a93/i], ["AxisIcon", /#6f2b90/i],
      ["TMobileIcon", /#e20074/i], ["VodafoneIcon", /#e60000/i],
      ["MercedesBenzIcon", /#000/i], ["AmdIcon", /color:#000000/i],
    ];
    for (const [name, pattern] of spots) {
      assert.match(render(Icons[name], { variant: "original" }), pattern, name);
    }
    for (const name of [...ELECTRONICS, ...AUTOMOTIVE, ...ISP]) {
      const mono = render(Icons[name], { variant: "mono" });
      assert.match(mono, /currentColor/, `mono ${name}`);
      assert.match(mono, /preserveAspectRatio="xMidYMid meet"/, name);
      const original = render(Icons[name], { variant: "original" });
      assert.match(original, /preserveAspectRatio="xMidYMid meet"/, name);
    }
  });

  it("keeps wide aspect ratios with a tight viewBox and consistent height", () => {
    const oppo = render(Icons.OppoIcon, { size: 24, variant: "original" });
    assert.match(oppo, /width="96"/);
    assert.match(oppo, /height="24"/);
    assert.doesNotMatch(oppo, /viewBox="0 0 24 24"/);
    const mercedes = render(Icons.MercedesBenzIcon, { size: 24 });
    assert.match(mercedes, /height="24"/);
    const width = Number(/width="([\d.]+)"/.exec(mercedes)[1]);
    assert.ok(width > 22 && width < 26, `mercedes width ${width}`);
    const philips = render(Icons.PhilipsIcon, { size: 24 });
    const philipsWidth = Number(/width="([\d.]+)"/.exec(philips)[1]);
    assert.ok(philipsWidth < 24, `philips width ${philipsWidth}`);
  });
});
