import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import * as icons from "../dist/Icons/index.js";

const names = [
  "FlightIcon",
  "HotelIcon",
  "TrainIcon",
  "BusIcon",
  "ShipIcon",
  "CarIcon",
  "LuggageIcon",
  "BedIcon",
  "AnchorIcon",
  "SailboatIcon",
];

describe("travel icons", () => {
  it("exports every travel icon per file", async () => {
    for (const name of names) {
      assert.equal(typeof icons[name], "function", name);
      const mod = await import(`../dist/Icons/${name}.js`);
      assert.equal(typeof mod[name], "function", name);
      assert.ok(
        existsSync(new URL(`../dist/Icons/${name}.d.ts`, import.meta.url)),
        name,
      );
    }
  });
});
