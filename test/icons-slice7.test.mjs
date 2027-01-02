import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { iconCategories } from "../dist/Icons/categories.js";

const render = (Component, props = {}) =>
  renderToStaticMarkup(React.createElement(Component, props));

const languages = [
  "BallerinaIcon", "PrologIcon", "CobolIcon", "ApexIcon", "AplIcon",
  "AwkIcon", "IdrisIcon", "OdinIcon", "LuauIcon", "NushellIcon", "ZshIcon",
  "FishIcon", "VerilogIcon", "SystemVerilogIcon", "ZephirIcon",
];
const frameworks = [
  "PhalconIcon", "SymfonyIcon", "RailsIcon", "FlaskIcon", "FastApiIcon",
  "SpringIcon", "ActixIcon", "RocketIcon", "GinIcon", "EchoIcon", "FiberIcon",
  "ExpressIcon", "NestJsIcon", "FastifyIcon", "QuarkusIcon", "MicronautIcon",
  "YiiIcon", "CodeIgniterIcon", "CakePhpIcon", "SlimIcon", "LumenIcon",
  "WordPressIcon", "DrupalIcon", "JoomlaIcon", "MagentoIcon", "BootstrapIcon",
  "TailwindIcon", "GatsbyIcon", "PreactIcon", "KtorIcon", "VaporIcon",
  "PhoenixIcon", "FlutterIcon", "ReactNativeIcon", "ElectronIcon",
  "TauriIcon", "RollupIcon", "GradleIcon", "YarnIcon", "PnpmIcon", "BunIcon",
  "DenoIcon", "LiteSpeedIcon", "NginxIcon", "ApacheIcon",
];
const design = [
  "FigmaIcon", "PhotoshopIcon", "IllustratorIcon", "AdobeIcon", "SketchIcon",
  "CanvaIcon", "BlenderIcon", "UnityIcon", "UnrealIcon",
];
const fileTypes = [
  "WordIcon", "PowerPointIcon", "ExcelIcon", "PdfIcon", "EpubIcon",
  "SevenZipIcon", "JsonIcon", "MarkdownIcon", "SvgIcon", "XmlIcon",
  "YamlIcon", "JpegIcon", "MidiIcon", "LaTeXIcon", "ArchiveIcon", "FileIcon",
];

describe("slice 7 icons", () => {
  it("exports every new language, framework, design and file icon per-file", () => {
    for (const name of [...languages, ...frameworks, ...design, ...fileTypes]) {
      assert.equal(typeof icons[name], "function", name);
      assert.ok(existsSync(new URL(`../dist/Icons/${name}.d.ts`, import.meta.url)), name);
      const mono = render(icons[name], { size: 24 });
      const original = render(icons[name], { size: 24, variant: "original" });
      assert.match(mono, /currentColor/, name);
      assert.doesNotMatch(mono, /linearGradient|radialGradient/, name);
      for (const hex of mono.matchAll(/fill="(#[0-9A-Fa-f]{3,6})"/g)) {
        assert.ok(["#fff", "#000", "#ffffff", "#000000"].includes(hex[1].toLowerCase()),
          `${name} mono fill ${hex[1]}`);
      }
      assert.match(original, /(color:|fill="|stroke="|stop-color=")#[0-9A-Fa-f]{3,6}/, name);
      assert.notEqual(original, mono, name);
    }
  });

  it("keeps aliases pointing at the canonical icon", () => {
    assert.equal(icons.GolangIcon, icons.GoIcon);
    assert.equal(icons.CppIcon, icons.CPlusPlusIcon);
    assert.equal(icons.CPhalconIcon, icons.PhalconIcon);
    assert.equal(icons.AspNetIcon, icons.DotNetIcon);
    assert.equal(icons.FastAPIIcon, icons.FastApiIcon);
    assert.equal(icons.NestJSIcon, icons.NestJsIcon);
    assert.equal(icons.CakePHPIcon, icons.CakePhpIcon);
    assert.equal(icons.TailwindCssIcon, icons.TailwindIcon);
    assert.equal(icons.UnrealEngineIcon, icons.UnrealIcon);
    assert.equal(icons.SassIcon, icons.ScssIcon);
  });

  it("knocks white glyphs out of mono instead of rendering blobs", () => {
    for (const name of ["CSharpIcon", "CPlusPlusIcon", "CSS3Icon", "HTML5Icon",
      "LuaIcon", "PHPIcon", "PowerShellIcon", "VisualBasicIcon",
      "PhotoshopIcon", "IllustratorIcon", "WordIcon", "ExcelIcon"]) {
      assert.match(render(icons[name]), /<mask/, name);
    }
  });

  it("categorizes the slice across multiple categories", () => {
    const byLabel = new Map(iconCategories.map((c) => [c.label, c.icons]));
    for (const name of languages) assert.ok(byLabel.get("Programming Language").includes(name), name);
    for (const name of frameworks) {
      assert.ok(byLabel.get("Framework").includes(name) ||
        byLabel.get("Dev Tools").includes(name), name);
    }
    for (const name of design) assert.ok(byLabel.get("Design Tools").includes(name), name);
    for (const name of fileTypes) assert.ok(byLabel.get("File Type").includes(name), name);
    assert.ok(byLabel.get("Ecommerce").includes("MagentoIcon"));
    assert.ok(byLabel.get("Brand").includes("AdobeIcon"));
  });
});
