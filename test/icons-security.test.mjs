import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { FingerprintIcon } from "../dist/Icons/FingerprintIcon.js";

const NAMES = [
  "ShieldIcon", "ShieldAlertIcon", "ShieldOffIcon", "LockIcon",
  "LockOpenIcon", "KeyIcon", "FingerprintIcon", "FaceIdIcon",
  "PasskeyIcon", "PasswordIcon", "TwoFactorIcon", "EyeIcon",
  "EyeOffIcon", "BadgeCheckIcon", "IdCardIcon", "QrCodeIcon",
  "ScanIcon", "VaultIcon", "FirewallIcon", "IncognitoIcon",
];

describe("security icons", () => {
  it("ships per-file security icons with consistent stroke svg", () => {
    for (const name of NAMES) {
      assert.equal(typeof icons[name], "function", name);
      const html = renderToStaticMarkup(
        React.createElement(icons[name], { size: 24 }),
      );
      assert.match(html, /viewBox="0 0 24 24"/, name);
      assert.match(html, /stroke="currentColor"/, name);
      assert.match(html, /stroke-width="2"/, name);
    }
    const fingerprint = renderToStaticMarkup(
      React.createElement(FingerprintIcon, { size: 24 }),
    );
    assert.match(fingerprint, /<path/);
  });
});
