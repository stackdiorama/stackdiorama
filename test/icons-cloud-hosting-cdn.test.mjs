import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { iconCategories } from "../dist/Icons/categories.js";
import TencentCloudIcon from "../dist/Icons/TencentCloudIcon.js";

const NAMES = [
  "AwsIcon", "GcpIcon", "AzureIcon", "VercelIcon", "NetlifyIcon",
  "CloudflareIcon", "DigitalOceanIcon", "LinodeIcon", "VultrIcon",
  "HerokuIcon", "RailwayIcon", "RenderIcon", "FlyIoIcon", "SupabaseIcon",
  "FirebaseIcon", "MongoDBIcon", "PostgreSQLIcon", "MySQLIcon", "RedisIcon",
  "DockerIcon", "KubernetesIcon", "GitHubIcon", "GitLabIcon",
  "BitbucketIcon", "CPanelIcon", "PleskIcon", "DirectAdminIcon",
  "HostingerIcon", "NamecheapIcon", "GoDaddyIcon", "RackspaceIcon",
  "IBMIcon",
  "TencentCloudIcon", "AlibabaCloudIcon", "HuaweiCloudIcon",
  "BaiduCloudIcon", "OracleIcon", "VerizonIcon", "LeasewebIcon",
  "OVHcloudIcon", "BluehostIcon", "SiteGroundIcon", "InterServerIcon",
  "FlazIcon", "IONOSIcon", "OneAndOneIcon", "AkamaiIcon", "FastlyIcon",
  "BunnyIcon", "BunnyNetIcon", "KeyCDNIcon", "StackPathIcon",
  "ImpervaIcon", "SucuriIcon", "EdgioIcon", "LimelightIcon",
  "LimelightNetworksIcon", "GcoreIcon", "CacheFlyIcon", "CDN77Icon",
  "JsDelivrIcon", "UnpkgIcon", "CdnjsIcon", "BelugaCDNIcon",
  "MedianovaIcon", "ScalewayIcon", "ContaboIcon", "HetznerIcon",
  "UpCloudIcon", "ZenlayerIcon", "WangsuIcon", "CDNetworksIcon",
  "QuantilIcon", "IncapsulaIcon", "CitrixIcon", "F5Icon", "RadwareIcon",
  "LumenIcon", "TataIcon", "CiscoIcon",
];

function render(name, variant) {
  return renderToStaticMarkup(
    React.createElement(icons[name], { size: 24, variant }),
  );
}

describe("cloud hosting cdn devops icons", () => {
  it("ships every slice icon with mono currentColor and original colors", () => {
    for (const name of NAMES) {
      assert.equal(typeof icons[name], "function", name);
      const mono = render(name, "mono");
      assert.match(mono, /viewBox="[^"]+"/, name);
      assert.match(mono, /currentColor/, `${name} mono must use currentColor`);
      assert.doesNotMatch(mono, /sodipodi|inkscape|xlink:/, name);
      assert.doesNotMatch(mono, /d=""/, `${name} empty path`);
      const original = render(name, "original");
      assert.match(original, /<path|<use|<rect|<circle/, name);
      assert.notEqual(original, mono, `${name} original equals mono`);
    }
  });

  it("keeps named aliases identical to their canonical icons", () => {
    assert.equal(icons.GitHubIcon, icons.GithubIcon);
    assert.equal(icons.OVHcloudIcon, icons.OvhIcon);
    assert.equal(icons.OneAndOneIcon, icons.IONOSIcon);
    assert.equal(icons.BunnyNetIcon, icons.BunnyIcon);
    assert.equal(icons.LimelightNetworksIcon, icons.LimelightIcon);
    assert.equal(TencentCloudIcon, icons.TencentCloudIcon);
  });

  it("renders the corrected brand marks", () => {
    assert.match(render("LinodeIcon", "original"), /#00b159/i);
    assert.match(render("DirectAdminIcon", "original"), /#31B7E9/);
    assert.match(render("TencentCloudIcon", "original"), /#0052d9/);
    assert.doesNotMatch(render("FastlyIcon", "mono"), /#ff282d/i);
    assert.match(render("FastlyIcon", "original"), /#ff282d/i);
    assert.match(render("LumenTechnologiesIcon", "original"), /#0c9ed9/);
    assert.doesNotMatch(render("LeasewebIcon", "original"), /M39\.5/);
    const cpanel = render("CPanelIcon", "original");
    assert.match(cpanel, /width="62\.4/);
    assert.match(render("RadwareIcon", "original"), /stackdiorama-radware-dot/);
    assert.match(render("ZenlayerIcon", "original"), /stackdiorama-zenlayer-1/);
  });

  it("categorises the slice across brand hosting cdn and cloud", () => {
    const byLabel = new Map(iconCategories.map((c) => [c.label, new Set(c.icons)]));
    for (const label of ["Brand", "Hosting", "CDN", "Cloud Provider", "Control Panel"]) {
      assert.ok(byLabel.has(label), label);
    }
    for (const removed of ["NiagahosterIcon", "IDCloudHostIcon", "BiznetGioIcon"]) {
      assert.equal(icons[removed], undefined, removed);
      assert.ok(!byLabel.get("Hosting").has(removed), removed);
      assert.ok(!byLabel.get("Brand").has(removed), removed);
    }
    assert.ok(byLabel.get("Hosting").has("FlazIcon"));
    assert.ok(byLabel.get("Brand").has("FlazIcon"));
    assert.ok(byLabel.get("CDN").has("CloudflareIcon"));
    assert.ok(byLabel.get("CDN").has("BunnyIcon"));
    assert.ok(byLabel.get("Cloud Provider").has("TencentCloudIcon"));
    assert.ok(byLabel.get("Control Panel").has("DirectAdminIcon"));
    for (const category of iconCategories) {
      assert.equal(
        new Set(category.icons).size,
        category.icons.length,
        `${category.label} has duplicates`,
      );
      for (const name of category.icons) {
        assert.equal(typeof icons[name], "function", `${category.label}:${name}`);
      }
    }
  });
});
