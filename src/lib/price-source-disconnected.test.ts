import { test } from "node:test";
import assert from "node:assert/strict";
import { disconnectedPriceResponse } from "./price-source-disconnected";

test("disconnected price source returns unavailable without contacting the provider", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = (() => {
    calls++;
    throw new Error("The disconnected provider must not be contacted");
  }) as typeof fetch;
  try {
    const response = disconnectedPriceResponse();
    assert.equal(response.status, 503);
    const payload = await response.json();
    assert.equal(payload.disconnected, true);
    assert.equal(payload.ok, false);
    assert.deepEqual(payload.products, []);
    assert.equal(calls, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});