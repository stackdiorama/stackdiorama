import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as Icons from "../dist/Icons/index.js";
import { iconCategories } from "../dist/Icons/categories.js";

const render = (Component, props = {}) =>
  renderToStaticMarkup(React.createElement(Component, props));

const added = [
  "TwitterIcon", "YouTubeKidsIcon", "SlackIcon", "GoogleMeetIcon",
  "MicrosoftTeamsIcon", "NotionIcon", "TrelloIcon", "FigmaIcon",
  "CanvaIcon", "AdobeCreativeCloudIcon", "DisneyPlusIcon", "DropboxIcon",
  "GoogleDriveIcon", "OneDriveIcon", "MicrosoftIcon", "YahooIcon",
  "GmailIcon", "GoogleMapsIcon", "GooglePhotosIcon", "GoogleDocsIcon",
  "GoogleSheetsIcon", "GoogleSlidesIcon", "GoogleCalendarIcon",
  "GoogleChatIcon", "GoogleTranslateIcon", "GooglePlayIcon", "PixelIcon",
  "NestIcon", "FitbitIcon", "BardIcon", "NotebookLMIcon", "GoogleAdsIcon",
  "GoogleAnalyticsIcon", "GoogleSearchConsoleIcon", "GoogleTagManagerIcon",
  "GoogleFontsIcon", "GoogleEarthIcon", "GoogleNewsIcon", "GoogleBooksIcon",
  "GoogleWalletIcon", "GoogleKeepIcon", "GoogleTasksIcon", "GoogleFormsIcon",
  "GoogleSitesIcon", "GoogleClassroomIcon", "GoogleScholarIcon",
  "GoogleTrendsIcon", "GoogleFlightsIcon", "GoogleHotelsIcon",
  "GoogleShoppingIcon", "GoogleLensIcon", "GoogleAssistantIcon",
  "GoogleHomeIcon", "GoogleTVIcon", "WearOSIcon", "TensorFlowIcon",
  "FlutterIcon",
];

describe("social, productivity, streaming and Google icons", () => {
  it("renders every added icon in original color and mono", () => {
    for (const name of added) {
      assert.equal(typeof Icons[name], "function", name);
      assert.match(render(Icons[name], { variant: "original" }), /#[0-9A-Fa-f]{6}/, name);
      assert.match(render(Icons[name]), /currentColor/, name);
      assert.match(render(Icons[name], { variant: "original" }), /viewBox="0 0 24 24"/, name);
    }
  });

  it("keeps official brand colors on the named marks", () => {
    assert.match(render(Icons.FacebookIcon, { variant: "original" }), /#1877F2/);
    assert.match(render(Icons.DiscordIcon, { variant: "original" }), /#5865F2/);
    const gitlab = render(Icons.GitLabIcon, { variant: "original" });
    for (const color of ["#FC6D26", "#FCA326", "#E24329"]) assert.ok(gitlab.includes(color), color);
    const google = render(Icons.GoogleIcon, { variant: "original" });
    for (const color of ["#4285F4", "#34A853", "#FBBC05", "#EA4335"]) assert.ok(google.includes(color), color);
    const microsoft = render(Icons.MicrosoftIcon, { variant: "original" });
    for (const color of ["#F25022", "#7FBA00", "#00A4EF", "#FFB900"]) assert.ok(microsoft.includes(color), color);
    const slack = render(Icons.SlackIcon, { variant: "original" });
    for (const color of ["#36C5F0", "#2EB67D", "#ECB22E", "#E01E5A"]) assert.ok(slack.includes(color), color);
    assert.match(render(Icons.YahooIcon, { variant: "original" }), /#6001D2/);
    assert.match(render(Icons.YandexIcon, { variant: "original" }), /#FC3F1D/);
    assert.match(render(Icons.TikTokIcon, { variant: "original" }), /#25F4EE/);
    assert.match(render(Icons.TikTokIcon, { variant: "original" }), /#FE2C55/);
    assert.match(render(Icons.InstagramIcon, { variant: "original" }), /linearGradient/);
  });

  it("draws BrowserIcon as a globe, not a window", () => {
    const html = render(Icons.BrowserIcon);
    assert.match(html, /<circle/);
    assert.doesNotMatch(html, /<rect/);
  });

  it("exposes aliases and multi-category membership", () => {
    assert.equal(Icons.XIcon, Icons.XLogoIcon);
    assert.equal(Icons.TeamsIcon, Icons.MicrosoftTeamsIcon);
    assert.equal(Icons.DriveIcon, Icons.GoogleDriveIcon);
    assert.equal(Icons.MeetIcon, Icons.GoogleMeetIcon);
    const labelsFor = (name) =>
      iconCategories.filter((c) => c.icons.includes(name)).map((c) => c.label);
    assert.ok(labelsFor("SlackIcon").includes("Brand"));
    assert.ok(labelsFor("SlackIcon").includes("Social Media"));
    assert.ok(labelsFor("SlackIcon").includes("Productivity"));
    assert.ok(labelsFor("DisneyPlusIcon").includes("Streaming"));
    assert.ok(labelsFor("YahooIcon").includes("Browser"));
    assert.ok(labelsFor("GmailIcon").includes("Google"));
    assert.ok(labelsFor("GmailIcon").includes("Productivity"));
    assert.ok(labelsFor("ChromeIcon").includes("Browser"));
    assert.ok(labelsFor("ChromeIcon").includes("Google"));
  });
});
