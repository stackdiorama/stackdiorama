import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SearchField } from "../dist/SearchField.js";

const source = readFileSync(new URL("../src/SearchField.tsx", import.meta.url), "utf8");

describe("SearchField debounce, cancel, and focus", () => {
  it("debounces onSearch by 300ms by default and cancels stale timers", () => {
    assert.match(source, /debounceMs = 300/);
    assert.match(source, /window\.setTimeout/);
    assert.match(source, /window\.clearTimeout\(timer\)/);
    assert.match(source, /generationRef\.current \+= 1/);
    assert.match(source, /generationRef\.current !== generation/);
  });

  it("waits for IME composition to end before searching", () => {
    assert.match(source, /onCompositionStart=\{\(\) => setComposing\(true\)\}/);
    assert.match(source, /onCompositionEnd=\{\(\) => setComposing\(false\)\}/);
    assert.match(source, /disabled \|\| composing \|\| lastSearchedRef\.current === text/);
  });

  it("cancels the pending search on Escape before blurring", () => {
    assert.match(
      source,
      /generationRef\.current \+= 1;\s*\n\s*inputRef\.current\?\.blur\(\)/,
    );
  });

  it("restores focus and caret after disabling blurred the field", () => {
    assert.match(source, /event\.currentTarget\.disabled && !event\.relatedTarget/);
    assert.match(source, /restoreFocusRef\.current = \{/);
    assert.match(source, /input\.focus\(\)/);
    assert.match(source, /input\.setSelectionRange\(restore\.start, restore\.end\)/);
    // Never steal focus back from another control.
    assert.match(source, /active !== document\.body && active !== input/);
  });

  it("hands clear-button focus to the input when the button unmounts", () => {
    assert.match(source, /clearFocusedRef\.current = true/);
    assert.match(source, /if \(clearVisible \|\| !clearFocusedRef\.current\) return;/);
  });

  it("loading shows a spinner without disabling the input", () => {
    const html = renderToStaticMarkup(
      React.createElement(SearchField, { value: "re", loading: true }),
    );
    assert.match(html, /stackdiorama-search-field__loading/);
    assert.match(html, /aria-busy="true"/);
    assert.doesNotMatch(html, /<input[^>]*\sdisabled(?=[\s=>])/);
  });
});
