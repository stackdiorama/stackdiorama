import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

const names = [
  "Combobox", "SearchField", "DatePicker", "MediaUpload", "ChatBox",
  "AiChatBox", "Messenger", "Carousel", "SortableList", "AvatarGroup",
  "NumberField", "TimePicker", "FileUpload", "RangeSlider", "ToggleGroup",
  "Banner", "TrackStyles", "Chart", "Calendar", "CodeHighlight", "List",
  "DescriptionList", "Popover",
];

const props = {
  Combobox: { label: "Genre", options: [{ value: "rock", label: "Rock" }] },
  SearchField: { label: "Search", placeholder: "Search tracks" },
  DatePicker: { label: "Release date" },
  MediaUpload: { label: "Cover" },
  ChatBox: { title: "Chat", messages: [{ id: "1", author: "Yui", text: "Hello" }] },
  AiChatBox: { title: "Assistant", messages: [{ id: "1", role: "assistant", text: "Hi" }] },
  Messenger: { conversations: [{ id: "1", name: "Yui", messages: [{ id: "m1", author: "Yui", text: "Hello" }] }] },
  Carousel: { slides: [{ id: "1", label: "One", content: "One" }, { id: "2", label: "Two", content: "Two" }] },
  SortableList: { items: [{ id: "1", title: "One" }, { id: "2", title: "Two" }] },
  AvatarGroup: { people: [{ name: "Yui" }, { name: "Ren" }, { name: "Sho" }], max: 2 },
  NumberField: { label: "Quantity", defaultValue: 2 },
  TimePicker: { label: "Time" },
  FileUpload: { label: "Audio" },
  RangeSlider: { label: "Price", defaultValue: [10, 80] },
  ToggleGroup: { label: "Filter", options: [{ value: "all", label: "All" }] },
  Banner: { title: "New release", description: "Out now" },
  TrackStyles: { tracks: [{ id: "1", title: "Kawaranai", artist: "ORU", duration: "3:34" }] },
  Chart: { title: "Plays", data: [{ label: "Mon", value: 12 }, { label: "Tue", value: 20 }] },
  Calendar: { value: new Date(2027, 0, 15) },
  CodeHighlight: { code: "const live = true;", language: "ts" },
  List: { items: [{ id: "1", title: "Kawaranai", description: "ORU" }] },
  DescriptionList: { items: [{ label: "Artist", value: "ORU" }] },
  Popover: { content: "Panel", children: "Open" },
};

describe("catalogue components", () => {
  for (const name of names) {
    it(`exports and renders ${name} from its own subpath file`, async () => {
      assert.ok(existsSync(new URL(`../dist/${name}.js`, import.meta.url)), name);
      assert.ok(existsSync(new URL(`../dist/${name}.d.ts`, import.meta.url)), name);
      const mod = await import(`../dist/${name}.js`);
      const html = renderToStaticMarkup(React.createElement(mod[name], props[name]));
      assert.ok(html.length > 20, `${name} rendered empty`);
    });
  }

  it("ships Tailwind v4 theme and entry", () => {
    const theme = readFileSync(new URL("../dist/theme.css", import.meta.url), "utf8");
    const entry = readFileSync(new URL("../dist/tailwind.css", import.meta.url), "utf8");
    const styles = readFileSync(new URL("../dist/styles.css", import.meta.url), "utf8");
    assert.match(theme, /@theme inline/);
    assert.match(theme, /--color-stackdiorama-coral/);
    assert.match(theme, /--text-stackdiorama-md/);
    assert.match(theme, /--spacing-stackdiorama-4/);
    assert.match(theme, /--spacing-stackdiorama-icon-md: var\(--stackdiorama-icon-md\)/);
    assert.match(theme, /--text-stackdiorama-md--line-height/);
    assert.match(theme, /@custom-variant dark/);
    assert.match(entry, /@import "tailwindcss"/);
    // The entry declares its TypeScript sources for Tailwind scanning.
    assert.match(entry, /@source "\.\/\*\*\/\*\.\{ts,tsx\}"/);
    // Component rules sit in the components layer so Tailwind
    // utilities passed through className override them.
    assert.match(styles, /@layer components\s*\{/);
  });
});
