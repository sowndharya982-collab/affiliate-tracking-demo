import test from "node:test";
import assert from "node:assert/strict";
import {
  buildConversionEvent,
  parseAttribution,
  REQUIRED_PARAMETERS,
  serializeEvent,
} from "../src/attribution.js";

test("parses known campaign parameters from a full URL", () => {
  const result = parseAttribution("https://shop.example/product?utm_source=Newsletter&utm_medium=email&utm_campaign=spring%20sale&affiliate_id=partner-7");
  assert.equal(result.attribution.utm_source, "Newsletter");
  assert.equal(result.attribution.utm_campaign, "spring sale");
  assert.equal(result.attribution.affiliate_id, "partner-7");
  assert.equal(result.valid, true);
  assert.deepEqual(result.issues, []);
});

test("accepts a query string with or without a leading question mark", () => {
  assert.equal(parseAttribution("?utm_source=s&utm_medium=m&utm_campaign=c").valid, true);
  assert.equal(parseAttribution("utm_source=s&utm_medium=m&utm_campaign=c").valid, true);
});

test("reports missing required values", () => {
  const result = parseAttribution("?utm_source=search");
  for (const parameter of REQUIRED_PARAMETERS.slice(1)) {
    assert.ok(result.issues.some((issue) => issue.includes(parameter)));
  }
  assert.equal(result.valid, false);
});

test("reports duplicate values and keeps the first for preview", () => {
  const result = parseAttribution("?utm_source=search&utm_source=social&utm_medium=cpc&utm_campaign=brand");
  assert.equal(result.attribution.utm_source, "search");
  assert.ok(result.issues.some((issue) => issue.includes("appears 2 times")));
  assert.equal(result.valid, false);
});

test("reports a parameter present with an empty value", () => {
  const result = parseAttribution("?utm_source=&utm_medium=cpc&utm_campaign=brand");
  assert.ok(result.issues.some((issue) => issue.includes("present but empty")));
  assert.equal(result.valid, false);
});

test("does not copy unknown query values into output", () => {
  const result = parseAttribution("?utm_source=s&utm_medium=m&utm_campaign=c&email=private%40example.com");
  assert.deepEqual(result.unknownParameters, ["email"]);
  assert.equal(JSON.stringify(result).includes("private@example.com"), false);
});

test("deduplicates unknown parameter names", () => {
  const result = parseAttribution("?utm_source=s&utm_medium=m&utm_campaign=c&token=one&token=two");
  assert.deepEqual(result.unknownParameters, ["token"]);
  assert.equal(JSON.stringify(result).includes("one"), false);
  assert.equal(JSON.stringify(result).includes("two"), false);
});

test("handles empty and malformed input without throwing", () => {
  assert.match(parseAttribution(" ").issues[0], /Enter a landing-page URL/);
  assert.match(parseAttribution("http://[").issues[0], /valid URL or query string/);
});

test("builds a deterministic event payload for tests", () => {
  const parsed = parseAttribution("?utm_source=search&utm_medium=cpc&utm_campaign=brand&click_id=abc123");
  const event = buildConversionEvent(parsed.attribution, {
    eventId: "test-1",
    occurredAt: "2026-05-01T10:00:00.000Z",
  });
  assert.equal(event.event, "demo_conversion");
  assert.equal(event.event_id, "test-1");
  assert.equal(event.utm_source, "search");
  assert.equal(event.click_id, "abc123");
});

test("serializes payload as readable JSON", () => {
  const event = buildConversionEvent({ utm_source: "social" }, { eventId: "stable" });
  assert.equal(serializeEvent(event), JSON.stringify(event, null, 2));
});
