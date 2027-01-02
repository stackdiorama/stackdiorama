import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Messenger, MessengerChat } from "../dist/Messenger.js";

const conversations = [
  {
    id: "1",
    name: "Yui",
    unread: 2,
    messages: [
      { id: "m1", author: "Yui", text: "Hello" },
      { id: "m2", author: "You", text: "Hi", own: true },
    ],
  },
  { id: "2", name: "Ren", messages: [] },
];

function render(props = {}, children) {
  return renderToStaticMarkup(
    React.createElement(Messenger, { conversations, ...props }, children),
  );
}

describe("MessengerChat", () => {
  it("keeps the default size and panel, with MessengerChat as an alias", () => {
    const html = render();
    assert.match(html, /--stackdiorama-messenger-sidebar:18\.25rem/);
    assert.match(html, /--stackdiorama-messenger-min-height:35rem/);
    assert.doesNotMatch(html, /aria-label="Back"/);
    assert.equal(MessengerChat, Messenger);
  });

  it("applies gradient, gradientFrom/To and radius, showing through the panes", () => {
    const html = render({
      gradient: true,
      gradientFrom: "#111111",
      gradientTo: "#222222",
      radius: 4,
    });
    assert.match(html, /linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(html, /border-radius:4px/);
    assert.match(html, /bg-transparent/);
  });

  it("gradient={false} with a background is solid, including own bubbles", () => {
    const html = render({ gradient: false, background: "#333333" });
    assert.match(html, /background:#333333/);
    assert.match(html, /background:var\(--stackdiorama-coral\)/);
    assert.doesNotMatch(html, /style="background:linear-gradient/);
  });

  it("color accents own bubbles, send button, unread badge and active row", () => {
    const html = render({ color: "#445566" });
    assert.ok((html.match(/#445566/g) || []).length >= 3);
  });

  it("variant flat drops border and shadow; size scales sidebar and height", () => {
    const flat = render({ variant: "flat", size: "sm" });
    assert.match(flat, /\[border:none\]/);
    assert.doesNotMatch(flat, /box-shadow:var\(--stackdiorama-shadow\)/);
    assert.match(flat, /--stackdiorama-messenger-sidebar:15rem/);
    assert.match(flat, /--stackdiorama-messenger-min-height:27\.5rem/);
    const large = render({ size: "lg" });
    assert.match(large, /--stackdiorama-messenger-sidebar:21\.25rem/);
    assert.match(large, /--stackdiorama-messenger-min-height:42\.5rem/);
  });

  it("attributes reach the root and children span both columns", () => {
    const html = render(
      {
        attributes: {
          id: "msg-1",
          "data-testid": "messenger",
          "aria-label": "Inbox",
          className: "extra",
        },
      },
      "Child content",
    );
    assert.match(html, /id="msg-1"/);
    assert.match(html, /data-testid="messenger"/);
    assert.match(html, /aria-label="Inbox"/);
    assert.match(html, /extra/);
    assert.match(html, /col-span-full[^>]*>Child content/);
  });

  it("composer value is controllable and disabled disables composer actions", () => {
    assert.match(render({ value: "draft text" }), /draft text/);
    assert.match(render({ defaultValue: "preset" }), /preset/);
    const html = render({ disabled: true });
    for (const label of ["Attach photo", "Send a track", "Like"]) {
      assert.match(
        html,
        new RegExp(`aria-label="${label}"[^>]*disabled|disabled[^>]*aria-label="${label}"`),
        label,
      );
    }
  });

  it("onBack renders the back button with backLabel", () => {
    assert.match(render({ onBack() {}, backLabel: "Go back" }), /aria-label="Go back"/);
  });

  it("exposes and wires the full event set", () => {
    const source = readFileSync(new URL("../src/Messenger.tsx", import.meta.url), "utf8");
    for (const name of [
      "onConversationsChange", "onActiveChange", "onSend", "onSearchChange",
      "onNewMessage", "onVoiceCall", "onVideoCall", "onInfo", "onAttach",
      "onShareTrack", "onLike", "onBack", "onClick", "onValueChange", "onChange",
    ]) {
      assert.match(source, new RegExp(`${name}\\?:`), name);
    }
    assert.match(source, /onVoiceCall\?\.\(active\.id\)/);
    assert.match(source, /onLike\(active\.id\)/);
    assert.match(source, /attributes\?\.onClick\?\.\(event\)/);
    assert.match(source, /onValueChange\?\.\(next\)/);
    assert.match(source, /onChange\?\.\(next\)/);
  });
});
