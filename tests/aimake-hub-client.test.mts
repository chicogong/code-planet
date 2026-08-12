import assert from "node:assert/strict";
import test from "node:test";

import { getAimakeHubOrigin, getHubSchemaVersion, isExpectedHubResponse, isTrustedHubEvent } from "../src/lib/aimake-hub-client.ts";

test("Code uses exact Hub origin and versioned backpack contract", () => {
  assert.equal(getAimakeHubOrigin("production"), "https://hub.aimake.cc");
  assert.equal(getHubSchemaVersion("aimake_backpack"), "aimake.backpack.v1");
  assert.throws(() => getHubSchemaVersion("payment"), /Unsupported/);
  assert.equal(isExpectedHubResponse({}, "aimake_backpack", "aimake.backpack.v1"), true);
  assert.equal(isExpectedHubResponse({ key: "identity" }, "aimake_backpack", "aimake.backpack.v1"), false);
});

test("Hub replies require the exact origin and iframe window", () => {
  const hubWindow = {} as Window;
  assert.equal(isTrustedHubEvent({ origin: "https://hub.aimake.cc", source: hubWindow }, "https://hub.aimake.cc", hubWindow), true);
  assert.equal(isTrustedHubEvent({ origin: "https://hub.aimake.cc.evil.example", source: hubWindow }, "https://hub.aimake.cc", hubWindow), false);
  assert.equal(isTrustedHubEvent({ origin: "https://hub.aimake.cc", source: {} as Window }, "https://hub.aimake.cc", hubWindow), false);
});
