import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildSync } from "esbuild";

const root = new URL("../", import.meta.url);
const source = readFileSync(new URL("src/Table.tsx", root), "utf8");

// Bundle the single component so this audit does not depend on a full build.
const cacheDir = join(root.pathname, "node_modules", ".cache");
mkdirSync(cacheDir, { recursive: true });
const outfile = join(cacheDir, `stackdiorama-table-audit-${process.pid}.mjs`);
buildSync({
  entryPoints: [new URL("src/Table.tsx", root).pathname],
  bundle: true,
  format: "esm",
  platform: "node",
  external: ["react"],
  outfile,
  logLevel: "silent",
});
const { Table } = await import(pathToFileURL(outfile).href);
const columns = ["Name", "Score"];
const rows = [
  ["Ada", "9"],
  ["Grace", "10"],
];
const render = (props = {}, children) =>
  renderToStaticMarkup(React.createElement(Table, { columns, rows, ...props }, children));

describe("audit: Table events", () => {
  it("declares and wires onRowClick, onSort and onSelect", () => {
    for (const name of ["onRowClick", "onSort", "onSelect", "onSelectionChange", "onCellClick", "onHeaderClick", "onClick"]) {
      assert.match(source, new RegExp(`${name}\\?:`), name);
      assert.match(source, new RegExp(`${name}(\\?\\.)?\\(`), `${name} is never called`);
    }
    // Row activation is keyboard reachable, but keys from controls inside
    // the row must not trigger it.
    assert.match(source, /tabIndex=\{onRowClick \? 0 : undefined\}/);
    assert.match(source, /if \(event\.target !== event\.currentTarget\) return;/);
    // The checkbox cell never bubbles into a row click.
    assert.match(source, /onClick=\{\(event\) => event\.stopPropagation\(\)\}/);
    // Sort direction toggles on the active column and resets elsewhere.
    assert.match(source, /activeSortColumn === index && activeSortDirection === "asc" \? "desc" : "asc"/);
  });

  it("shows selection checkboxes when only onSelect is set, unless opted out", () => {
    const html = render({ onSelect: () => {} });
    assert.match(html, /aria-label="Select all rows"/);
    assert.match(html, /aria-label="Select row 1"/);
    assert.doesNotMatch(render({ onSelect: () => {}, selectable: false }), /Select row/);
    assert.doesNotMatch(render(), /Select row/);
  });

  it("renders sortable headers with aria-sort and selected row state", () => {
    const html = render({
      onSort: () => {},
      sortColumn: 1,
      sortDirection: "desc",
      selectable: true,
      selectedRows: [0],
      onRowClick: () => {},
    });
    assert.match(html, /stackdiorama-table__sort/);
    assert.match(html, /aria-sort="descending"/);
    assert.match(html, /aria-sort="none"/);
    assert.match(html, /stackdiorama-table__row cursor-pointer is-selected/);
    assert.match(html, /tabindex="0"/);
    // The selected tint sits on the cells so the stylesheet td hover rule
    // cannot paint over it.
    assert.match(html, /<td[^>]*style="[^"]*background:color-mix/);
    assert.match(html, /checked=""/);
  });
});

describe("audit: Table customization", () => {
  it("applies color, background, gradient, radius, className, style and attributes", () => {
    const html = render(
      {
        color: "#123456",
        background: "#abcdef",
        radius: 12,
        className: "custom-table",
        style: { marginTop: 4 },
        attributes: { id: "scores", "data-kind": "report", className: "from-attributes" },
        caption: "Scores",
        icon: React.createElement("span", null, "ICON"),
      },
      React.createElement("span", null, "EXTRA"),
    );
    assert.match(html, /id="scores"/);
    assert.match(html, /data-kind="report"/);
    assert.match(html, /custom-table/);
    assert.match(html, /from-attributes/);
    assert.match(html, /color:#123456/);
    assert.match(html, /background:#abcdef/);
    assert.match(html, /border-radius:12px/);
    assert.match(html, /margin-top:4px/);
    assert.match(html, /stackdiorama-table__icon/);
    assert.match(html, /ICON/);
    assert.match(html, /EXTRA/);
    assert.doesNotMatch(html, /linear-gradient/);

    const gradient = render({ gradient: true, gradientFrom: "#111111", gradientTo: "#222222" });
    assert.match(gradient, /linear-gradient\(135deg, #111111, #222222\)/);
    const solid = render({ gradient: false, background: "#333333" });
    assert.match(solid, /background:#333333/);
    assert.doesNotMatch(solid, /linear-gradient/);
    // An explicit style wins over the gradient and color props, including
    // in the caption and header that paint their own color.
    const styled = render({ gradient: true, color: "#123456", caption: "Scores", style: { background: "#654321", color: "#fedcba" } });
    assert.match(styled, /background:#654321/);
    assert.match(styled, /<caption[^>]*style="color:#fedcba"/);
    assert.match(styled, /<th[^>]*style="[^"]*color:#fedcba/);
  });

  it("renders variant and size modifiers with distinct metrics", () => {
    const plain = render();
    assert.match(plain, /stackdiorama-table-wrap--default/);
    assert.match(plain, /stackdiorama-table--md/);
    assert.doesNotMatch(plain, /border:1px solid/);
    assert.doesNotMatch(plain, /color-mix/);

    const striped = render({ variant: "striped" });
    assert.match(striped, /stackdiorama-table--striped/);
    assert.match(striped, /background:color-mix\(in srgb, currentColor 4%, transparent\)/);

    const bordered = render({ variant: "bordered", background: "#abcdef" });
    assert.match(bordered, /stackdiorama-table--bordered/);
    assert.match(bordered, /border:1px solid var\(--stackdiorama-border, #e4e7ec\)/);
    assert.match(bordered, /border-right:1px solid/);
    // A background prop still applies on the bordered variant.
    assert.match(bordered, /background:#abcdef/);

    const flat = render({ variant: "plain" });
    assert.match(flat, /stackdiorama-table--plain/);
    assert.match(flat, /border-bottom:0/);

    assert.match(render({ size: "sm" }), /stackdiorama-table--sm/);
    assert.match(render({ size: "sm" }), /font-size:0\.78125rem/);
    assert.match(render({ size: "sm" }), /padding:0\.5rem 0\.625rem/);
    assert.match(render({ size: "lg" }), /stackdiorama-table--lg/);
    assert.match(render({ size: "lg" }), /padding:1rem 0\.875rem/);
    assert.match(render({ density: "compact" }), /padding:0\.4375rem 0\.625rem/);
  });

  it("renders the empty placeholder, label and icon states", () => {
    const label = render({ rows: [] });
    assert.match(label, /stackdiorama-table__empty/);
    assert.match(label, /colSpan="2"/);
    assert.match(label, /No rows/);

    const placeholder = render({
      rows: [],
      selectable: true,
      emptyLabel: "IGNORED",
      emptyPlaceholder: React.createElement("span", null, "NOTHING-HERE"),
    });
    assert.match(placeholder, /NOTHING-HERE/);
    assert.doesNotMatch(placeholder, /IGNORED/);
    // The empty cell spans the checkbox column too, and select-all is off.
    assert.match(placeholder, /colSpan="3"/);
    assert.match(placeholder, /aria-label="Select all rows" disabled=""/);

    const icon = render({
      rows: [],
      emptyLabel: "Empty",
      emptyIcon: React.createElement("span", null, "EMPTY-ICON"),
    });
    assert.match(icon, /EMPTY-ICON/);
    assert.match(icon, /Empty/);
  });
});

describe("audit: Table internal sorting", () => {
  it("reorders rows itself when sortable without onSort, numeric-aware", () => {
    const html = render({ sortable: true, defaultSortColumn: 1, defaultSortDirection: "desc" });
    // Score 10 (Grace) must come before 9 (Ada): numeric, not lexical.
    assert.ok(html.indexOf("Grace") < html.indexOf("Ada"), html);
    const asc = render({ sortable: true, defaultSortColumn: 0 });
    assert.ok(asc.indexOf("Ada") < asc.indexOf("Grace"), asc);
  });

  it("leaves row order to the parent when onSort is set", () => {
    const html = render({ onSort: () => {}, sortColumn: 1, sortDirection: "desc" });
    assert.ok(html.indexOf("Ada") < html.indexOf("Grace"), html);
  });

  it("keeps original row indexes for selection while sorted", () => {
    const html = render({
      sortable: true,
      defaultSortColumn: 1,
      defaultSortDirection: "desc",
      selectable: true,
      selectedRows: [0],
    });
    // Ada (original index 0) is displayed second but stays selected.
    assert.ok(html.indexOf("Grace") < html.indexOf("Ada"), html);
    assert.match(html, /aria-label="Select row 1" checked=""/);
  });

  it("borders the checkbox column on the bordered variant", () => {
    const html = render({ variant: "bordered", selectable: true });
    assert.match(html, /<th[^>]*style="[^"]*border-right:1px solid/);
    assert.match(html, /<td[^>]*style="[^"]*border-right:1px solid/);
  });
});
