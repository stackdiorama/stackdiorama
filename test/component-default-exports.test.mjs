import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const componentFiles = readdirSync(join(root, "src"))
  .filter((file) => file.endsWith(".tsx"))
  .map((file) => file.slice(0, -4))
  .sort();

describe("component exports", () => {
  it("gives every component file a default export", async () => {
    assert.ok(componentFiles.length > 90);
    for (const name of componentFiles) {
      const module = await import(
        pathToFileURL(join(root, "dist", `${name}.js`)).href
      );
      assert.ok(module.default, `${name} has no default export`);
      const namedName = name === "Notifications" ? "NotificationBell" : name;
      assert.equal(
        module.default,
        module[namedName],
        `${name} default export must match its named export`,
      );
    }
  });

  it("keeps named component imports on the package root", async () => {
    const main = await import("../dist/index.js");
    for (const name of componentFiles) {
      if (name === "CodeEditor" || name === "Icon") continue;
      const namedName = name === "Notifications" ? "NotificationBell" : name;
      assert.ok(main[namedName], `${namedName} is missing from the root export`);
    }
  });
});
