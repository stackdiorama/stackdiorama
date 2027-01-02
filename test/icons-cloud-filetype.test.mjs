import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CloudIcon } from "../dist/Icons/CloudIcon.js";
import { CloudUploadIcon } from "../dist/Icons/CloudUploadIcon.js";
import { CloudDownloadIcon } from "../dist/Icons/CloudDownloadIcon.js";
import { CloudSyncIcon } from "../dist/Icons/CloudSyncIcon.js";
import { CloudCheckIcon } from "../dist/Icons/CloudCheckIcon.js";
import { CloudOffIcon } from "../dist/Icons/CloudOffIcon.js";
import { PdfIcon } from "../dist/Icons/PdfIcon.js";
import { MusicIcon } from "../dist/Icons/MusicIcon.js";
import * as icons from "../dist/Icons/index.js";

const render = (Component, props = {}) =>
  renderToStaticMarkup(React.createElement(Component, props));

describe("cloud icons", () => {
  it("renders the corrected cloud paths", () => {
    assert.match(render(CloudIcon), /M6\.8 18\.6h10\.6/);
    assert.match(render(CloudUploadIcon), /M9\.2 17\.2 12 14\.4l2\.8 2\.8/);
    assert.match(render(CloudDownloadIcon), /M9\.2 18\.2 12 21l2\.8-2\.8/);
    assert.match(render(CloudSyncIcon), /M8\.8 12\.4h5\.6/);
    assert.match(render(CloudSyncIcon), /M15\.2 16\.2H9\.6/);
    assert.match(render(CloudCheckIcon), /M9\.2 13\.8l2 2 3\.8-4/);
    assert.match(render(CloudOffIcon), /M4 4\.6 20 19\.4/);
  });
});

describe("file type icons", () => {
  it("exports real-logo file type icons per-file, no generic FileXxx set", () => {
    for (const name of [
      "FileIcon", "ArchiveIcon", "WordIcon", "PowerPointIcon", "ExcelIcon",
      "PdfIcon", "EpubIcon", "SevenZipIcon", "JsonIcon", "MarkdownIcon",
      "SvgIcon", "XmlIcon", "YamlIcon", "JpegIcon", "MidiIcon", "LaTeXIcon",
    ]) {
      assert.equal(typeof icons[name], "function", name);
    }
    for (const name of Object.keys(icons)) {
      assert.ok(name === "FileIcon" || !/^File[A-Z]/.test(name), name);
    }
  });

  it("renders mono by default and original colors on request", () => {
    const mono = render(PdfIcon);
    assert.match(mono, /currentColor/);
    assert.doesNotMatch(mono, /#ff2116/i);
    const original = render(PdfIcon, { variant: "original" });
    assert.match(original, /#ff2116/i);
    assert.match(render(MusicIcon, { variant: "original" }), /<svg/);
    assert.match(render(icons.JpegIcon, { variant: "original" }), /<svg/);
    assert.match(render(icons.FileIcon), /currentColor/);
  });
});
