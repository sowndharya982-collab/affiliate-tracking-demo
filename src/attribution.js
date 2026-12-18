const TRACKED_PARAMETERS = [
  "utm_source", "utm_medium", "utm_campaign", "utm_term",
  "utm_content", "affiliate_id", "click_id",
];
const REQUIRED_PARAMETERS = ["utm_source", "utm_medium", "utm_campaign"];
const EMPTY_ATTRIBUTION = Object.fromEntries(TRACKED_PARAMETERS.map((key) => [key, ""]));

function normalizeInput(input) {
  const value = String(input ?? "").trim();
  if (!value) throw new TypeError("Enter a landing-page URL or query string.");
  try {
    if (/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(value)) return new URL(value);
    if (value.startsWith("?")) return new URL(value, "https://example.invalid");
    if (value.includes("=") && !/[/?#]/.test(value)) return new URL(`?${value}`, "https://example.invalid");
    return new URL(`https://${value.replace(/^\/+/, "")}`);
  } catch {
    throw new TypeError("That does not look like a valid URL or query string.");
  }
}

export function parseAttribution(input) {
  let url;
  try {
    url = normalizeInput(input);
  } catch (error) {
    return { attribution: { ...EMPTY_ATTRIBUTION }, issues: [error.message], unknownParameters: [], valid: false };
  }

  const params = url.searchParams;
  const attribution = {};
  const issues = [];
  for (const key of TRACKED_PARAMETERS) {
    const values = params.getAll(key).map((value) => value.trim());
    attribution[key] = values[0] ?? "";
    if (values.length > 1) issues.push(`“${key}” appears ${values.length} times. Keep one value to avoid ambiguous attribution.`);
    if (values.length && values[0] === "") issues.push(`“${key}” is present but empty.`);
  }
  for (const key of REQUIRED_PARAMETERS) {
    if (!attribution[key]) issues.push(`Missing required parameter: ${key}.`);
  }
  const known = new Set(TRACKED_PARAMETERS);
  const unknownParameters = [...new Set([...params.keys()].filter((key) => !known.has(key)))];
  return {
    attribution,
    issues,
    unknownParameters,
    valid: REQUIRED_PARAMETERS.every((key) => Boolean(attribution[key])) &&
      !issues.some((issue) => issue.includes("appears") || issue.includes("present but empty")),
  };
}

export function buildConversionEvent(attribution, {
  eventId = "demo-event-001",
  occurredAt = "2026-01-01T00:00:00.000Z",
  conversionName = "demo_signup",
  ctaLocation = "demo_form",
} = {}) {
  return {
    event: "demo_conversion",
    event_id: String(eventId),
    occurred_at: String(occurredAt),
    conversion_name: String(conversionName),
    cta_location: String(ctaLocation),
    ...Object.fromEntries(TRACKED_PARAMETERS.map((key) => [key, String(attribution?.[key] ?? "")])),
  };
}

export function serializeEvent(event) {
  return JSON.stringify(event, null, 2);
}

export { REQUIRED_PARAMETERS, TRACKED_PARAMETERS };
