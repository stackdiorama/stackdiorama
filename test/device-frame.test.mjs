import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as main from "../dist/index.js";
import { DeviceFrame } from "../dist/DeviceFrame.js";

const render = (props, children = "SCREEN") =>
  renderToStaticMarkup(React.createElement(DeviceFrame, props, children));

describe("DeviceFrame", () => {
  it("exports DeviceFrame and the Space device wrappers from the main entry", () => {
    for (const name of [
      "DeviceFrame",
      "DeviceFrameIPhone",
      "DeviceFrameAndroid",
      "MobileBrowserFrame",
      "DeviceFrameIMac",
      "DeviceFrameMacBook",
      "DeviceFrameThinkPad",
      "DeviceFrameIPad",
      "DeviceFrameTablet",
      "DeviceFrameWatch",
    ]) {
      assert.equal(typeof main[name], "function", name);
    }
  });

  it("renders an iPhone frame with island, status bar and home indicator", () => {
    const html = render({ variant: "iphone" });
    assert.match(html, /data-variant="iphone"/);
    assert.match(html, /stackdiorama-device__island/);
    assert.match(html, /9:41/);
    assert.match(html, /aspect-ratio:9 \/ 19\.1/);
    assert.match(html, /SCREEN/);
  });

  it("renders a Pixel frame with punch-hole camera and gesture bar", () => {
    const html = render({ variant: "pixel" });
    assert.match(html, /stackdiorama-device__punch/);
    assert.match(html, /aspect-ratio:9 \/ 19\.4/);
    assert.match(render({ variant: "android" }), /data-variant="android"/);
  });

  it("renders mobile browser chrome for Chrome, Safari, Firefox and Edge", () => {
    for (const browser of ["chrome", "safari", "firefox", "edge"]) {
      const html = render({ variant: "mobile-browser", browser, url: "stackdio.id/oru" });
      assert.match(html, new RegExp(`browser-bar--${browser}`), browser);
      assert.match(html, /stackdio\.id/, browser);
    }
    assert.match(render({ variant: "safari" }), /browser-bar--safari/);
    const wrapper = renderToStaticMarkup(
      React.createElement(main.MobileBrowserFrame, { browser: "firefox" }, "PAGE"),
    );
    assert.match(wrapper, /browser-bar--firefox/);
    assert.match(wrapper, /PAGE/);
  });

  it("renders iMac, MacBook Pro/Air, ThinkPad, iPad, tablet and watch frames", () => {
    assert.match(render({ variant: "imac" }), /stackdiorama-device__chin/);
    assert.match(render({ variant: "imac" }), /aspect-ratio:16 \/ 9\.4/);
    assert.match(render({ variant: "macbook-pro" }), /stackdiorama-device__notch/);
    assert.doesNotMatch(render({ variant: "macbook-air" }), /stackdiorama-device__notch/);
    assert.match(render({ variant: "thinkpad" }), /stackdiorama-device__trackpoint/);
    const ipad = render({ variant: "ipad", pencil: true, dock: true });
    assert.match(ipad, /stackdiorama-device__pencil/);
    assert.match(ipad, /stackdiorama-device__dock/);
    assert.match(ipad, /aspect-ratio:4 \/ 3/);
    assert.match(render({ variant: "tablet" }), /aspect-ratio:16 \/ 10/);
    const watch = render({
      variant: "watch",
      track: { title: "Kawaranai Rizumu", artist: "ORU" },
    }, null);
    assert.match(watch, /Kawaranai Rizumu/);
    assert.match(watch, /aria-label="Play"/);
  });

  it("is customizable: gradient, background, color, radius, width, attributes", () => {
    const gradient = render({
      variant: "iphone",
      gradient: true,
      gradientFrom: "#111111",
      gradientTo: "#222222",
      radius: 12,
      width: 320,
      className: "custom-frame",
      attributes: { "data-testid": "phone" },
    });
    assert.match(gradient, /linear-gradient\(150deg, #111111, #222222\)/);
    assert.match(gradient, /border-radius:12px/);
    assert.match(gradient, /width:320px/);
    assert.match(gradient, /custom-frame/);
    assert.match(gradient, /data-testid="phone"/);

    const solid = render({ variant: "pixel", gradient: false, background: "#333333" });
    assert.match(solid, /background:#333333/);
    assert.doesNotMatch(solid, /style="[^"]*linear-gradient/);

    const screen = render({
      variant: "tablet",
      screenBackground: "#444444",
      screenColor: "#eeeeee",
      showStatusBar: false,
      showIndicator: false,
    });
    assert.match(screen, /background:#444444/);
    assert.match(screen, /color:#eeeeee/);
    assert.doesNotMatch(screen, /stackdiorama-device__statusbar/);
  });

  it("wires root events, with explicit handlers winning over attributes", () => {
    const onClick = () => {};
    const onMouseEnter = () => {};
    const onKeyDown = () => {};
    const fromAttributes = () => {};
    const el = DeviceFrame({
      variant: "iphone",
      onClick,
      onMouseEnter,
      onKeyDown,
      attributes: { onClick: fromAttributes, onBlur: fromAttributes, className: "attr-class", style: { opacity: 0.5 } },
      className: "root-class",
      children: "SCREEN",
    });
    assert.equal(el.props.onClick, onClick);
    assert.equal(el.props.onMouseEnter, onMouseEnter);
    assert.equal(el.props.onKeyDown, onKeyDown);
    assert.equal(el.props.onBlur, fromAttributes);
    assert.match(el.props.className, /stackdiorama-device--iphone/);
    assert.match(el.props.className, /attr-class/);
    assert.match(el.props.className, /root-class/);
    assert.equal(el.props.style.opacity, 0.5);
  });

  it("wires browser back, forward, reload and firefox nav buttons", () => {
    const noop = () => {};
    const safari = render({ variant: "safari", onBack: noop, onForward: noop, onReload: noop });
    assert.match(safari, /aria-label="Back"/);
    assert.match(safari, /aria-label="Forward"/);
    assert.match(safari, /aria-label="Reload"/);
    assert.doesNotMatch(render({ variant: "safari" }), /aria-label="Forward"/);
    const chrome = render({ variant: "chrome", onBack: noop, onForward: noop, tabCount: 7, secure: false });
    assert.match(chrome, /aria-label="Back"/);
    assert.match(chrome, /aria-label="Forward"/);
    assert.match(chrome, />7</);
    const firefox = render({ variant: "firefox", onBack: noop, onForward: noop, onTabs: noop, onMenu: noop });
    assert.match(firefox, /stackdiorama-device__browser-nav/);
    assert.match(firefox, /aria-label="New tab"/);
    assert.doesNotMatch(
      render({ variant: "chrome", showBrowserBar: false }),
      /stackdiorama-device__browser-bar/,
    );
    const labeled = render({
      variant: "chrome",
      barBackground: "#101010",
      omniboxBackground: "#202020",
      labels: { tabs: "Open tabs", address: "Address bar" },
    });
    assert.match(labeled, /background:#101010/);
    assert.match(labeled, /background:#202020/);
    assert.match(labeled, /aria-label="Open tabs"/);
    assert.match(labeled, /aria-label="Address bar"/);
  });

  it("applies gradient via/angle, radius on desktop shells, size and watch width", () => {
    const gradient = render({
      variant: "macbook-pro",
      gradient: true,
      gradientFrom: "#111111",
      gradientVia: "#222222",
      gradientTo: "#333333",
      gradientAngle: 90,
      radius: 8,
      size: 700,
    });
    assert.match(gradient, /linear-gradient\(90deg, #111111, #222222, #333333\)/);
    assert.match(gradient, /border-radius:8px/);
    assert.match(gradient, /width:700px/);
    assert.match(render({ variant: "imac", radius: 6 }), /border-radius:6px/);
    const watch = render({ variant: "watch", width: 220 }, "FACE");
    assert.match(watch, /width:220px/);
    assert.match(watch, /width:100%/);
  });

  it("DeviceFrameIPad: customizable props, size, children, attributes, events", () => {
    const renderIpad = (props, children = "IPAD-CHILD") =>
      renderToStaticMarkup(React.createElement(main.DeviceFrameIPad, props, children));

    const fallback = renderIpad({});
    assert.match(fallback, /data-variant="ipad"/);
    assert.match(fallback, /width:min\(640px, 100%\)/);
    assert.match(fallback, /border-radius:4\.1cqw/);
    assert.match(fallback, /border-radius:2\.7cqw/);
    assert.match(fallback, /aspect-ratio:4 \/ 3/);
    assert.match(fallback, /IPAD-CHILD/);

    const gradient = renderIpad({
      gradient: true,
      gradientFrom: "#111111",
      gradientTo: "#222222",
      color: "#abcdef",
      radius: 12,
      size: 480,
      pencil: true,
      dock: true,
      attributes: { "data-testid": "ipad-frame", id: "ipad-1" },
    });
    assert.match(gradient, /linear-gradient\(150deg, #111111, #222222\)/);
    assert.match(gradient, /color:#abcdef/);
    assert.match(gradient, /width:480px/);
    assert.ok((gradient.match(/border-radius:12px/g) ?? []).length >= 2, "shell and screen radius");
    assert.match(gradient, /stackdiorama-device__pencil/);
    assert.match(gradient, /stackdiorama-device__dock/);
    assert.match(gradient, /data-testid="ipad-frame"/);
    assert.match(gradient, /id="ipad-1"/);

    const solid = renderIpad({ gradient: false, background: "#333333", width: 500, size: 480 });
    assert.match(solid, /background:#333333/);
    assert.match(solid, /width:500px/);
    assert.doesNotMatch(solid, /linear-gradient/);

    const onClick = () => {};
    const onMouseEnter = () => {};
    const root = DeviceFrame({ variant: "ipad", onClick, onMouseEnter });
    assert.equal(root.props.onClick, onClick);
    assert.equal(root.props.onMouseEnter, onMouseEnter);
    const fromAttributes = DeviceFrame({ variant: "ipad", attributes: { onClick } });
    assert.equal(fromAttributes.props.onClick, onClick);
  });

  it("iMac: radius, chin/stand background, solid mode, brand mark, events", () => {
    const renderImac = (props) =>
      renderToStaticMarkup(React.createElement(main.DeviceFrameIMac, props, "IMAC-SCREEN"));

    const fallback = renderImac({});
    assert.match(fallback, /data-variant="imac"/);
    assert.match(fallback, /width:min\(840px, 100%\)/);
    assert.match(fallback, /border-radius:1\.9cqw 1\.9cqw 0 0/);
    assert.match(fallback, /border-radius:0 0 1\.9cqw 1\.9cqw/);
    assert.match(fallback, /stackdiorama-device__chin/);
    assert.match(fallback, /stackdiorama-device__stand/);
    assert.match(fallback, /viewBox="0 0 712 828"/);
    assert.match(fallback, /IMAC-SCREEN/);

    const custom = renderImac({
      radius: 12,
      chinBackground: "#111111",
      standBackground: "#222222",
      showBrandMark: false,
      screenBackground: "#333333",
      screenColor: "#eeeeee",
      aspectRatio: "16 / 10",
      width: 720,
      attributes: { "data-testid": "imac-frame" },
    });
    assert.match(custom, /border-radius:12px 12px 0 0/);
    assert.match(custom, /border-radius:0 0 12px 12px/);
    assert.match(custom, /background:#111111/);
    assert.ok((custom.match(/background:#222222/g) ?? []).length >= 2, "neck and foot");
    assert.doesNotMatch(custom, /viewBox="0 0 712 828"/);
    assert.match(custom, /background:#333333/);
    assert.match(custom, /color:#eeeeee/);
    assert.match(custom, /aspect-ratio:16 \/ 10/);
    assert.match(custom, /width:720px/);
    assert.match(custom, /data-testid="imac-frame"/);

    const solid = renderImac({ gradient: false, background: "#444444" });
    assert.match(solid, /background:#444444/);
    assert.doesNotMatch(solid, /linear-gradient/);

    const onClick = () => {};
    const onMouseEnter = () => {};
    const root = DeviceFrame({ variant: "imac", onClick, onMouseEnter });
    assert.equal(root.props.onClick, onClick);
    assert.equal(root.props.onMouseEnter, onMouseEnter);
    const fromAttributes = DeviceFrame({ variant: "imac", attributes: { onClick } });
    assert.equal(fromAttributes.props.onClick, onClick);
  });

  it("DeviceFrameMacBook: shell customization, radius and click cursor", () => {
    const macbook = (props) =>
      renderToStaticMarkup(React.createElement(main.DeviceFrameMacBook, props, "SCREEN"));

    // Default two-tone shell is unchanged and not clickable.
    const plain = macbook({});
    assert.match(plain, /stackdiorama-device--macbook-pro/);
    assert.match(plain, /background:#101318/);
    assert.match(plain, /linear-gradient\(180deg,#3a4049,#23272f\)/);
    assert.doesNotMatch(plain, /cursor:pointer/);

    // Background colors lid, notch and deck; radius reaches the deck too.
    const solid = macbook({ background: "#123456", radius: 7 });
    assert.ok((solid.match(/background:#123456/g) ?? []).length >= 3, solid);
    assert.doesNotMatch(solid, /#101318/);
    assert.doesNotMatch(solid, /#3a4049/);
    assert.match(solid, /border-radius:\.6cqw \.6cqw 7px 7px/);

    // gradient:false forces a solid shell with no gradient anywhere.
    const flat = macbook({ variant: "air", gradient: false, background: "#333333" });
    assert.match(flat, /stackdiorama-device--macbook-air/);
    assert.doesNotMatch(flat, /linear-gradient/);

    // Gradient colors lid and deck, not just the lid.
    const gradient = macbook({
      variant: "air",
      gradient: true,
      gradientFrom: "#111111",
      gradientTo: "#222222",
    });
    assert.ok(
      (gradient.match(/linear-gradient\(150deg, #111111, #222222\)/g) ?? []).length >= 2,
      gradient,
    );

    // Root events reach the frame; onClick gets a pointer cursor unless
    // an explicit cursor wins.
    const onClick = () => {};
    const onMouseEnter = () => {};
    const root = main.DeviceFrameMacBook({ onClick, onMouseEnter });
    assert.equal(root.props.onClick, onClick);
    assert.equal(root.props.onMouseEnter, onMouseEnter);
    assert.match(macbook({ onClick }), /cursor:pointer/);
    const grab = macbook({ onClick, style: { cursor: "grab" } });
    assert.match(grab, /cursor:grab/);
    assert.doesNotMatch(grab, /cursor:pointer/);
  });

  it("tablet and watch are customizable with working events", () => {
    const tablet = renderToStaticMarkup(
      React.createElement(
        main.DeviceFrameTablet,
        {
          gradient: true,
          gradientFrom: "#111111",
          gradientTo: "#222222",
          color: "#eeeeee",
          radius: 20,
          size: 480,
          onClick: () => {},
          attributes: { "data-testid": "tablet" },
        },
        "TABLET",
      ),
    );
    assert.match(tablet, /data-variant="tablet"/);
    assert.match(tablet, /linear-gradient\(150deg, #111111, #222222\)/);
    assert.match(tablet, /width:480px/);
    assert.match(tablet, /border-radius:20px/);
    assert.match(tablet, /border-radius:10px/);
    assert.match(tablet, /cursor:pointer/);
    assert.match(tablet, /data-testid="tablet"/);
    assert.match(tablet, /TABLET/);

    const solidTablet = render({
      variant: "tablet",
      gradient: false,
      background: "#333333",
    });
    assert.match(solidTablet, /background:#333333/);
    assert.doesNotMatch(solidTablet, /style="[^"]*linear-gradient/);

    // Docs shorthand: title/artist/artwork without a track object.
    const watch = renderToStaticMarkup(
      React.createElement(main.DeviceFrameWatch, {
        title: "Kawaranai Rizumu",
        artist: "ORU",
        artwork: "art.webp",
        onPlay: () => {},
      }),
    );
    assert.match(watch, /data-variant="watch"/);
    assert.match(watch, /Kawaranai Rizumu/);
    assert.match(watch, /ORU/);
    assert.match(watch, /stackdiorama-device__artwork/);
    assert.match(watch, /src="art\.webp"/);
    assert.match(watch, /aria-label="Play"/);
    assert.doesNotMatch(watch, /tabindex="-1"/);

    const solidWatch = render(
      {
        variant: "watch",
        gradient: false,
        background: "#333333",
        radius: 20,
        size: 240,
        track: { title: "Song", artist: "Artist" },
        playing: true,
        onPause: () => {},
      },
      null,
    );
    assert.match(solidWatch, /background:#333333/);
    assert.doesNotMatch(solidWatch, /var\(--stackdiorama-coral\),var\(--stackdiorama-orange\)/);
    assert.match(solidWatch, /width:240px/);
    assert.match(solidWatch, /border-radius:20px/);
    assert.match(solidWatch, /border-radius:12px/);
    assert.match(solidWatch, /aria-label="Pause"/);
    assert.doesNotMatch(solidWatch, /tabindex="-1"/);

    const noBand = render({ variant: "watch", showBand: false }, "FACE");
    assert.doesNotMatch(noBand, /stackdiorama-device__band/);
    assert.match(noBand, /FACE/);
  });

  it("MobileBrowserFrame: address, new tab, safari menu, edge tabs, indicator", () => {
    const noop = () => {};
    const address = render({
      variant: "mobile-browser",
      browser: "chrome",
      url: "stackdio.id/oru",
      onAddressClick: noop,
    });
    assert.match(address, /<button[^>]*aria-label="Address: stackdio\.id\/oru"/);
    assert.doesNotMatch(render({ variant: "chrome" }), /aria-label="Address:/);
    const firefox = render({
      variant: "firefox",
      onNewTab: noop,
      barBackground: "#101010",
      showIndicator: true,
    });
    assert.match(firefox, /aria-label="New tab"/);
    assert.ok((firefox.match(/background:#101010/g) ?? []).length >= 2, "top and bottom bar");
    assert.match(render({ variant: "safari", onMenu: noop }), /aria-label="Safari menu"/);
    assert.doesNotMatch(render({ variant: "safari" }), /aria-label="Safari menu"/);
    const edge = render({ variant: "edge", onTabs: noop, tabCount: 5 });
    assert.match(edge, /aria-label="Tabs"/);
    assert.match(edge, />5</);
    assert.doesNotMatch(render({ variant: "edge" }), /aria-label="Tabs"/);
  });

  it("watch artist-only and handler-only faces keep the play button; labels apply", () => {
    const artistOnly = render(
      { variant: "watch", artist: "ORU", onPlay: () => {}, labels: { play: "Play track" } },
      null,
    );
    assert.match(artistOnly, /ORU/);
    assert.match(artistOnly, /aria-label="Play track"/);
    const handlerOnly = render(
      { variant: "watch", playing: true, onPause: () => {}, labels: { pause: "Pause track" } },
      null,
    );
    assert.match(handlerOnly, /aria-label="Pause track"/);
    const iphone = render({
      variant: "iphone",
      onIslandClick: () => {},
      onVolumeUpClick: () => {},
      labels: { island: "Island", volumeUp: "Louder" },
    });
    assert.match(iphone, /aria-label="Island"/);
    assert.match(iphone, /aria-label="Louder"/);
  });

  it("mobile-browser and watch screen radius follow the shell radius", () => {
    assert.match(render({ variant: "chrome", radius: 20 }), /border-radius:11px/);
    assert.match(render({ variant: "chrome", radius: "2rem" }), /border-radius:calc\(2rem - 9px\)/);
    assert.match(render({ variant: "watch", radius: "3rem" }, "FACE"), /border-radius:calc\(3rem - 8px\)/);
  });

  it("root onClick gets a pointer cursor on every variant", () => {
    assert.match(render({ variant: "iphone", onClick: () => {} }), /cursor:pointer/);
    assert.doesNotMatch(render({ variant: "iphone" }), /cursor:pointer/);
    const grab = render({ variant: "iphone", onClick: () => {}, style: { cursor: "grab" } });
    assert.match(grab, /cursor:grab/);
    assert.doesNotMatch(grab, /cursor:pointer/);
  });
});
