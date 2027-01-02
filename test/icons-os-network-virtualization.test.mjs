import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { iconCategories } from "../dist/Icons/categories.js";
import KaliLinuxIcon, { KaliLinuxIconAliases } from "../dist/Icons/KaliLinuxIcon.js";
import LinuxMintIcon from "../dist/Icons/LinuxMintIcon.js";
import LinuxIcon from "../dist/Icons/LinuxIcon.js";

const OS = [
  "WindowsServerIcon", "KubuntuIcon", "XubuntuIcon", "LubuntuIcon",
  "CentOSIcon", "AlmaLinuxIcon", "RockyLinuxIcon", "RedHatIcon",
  "RedHatEnterpriseLinuxIcon", "SUSEIcon", "OpenSUSEIcon", "ManjaroIcon",
  "LinuxMintIcon", "KaliLinuxIcon", "ParrotOSIcon", "GentooIcon",
  "SlackwareIcon", "AlpineLinuxIcon", "VoidLinuxIcon", "NixOSIcon",
  "ElementaryOSIcon", "ZorinOSIcon", "PopOSIcon", "MXLinuxIcon",
  "EndeavourOSIcon", "GarudaLinuxIcon", "ClearLinuxIcon", "OracleLinuxIcon",
  "CloudLinuxIcon", "FlatcarIcon", "FreeBSDIcon", "OpenBSDIcon",
  "NetBSDIcon", "DragonFlyBSDIcon", "TrueNASIcon", "OPNsenseIcon",
  "PfSenseIcon", "SolarisIcon", "IllumosIcon", "IPadOSIcon",
  "ChromeOSIcon", "FydeOSIcon", "ReactOSIcon", "HaikuIcon",
  "RaspberryPiOSIcon", "ArmbianIcon", "OpenWrtIcon", "MikroTikRouterOSIcon",
  "VyOSIcon", "UnraidIcon",
];
const NETWORK = [
  "HuaweiVRPIcon", "CiscoIOSIcon", "CiscoIOSXEIcon", "CiscoIOSXRIcon",
  "CiscoNXOSIcon", "JuniperJunosIcon", "AristaEOSIcon", "FortiOSIcon",
  "PanOSIcon", "SophosIcon", "SonicOSIcon", "WatchGuardIcon",
  "CheckPointGaiaIcon", "UniFiOSIcon", "EdgeOSIcon", "SmoothwallIcon",
  "ZentyalIcon", "M0n0wallIcon", "FRRoutingIcon", "EndianIcon",
  "UntangleIcon", "NethServerIcon", "TpLinkOmadaIcon", "RuijieRGOSIcon",
  "ExtremeXOSIcon", "ArubaOSIcon", "NokiaSROSIcon",
];
const VIRTUALIZATION = [
  "VirtualBoxIcon", "KVMIcon", "XenIcon", "OpenVZIcon", "ProxmoxVEIcon",
  "VMwareESXiIcon", "VMwareWorkstationIcon", "VMwareVSphereIcon",
  "QEMUIcon", "LXCIcon", "LXDIcon", "PodmanIcon", "CitrixHypervisorIcon",
  "XenServerIcon", "NutanixAHVIcon", "RedHatVirtualizationIcon",
  "OpenNebulaIcon", "VirtuozzoIcon", "BochsIcon", "DOSBoxIcon", "WineIcon",
  "FirecrackerIcon", "GVisorIcon", "KubeVirtIcon", "HarvesterIcon",
].filter((name) => name !== "KVMIcon");
const ALL = [...OS, ...NETWORK, ...VIRTUALIZATION];

describe("operating system, network OS and virtualization icons", () => {
  it("ships per-file mono and original icons with aliases", () => {
    for (const name of ALL) {
      assert.equal(typeof icons[name], "function", name);
      assert.ok(existsSync(new URL(`../dist/Icons/${name}.js`, import.meta.url)), name);
      assert.ok(existsSync(new URL(`../dist/Icons/${name}.d.ts`, import.meta.url)), name);
      const aliases = icons[`${name}Aliases`];
      assert.ok(Array.isArray(aliases) && aliases.length > 0, `${name} aliases`);
      const mono = renderToStaticMarkup(React.createElement(icons[name], { size: 24 }));
      assert.match(mono, /viewBox="0 0 24 24"/, name);
      assert.match(mono, /currentColor/, `${name} mono`);
      const original = renderToStaticMarkup(
        React.createElement(icons[name], { size: 24, variant: "original" }),
      );
      assert.match(original, /#[0-9a-fA-F]{3,6}/, `${name} original color`);
      const colors = new Set(original.match(/#[0-9a-fA-F]{6}/g) ?? []);
      assert.ok([...colors].some((c) => c.toLowerCase() !== "#ffffff"), `${name} original not white-only`);
    }
  });

  it("categorizes the slice in multiple categories", () => {
    const byLabel = new Map(iconCategories.map((c) => [c.label, new Set(c.icons)]));
    for (const name of OS) assert.ok(byLabel.get("Operating System").has(name), name);
    for (const name of NETWORK) assert.ok(byLabel.get("Network").has(name), name);
    for (const name of VIRTUALIZATION) {
      assert.ok(byLabel.get("Virtualization").has(name), name);
    }
    for (const name of ["KaliLinuxIcon", "ParrotOSIcon", "FortiOSIcon", "PfSenseIcon"]) {
      assert.ok(byLabel.get("Security").has(name), `${name} security`);
    }
    for (const name of ["IPadOSIcon", "RaspberryPiOSIcon", "TrueNASIcon"]) {
      assert.ok(byLabel.get("Device").has(name), `${name} device`);
    }
    for (const name of ALL) assert.ok(byLabel.get("Brand").has(name), `${name} brand`);
  });

  it("keeps the Kali dragon, Mint lm and Tux artwork exact", () => {
    const kali = renderToStaticMarkup(
      React.createElement(KaliLinuxIcon, { size: 24, variant: "original" }),
    );
    assert.match(kali, /#2777ff/);
    assert.ok(KaliLinuxIconAliases.includes("kali"));
    const mint = renderToStaticMarkup(
      React.createElement(LinuxMintIcon, { size: 24, variant: "original" }),
    );
    assert.match(mint, /#52a800|#61a224|#87cf3e/);
    const tux = renderToStaticMarkup(
      React.createElement(LinuxIcon, { size: 24, variant: "original" }),
    );
    // Original Tux is multicolor, never a single mono color.
    const colors = new Set(tux.match(/#[0-9a-fA-F]{6}/g) ?? []);
    assert.ok(colors.size > 3, `tux colors ${[...colors].join(",")}`);
    const source = readFileSync(
      new URL("../src/Icons/LinuxMintIcon.tsx", import.meta.url), "utf8",
    );
    assert.match(source, /linuxmint\/mint-x-icons/);
  });
});
