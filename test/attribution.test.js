import test from "node:test";
import assert from "node:assert/strict";

import {
  buildConversionEvent,
  parseAttribution,
  REQUIRED_PARAMETERS,
} from "../src/attribution.js";

test("parses known campaign parameters from a full URL", () => {
  const result = parseAttribution(
    "https://shop.example/product?utm_source=Newsletter&utm_medium=email&utm_campaign=spring%20sale&affiliate_id=partner-7",
  );

  assert.equal(result.attribution.utm_source, "Newsletter");
  assert.equal(result.attribution.utm_medium, "email");
  assert.equal(result.attribution.utm_campaign, "spring sale");
  assert.equal(result.attribution.affiliate_id, "partner-7");
  assert.deepEqual(result.issues, []);
});

test("accepts a query string without a host", () => {
  const result = parseAttribution(
    "?utm_source=search&utm_medium=cpc&utm_campaign=brand",
  );

  assert.equal(result.attribution.utm_source, "search");
  assert.equal(result.issues.length, 0);
});

test("reports missing required values", () => {
  const result = parseAttribution("?utm_source=search");

  for (const parameter of REQUIRED_PARAMETERS.slice(1)) {
    assert.ok(result.issues.some((issue) => issue.includes(parameter)));
  }
});

test("reports duplicate values and uses the first value for preview", () => {
  const result = parseAttribution(
    "?utm_source=search&utm_source=social&utm_medium=cpc&utm_campaign=brand",
  );

  assert.equal(result.attribution.utm_source, "search");
  assert.ok(result.issues.some((issue) => issue.includes("appears 2 times")));
});

test("does not copy unknown query parameter values into the result", () => {
  const result = parseAttribution(
    "?utm_source=search&utm_medium=cpc&utm_campaign=brand&email=private%40example.com",
  );

  assert.deepEqual(result.unknownParameters, ["email"]);
  assert.equal(JSON.stringify(result).includes("private@example.com"), false);
});

test("returns a useful issue for empty input", () => {
  const result = parseAttribution(" ");

  assert.ok(result.issues[0].includes("Enter a landing-page URL"));
});

test("builds a deterministic local event payload", () => {
  const parsed = parseAttribution(
    "?utm_source=search&utm_medium=cpc&utm_campaign=brand&click_id=abc123",
  );
  const event = buildConversionEvent(parsed.attribution, {
    eventId: "test-1",
    occurredAt: "2026-05-01T10:00:00.000Z",
  });

  assert.equal(event.event, "demo_conversion");
  assert.equal(event.event_id, "test-1");
  assert.equal(event.utm_source, "search");
  assert.equal(event.click_id, "abc123");
  assert.equal(event.conversion_name, "demo_signup");
});
