import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { GmailIcon } from "../dist/Icons/GmailIcon.js";
import { SettingsIcon } from "../dist/Icons/SettingsIcon.js";
import { iconCategories } from "../dist/Icons/categories.js";

const BRANDS = [
  "Brevo", "Mailchimp", "SendGrid", "Mailgun", "Postmark", "SES", "Resend",
  "Loops", "Kit", "ActiveCampaign", "HubSpot", "Zoho", "Proton", "Tutanota",
  "Fastmail", "Gmail", "Outlook", "Yahoo", "ICloud", "Yandex", "GMX",
  "Mailjet", "SparkPost", "Mandrill", "CustomerIo", "Iterable", "Braze",
  "Klaviyo", "Omnisend", "Drip", "GetResponse", "AWeber", "ConstantContact",
  "CampaignMonitor", "EmailOctopus", "Buttondown", "Beehiiv", "Substack",
  "Ghost", "Titan", "MXroute", "Purelymail", "Migadu", "Runbox",
  "StartMail", "MailboxOrg", "Posteo",
];
const GENERIC = [
  "Mail", "MailOpen", "MailUnread", "Trash", "Draft", "Scheduled",
  "Blocked", "Suspended", "Archive", "Spam", "Inbox", "Sent", "Star",
  "Starred", "Important", "Snoozed", "Muted", "Label", "Filter", "Search",
  "Settings", "Cloud", "CloudUpload", "CloudDownload", "CloudSync",
  "CloudCheck", "CloudOff", "CloudMoon", "CloudSun", "Sun", "Moon",
  "Rainbow", "Rain", "Drizzle", "Snow", "Thunder", "Fog", "Wind",
  "Tornado", "Thermometer", "Truck", "CloudRain", "CloudDrizzle",
  "CloudSnow", "CloudFog", "CloudLightning", "CloudHail",
];
const ALIASES = [
  "ProtonMail", "Tuta", "ConvertKit", "AmazonSes", "AwsSes", "YandexMail",
  "MailboxDotOrg", "MailDraft", "MailScheduled", "MailBlocked",
  "MailSuspended", "MailSpam", "MailSent", "MailStarred", "MailImportant",
  "MailSnoozed", "MailMuted", "MailRead", "CloudThunder",
];

describe("email provider and mail status icons", () => {
  it("exports every brand, generic and alias icon from the barrel", () => {
    for (const name of [...BRANDS, ...GENERIC, ...ALIASES]) {
      assert.equal(typeof icons[`${name}Icon`], "function", name);
    }
  });

  it("renders brand mono in currentColor and original in brand colors", () => {
    for (const name of BRANDS) {
      const mono = renderToStaticMarkup(
        React.createElement(icons[`${name}Icon`], { size: 24 }),
      );
      assert.match(mono, /viewBox="0 0 24 24"/, name);
      assert.match(mono, /currentColor/, `${name} mono`);
      const original = renderToStaticMarkup(
        React.createElement(icons[`${name}Icon`], {
          size: 24,
          variant: "original",
        }),
      );
      assert.match(original, /#[0-9A-Fa-f]{6}/, `${name} original color`);
      assert.notEqual(mono, original, `${name} variants differ`);
    }
  });

  it("keeps Gmail four-color in original and separated in mono", () => {
    const original = renderToStaticMarkup(
      React.createElement(GmailIcon, { variant: "original" }),
    );
    for (const color of ["#4285F4", "#EA4335", "#FBBC04", "#34A853"]) {
      assert.match(original, new RegExp(color), color);
    }
    const mono = renderToStaticMarkup(React.createElement(GmailIcon));
    assert.match(mono, /currentColor/);
    assert.match(mono, /fill-opacity/);
  });

  it("draws Settings as a gear ring, not a sun", () => {
    const gear = renderToStaticMarkup(React.createElement(SettingsIcon));
    assert.match(gear, /<circle cx="12" cy="12" r="3.4"/);
    const sun = renderToStaticMarkup(React.createElement(icons.SunIcon));
    assert.notEqual(gear, sun);
  });

  it("colors the rainbow only in the original variant", () => {
    const mono = renderToStaticMarkup(React.createElement(icons.RainbowIcon));
    assert.match(mono, /currentColor/);
    assert.doesNotMatch(mono, /#EF4444/);
    const original = renderToStaticMarkup(
      React.createElement(icons.RainbowIcon, { variant: "original" }),
    );
    assert.match(original, /#EF4444/);
    assert.match(original, /#22C55E/);
    assert.match(original, /#3B82F6/);
  });

  it("separates cloud from sun and moon with a surface gap in mono", () => {
    for (const name of ["CloudSunIcon", "CloudMoonIcon"]) {
      const html = renderToStaticMarkup(React.createElement(icons[name]));
      assert.match(html, /--stackdiorama-surface/, name);
      assert.match(html, /stroke-width="3.8"/, name);
    }
  });

  it("does not ship copied Lucide or Heroicons path data in the generic set", () => {
    const copied = [
      "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",
      "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",
      "M20.88 18.09A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.29",
      "M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2",
      "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z",
      "M22 17a10 10 0 0 0-20 0",
    ];
    for (const name of GENERIC) {
      const source = readFileSync(
        new URL(`../src/Icons/${name}Icon.tsx`, import.meta.url),
        "utf8",
      );
      for (const path of copied) assert.ok(!source.includes(path), name);
      assert.match(source, /Drawn from scratch/, name);
    }
  });

  it("categorizes email icons under Email and Brand, weather under Weather", () => {
    const byLabel = Object.fromEntries(
      iconCategories.map((category) => [category.label, category.icons]),
    );
    for (const name of BRANDS) {
      assert.ok(byLabel.Email.includes(`${name}Icon`), `Email ${name}`);
      assert.ok(byLabel.Brand.includes(`${name}Icon`), `Brand ${name}`);
    }
    for (const name of ["Rain", "Drizzle", "Thunder", "Fog", "Rainbow"]) {
      assert.ok(byLabel.Weather.includes(`${name}Icon`), `Weather ${name}`);
    }
  });

  it("keeps consumer props from replacing icon artwork", () => {
    const html = renderToStaticMarkup(
      React.createElement(GmailIcon, {
        dangerouslySetInnerHTML: { __html: "<path d='M0 0h24v24H0z'/>" },
      }),
    );
    assert.doesNotMatch(html, /M0 0h24v24H0z/);
  });
});
