import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { iconCategories } from "../dist/Icons/categories.js";
import MultiDotSpinnerIcon from "../dist/Icons/MultiDotSpinnerIcon.js";
import WindowsLoadingIcon from "../dist/Icons/WindowsLoadingIcon.js";

const render = (name, props = {}) =>
  renderToStaticMarkup(React.createElement(icons[name], { size: 24, ...props }));

const SPINNERS = [
  "SpinnerIcon", "RingIcon", "ProgressSpinnerIcon", "DualRingIcon",
  "DotsIcon", "DotsBounceIcon", "BarsIcon", "WaveIcon", "PulseIcon",
  "OrbitIcon", "SkeletonIcon", "BufferingIcon", "MultiDotSpinnerIcon",
  "WindowsLoadingIcon", "AndroidMaterialSpinnerIcon", "IosSpinnerIcon",
  "CometSpinnerIcon", "HelixSpinnerIcon", "MorphSpinnerIcon",
  "RippleSpinnerIcon", "ChaseSpinnerIcon", "SwingSpinnerIcon",
  "FoldSpinnerIcon", "GridSpinnerIcon", "HeartSpinnerIcon",
  "StackdioSpinnerIcon", "EclipseSpinnerIcon", "InfinitySpinnerIcon",
  "TriangleSpinnerIcon", "SnakeSpinnerIcon", "DiamondSpinnerIcon",
  "BounceSpinnerIcon", "RadarSpinnerIcon", "PetalSpinnerIcon",
  "CubeSpinnerIcon",
];

describe("loading spinner icons", () => {
  it("ships every spinner per file with a real animation", () => {
    for (const name of SPINNERS) {
      assert.equal(typeof icons[name], "function", name);
      assert.match(render(name), /<animate/, name);
    }
    assert.equal(typeof MultiDotSpinnerIcon, "function");
    assert.equal(typeof WindowsLoadingIcon, "function");
  });

  it("rests still with animated={false} and honours reduced motion", () => {
    for (const name of SPINNERS) {
      assert.doesNotMatch(render(name, { animated: false }), /<animate/, name);
    }
    const hook = readFileSync("src/Icons/UseSpinnerMotion.ts", "utf8");
    assert.match(hook, /prefers-reduced-motion: reduce/);
    assert.match(hook, /addEventListener\("change"/);
  });

  it("keeps MultiDot a chasing-dots spinner, not a Windows name", () => {
    const html = render("MultiDotSpinnerIcon");
    assert.equal((html.match(/<circle/g) ?? []).length, 8);
    assert.match(html, /begin="-0\.125s"/);
    assert.equal(icons.WindowsSpinnerIcon, undefined);
  });

  it("grows and shrinks the Windows and Android arcs while rotating", () => {
    for (const name of ["WindowsLoadingIcon", "AndroidMaterialSpinnerIcon"]) {
      const html = render(name);
      assert.match(html, /attributeName="stroke-dasharray"/, name);
      assert.match(html, /animateTransform[^>]*type="rotate"/, name);
      assert.match(html, /calcMode="spline"/, name);
    }
    assert.match(render("WindowsLoadingIcon"), /values="3 50\.4;42 11\.4;3 50\.4"/);
    assert.equal(icons.MaterialCircularSpinnerIcon, icons.AndroidMaterialSpinnerIcon);
    assert.equal(icons.AndroidLoadingIcon, icons.AndroidMaterialSpinnerIcon);
  });

  it("fades twelve iOS spokes in sequence", () => {
    const html = render("IosSpinnerIcon");
    assert.equal((html.match(/<line/g) ?? []).length, 12);
    assert.match(html, /values="1;\.12"/);
    assert.equal(icons.IosLoadingIcon, icons.IosSpinnerIcon);
  });

  it("stacks the Stackdio layers in brand colours on original", () => {
    const original = render("StackdioSpinnerIcon", { variant: "original" });
    for (const color of ["#ff5a5f", "#ff8a47", "#ffc145"]) {
      assert.match(original, new RegExp(color));
    }
    assert.match(render("StackdioSpinnerIcon"), /currentColor/);
  });
});

describe("resolution plain text icons", () => {
  const LABELS = {
    Quality240pIcon: "240p", Quality360pIcon: "360p", Quality480pIcon: "480p",
    Quality720pIcon: "720p", Quality1080pIcon: "1080p", Quality1440pIcon: "1440p",
    Quality2KIcon: "2K", Quality4KIcon: "4K", Quality8KIcon: "8K",
    QualitySDIcon: "SD", QualityHDIcon: "HD", QualityFullHDIcon: "FullHD",
    QualityQHDIcon: "QHD", QualityUHDIcon: "UHD", QualityHDRIcon: "HDR",
    QualityHDR10Icon: "HDR10", QualityHDR10PlusIcon: "HDR10+",
    Quality3DIcon: "3D", Quality60FpsIcon: "60FPS", Quality120FpsIcon: "120FPS",
  };

  it("renders plain text only, one cap height, no badge or frame", () => {
    for (const [name, label] of Object.entries(LABELS)) {
      for (const variant of ["mono", "original"]) {
        const html = render(name, { variant });
        assert.match(html, new RegExp(`>${label.replace("+", "\\+")}<`), name);
        assert.match(html, /font-size="12\.5"/, name);
        assert.doesNotMatch(html, /<rect|<circle|<path/, `${name} ${variant}`);
      }
      assert.match(render(name), /fill="currentColor"/, name);
    }
  });

  it("widens the viewBox for long labels instead of shrinking type", () => {
    const wide = render("Quality120FpsIcon");
    const narrow = render("Quality4KIcon");
    const widthOf = (html) => Number(html.match(/width="([\d.]+)"/)[1]);
    assert.ok(widthOf(wide) > widthOf(narrow) * 2, wide);
    assert.match(wide, /height="24"/);
    assert.match(narrow, /height="24"/);
  });
});

describe("music platform icons", () => {
  const MUSIC = [
    "SpotifyIcon", "AppleMusicIcon", "YouTubeMusicIcon", "DistrokidIcon",
    "TunecoreIcon", "CdbabyIcon", "AmuseIcon", "LandrIcon", "QobuzIcon",
    "TidalIcon", "DeezerIcon", "SoundCloudIcon", "BandcampIcon",
    "AnghamiIcon", "BoomplayIcon", "FloIcon", "GaanaIcon",
    "JiosaavnIcon", "KkboxIcon", "MelonIcon",
  ];

  it("renders every music brand in mono currentColor and original colour", () => {
    for (const name of MUSIC) {
      assert.equal(typeof icons[name], "function", name);
      assert.match(render(name, { variant: "mono" }), /currentColor/, name);
      assert.match(render(name, { variant: "original" }), /#[0-9A-Fa-f]{6}/, name);
    }
  });

  it("uses official brand colours", () => {
    assert.match(render("SpotifyIcon", { variant: "original" }), /#1ED760/);
    assert.match(render("BandcampIcon", { variant: "original" }), /#408294/);
    assert.match(render("QobuzIcon", { variant: "original" }), /#E49B2E/);
    assert.match(render("AnghamiIcon", { variant: "original" }), /#945CFF/);
    assert.match(render("CdbabyIcon", { variant: "original" }), /#40BCD0/);
  });

  it("renders DistroKid big with a tight viewBox, not a thin strip", () => {
    const html = render("DistrokidIcon", { variant: "original" });
    assert.match(html, /viewBox="0 10\.2 24 3\.6"/);
    assert.match(html, /width="96"/);
    assert.match(html, /#231F20/);
    assert.equal(icons.DistroKidIcon, icons.DistrokidIcon);
  });

  it("draws streaming symbols in stroke, wordmarks as plain words", () => {
    for (const name of ["QobuzIcon", "AnghamiIcon", "BoomplayIcon", "FloIcon",
      "GaanaIcon", "JiosaavnIcon", "KkboxIcon", "MelonIcon"]) {
      assert.match(render(name), /stroke="currentColor"/, name);
      assert.doesNotMatch(render(name), /<text/, name);
    }
    for (const [name, label] of [["TunecoreIcon", "TuneCore"], ["CdbabyIcon", "cd baby"],
      ["AmuseIcon", "amuse"], ["LandrIcon", "LANDR"]]) {
      assert.match(render(name), new RegExp(`>${label}<`), name);
    }
    assert.equal(icons.TuneCoreIcon, icons.TunecoreIcon);
    assert.equal(icons.KKBoxIcon, icons.KkboxIcon);
    assert.equal(icons.JioSaavnIcon, icons.JiosaavnIcon);
  });
});

describe("slice categories", () => {
  it("lists spinners, resolution and music in more than one category", () => {
    const inCategory = (label, name) =>
      iconCategories.find((c) => c.label === label)?.icons.includes(name);
    for (const name of SPINNERS) assert.ok(inCategory("Loading / Spinner", name), name);
    assert.ok(inCategory("Operating System", "WindowsLoadingIcon"));
    assert.ok(inCategory("Operating System", "AndroidMaterialSpinnerIcon"));
    assert.ok(inCategory("Operating System", "IosSpinnerIcon"));
    assert.ok(inCategory("Resolution / Quality", "Quality4KIcon"));
    assert.ok(inCategory("Media / Storage", "Quality4KIcon"));
    assert.ok(inCategory("Music Platform", "SpotifyIcon"));
    assert.ok(inCategory("Brand", "SpotifyIcon"));
    assert.ok(inCategory("Brand", "QualityDolbyVisionIcon"));
  });
});
