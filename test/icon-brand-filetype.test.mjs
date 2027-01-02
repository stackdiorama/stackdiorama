import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as Icons from "../dist/Icons/index.js";
import { iconCategories } from "../dist/Icons/categories.js";
import { fileTypeIcons, fileTypeIconFor } from "../dist/Icons/fileTypeIcons.js";

const render = (Component, props = {}) =>
  renderToStaticMarkup(React.createElement(Component, props));

describe("brand and file type icons", () => {
  it("keeps the Amazon counter open in original and mono", () => {
    for (const variant of ["original", "mono"]) {
      assert.match(render(Icons.AmazonIcon, { variant }), /fill-rule="evenodd"/);
      assert.match(render(Icons.AmazonIcon, { variant }), /clip-rule="evenodd"/);
    }
  });

  it("puts Alipay in Payment and new brands in Brand", () => {
    const payment = iconCategories.find((category) => category.label === "Payment");
    const brand = iconCategories.find((category) => category.label === "Brand");
    assert.ok(payment.icons.includes("AlipayIcon"));
    for (const name of ["StackdioIcon", "PentagonalIcon", "FlazIcon", "OracleIcon", "GoogleIcon", "NvidiaIcon"]) assert.ok(brand.icons.includes(name), name);
    assert.doesNotMatch(render(Icons.AlipayIcon, { variant: "original" }), /border:1px/);
  });

  it("covers every exported icon in categories", () => {
    const exported = Object.keys(Icons)
      .filter((name) => name.endsWith("Icon") && typeof Icons[name] === "function")
      .sort();
    const categorized = [...new Set(iconCategories.flatMap((category) => category.icons))].sort();
    assert.deepEqual(categorized, exported);
  });

  it("renders Pentagonal and Flaz original and mono artwork", () => {
    assert.match(render(Icons.PentagonalIcon, { variant: "original" }), /#3a6a7b/);
    assert.match(render(Icons.PentagonalIcon), /currentColor/);
    assert.match(render(Icons.FlazIcon, { variant: "original" }), /#fc5a0a/);
    assert.match(render(Icons.FlazIcon), /currentColor/);
    for (const name of ["ComposerIcon", "MavenIcon", "NpmIcon", "OracleIcon", "GroovyIcon", "WebAssemblyIcon", "GraphQLIcon", "DigitalOceanIcon", "LinodeIcon", "OvhIcon", "AkamaiIcon", "CPanelIcon", "DirectAdminIcon", "PleskIcon", "AwsEc2Icon", "AwsS3Icon", "AwsLambdaIcon", "AwsRdsIcon"]) {
      assert.equal(typeof Icons[name], "function", name);
      assert.match(render(Icons[name], { variant: "original" }), /(color:|fill="#)/);
    }
  });

  it("reuses brand icons in the file type mapping", () => {
    assert.equal(fileTypeIcons.css, Icons.CSS3Icon);
    assert.equal(fileTypeIcons.html, Icons.HTML5Icon);
    assert.equal(fileTypeIcons.js, Icons.JavaScriptIcon);
    assert.equal(fileTypeIcons.php, Icons.PHPIcon);
    assert.equal(fileTypeIcons.rs, Icons.RustIcon);
    assert.equal(fileTypeIcons.rust, Icons.RustIcon);
    assert.equal(fileTypeIcons.scss, Icons.ScssIcon);
    assert.equal(fileTypeIcons.less, Icons.LessIcon);
    assert.equal(fileTypeIcons["7z"], Icons.SevenZipIcon);
    for (const ext of ["zip", "rar", "tar", "gzip", "gz"]) {
      assert.equal(fileTypeIcons[ext], Icons.ArchiveIcon, ext);
    }
    assert.equal(fileTypeIcons.cpp, Icons.CPlusPlusIcon);
    assert.equal(fileTypeIcons["c++"], Icons.CPlusPlusIcon);
    assert.equal(fileTypeIcons["c#"], Icons.CSharpIcon);
    assert.equal(fileTypeIcons.sh, Icons.BashIcon);
    assert.equal(fileTypeIcons.golang, Icons.GoIcon);
    assert.equal(fileTypeIcons[".net"], Icons.DotNetIcon);
    assert.equal(fileTypeIcons.vb, Icons.VisualBasicIcon);
    assert.equal(fileTypeIcons.doc, Icons.WordIcon);
    assert.equal(fileTypeIcons.ppt, Icons.PowerPointIcon);
    assert.equal(fileTypeIcons.xls, Icons.ExcelIcon);
    assert.equal(fileTypeIcons.png, Icons.ImageIcon);
    assert.equal(fileTypeIcons.jpg, Icons.JpegIcon);
    assert.equal(fileTypeIcons.dll, Icons.FileIcon);
    assert.equal(fileTypeIconFor(".CSS"), Icons.CSS3Icon);
    assert.equal(fileTypeIconFor(".net"), Icons.DotNetIcon);
    assert.equal(fileTypeIconFor("unknown-format"), Icons.FileIcon);
  });

  it("renders real-logo file emblems, no generic FileXxx icons", () => {
    assert.match(render(Icons.PowerPointIcon, { variant: "original" }), /viewBox="60 78.75/);
    assert.match(render(Icons.WordIcon, { variant: "original" }), /#1657f4/);
    assert.match(render(Icons.SevenZipIcon, { variant: "original" }), /color:#000000/);
    assert.match(render(Icons.ArchiveIcon, { variant: "original" }), /#D6A15C/);
    assert.match(render(Icons.ImageIcon, { variant: "original" }), /#CCFBF1/);
    assert.equal(fileTypeIcons.epub, Icons.EpubIcon);
    assert.equal(fileTypeIcons.wav, Icons.MusicIcon);
    assert.equal(fileTypeIcons.mp3, Icons.MusicIcon);
    assert.equal(fileTypeIcons.mp4, Icons.VideoIcon);
    assert.match(render(Icons.EpubIcon, { variant: "original" }), /#86B918/);
    assert.match(render(Icons.PdfIcon, { variant: "original" }), /#ff2116/);
    for (const name of Object.keys(Icons)) {
      assert.ok(name === "FileIcon" || !/^File[A-Z]/.test(name), name);
    }
  });
});
