import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import * as main from "../dist/index.js";

const NAMES = [
  "AwsIcon", "AzureIcon", "GoogleCloudIcon",
  "CloudflareIcon", "VercelIcon", "NetlifyIcon",
];

describe("cloud provider icons", () => {
  it("ships per-file mono and original AWS Azure GCP Cloudflare Vercel Netlify icons", () => {
    for (const name of NAMES) {
      assert.equal(typeof icons[name], "function", name);
      assert.equal(main[name], undefined, `${name} leaked into main entry`);
      const mono = renderToStaticMarkup(React.createElement(icons[name], { size: 32 }));
      assert.match(mono, /viewBox="0 0 24 24"/, name);
      assert.match(mono, /width="32"/, name);
      assert.match(mono, /currentColor/, name);
      const original = renderToStaticMarkup(
        React.createElement(icons[name], { size: 32, variant: "original" }),
      );
      assert.match(original, /viewBox="0 0 24 24"/, name);
      assert.match(original, /<path/, name);
    }
    assert.equal(icons.AmazonWebServicesIcon, icons.AwsIcon);
    assert.equal(icons.GcpIcon, icons.GoogleCloudIcon);
    const aws = renderToStaticMarkup(
      React.createElement(icons.AwsIcon, { variant: "original" }),
    );
    assert.match(aws, /#f90/);
    const azure = renderToStaticMarkup(
      React.createElement(icons.AzureIcon, { variant: "original" }),
    );
    assert.match(azure, /stackdiorama-azure-a/);
  });
});
