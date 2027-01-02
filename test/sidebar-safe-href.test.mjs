import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DashboardShell } from "../dist/DashboardShell.js";
import { Sidebar } from "../dist/Sidebar.js";

const blocked = [
  "javascript:alert(1)",
  " JaVaScRiPt:alert(1)",
  "\u0001javascript:alert(1)",
  "java\tscript:alert(1)",
  "vbscript:msgbox(1)",
  "data:text/html,<script>alert(1)</script>",
];

describe("Sidebar and DashboardShell link safety", () => {
  it("renders no href for script-bearing schemes in Sidebar links", () => {
    const html = renderToStaticMarkup(
      React.createElement(Sidebar, {
        home: { label: "Home", href: blocked[0] },
        quickLinks: [{ label: "Quick", href: blocked[5] }],
        categories: [
          {
            label: "Category",
            href: blocked[1],
            defaultOpen: true,
            items: [
              ...blocked.map((href, index) => ({
                label: `Blocked ${index}`,
                href,
              })),
              { label: "Safe", href: "/safe/" },
              { label: "External", href: "https://example.com/docs" },
              { label: "Mail", href: "mailto:team@example.com" },
            ],
          },
        ],
      }),
    );
    assert.doesNotMatch(html, /href="[^"]*(javascript|vbscript|data):/i);
    assert.match(html, /href="\/safe\/"/);
    assert.match(html, /href="https:\/\/example\.com\/docs"/);
    assert.match(html, /href="mailto:team@example\.com"/);
    // A blocked category href falls back to the expand/collapse toggle.
    assert.match(html, /<button[^>]*aria-expanded="true"[^>]*>/);
    assert.match(html, /Blocked 0/);
  });

  it("renders no href for blocked or disabled DashboardShell items", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        DashboardShell,
        {
          nav: [
            { label: "Blocked", href: blocked[2] },
            { label: "Data", href: blocked[5] },
            { label: "Locked", href: "/locked/", disabled: true },
            { label: "Safe", href: "/safe/" },
          ],
        },
        "Content",
      ),
    );
    assert.doesNotMatch(html, /href="[^"]*(javascript|vbscript|data):/i);
    assert.doesNotMatch(html, /href="\/locked\/"/);
    assert.match(html, /href="\/safe\/"/);
    assert.match(html, /aria-disabled="true"/);
  });
});
