const TRACKED_PARAMETERS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "affiliate_id",
  "click_id",
];

const REQUIRED_PARAMETERS = ["utm_source", "utm_medium", "utm_campaign"];

const EMPTY_ATTRIBUTION = Object.fromEntries(
  TRACKED_PARAMETERS.map((parameter) => [parameter, ""]),
);

/**
 * Parse campaign parameters from a URL or query string.
 *
 * Only known attribution keys are returned. Unknown parameter names are
 * reported for QA, but their values are deliberately not copied into output.
 *
 * @param {string} input URL or query string to inspect.
 * @returns {{ attribution: Record<string, string>, issues: string[], unknownParameters: string[] }}
 */
export function parseAttribution(input) {
  const value = String(input ?? "").trim();

  if (!value) {
    return {
      attribution: { ...EMPTY_ATTRIBUTION },
      issues: ["Enter a landing-page URL or query string."],
      unknownParameters: [],
    };
  }

  let url;

  try {
    if (/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(value)) {
      url = new URL(value);
    } else if (value.startsWith("?")) {
      url = new URL(value, "https://example.invalid");
    } else if (value.includes("=") && !/[/?#]/.test(value)) {
      url = new URL(`?${value}`, "https://example.invalid");
    } else {
      url = new URL(`https://${value.replace(/^\/+/, "")}`);
    }
  } catch {
    return {
      attribution: { ...EMPTY_ATTRIBUTION },
      issues: ["That does not look like a valid URL or query string."],
      unknownParameters: [],
    };
  }

  const params = url.searchParams;
  const attribution = {};
  const issues = [];

  for (const parameter of TRACKED_PARAMETERS) {
    const values = params.getAll(parameter).map((item) => item.trim());
    attribution[parameter] = values[0] ?? "";

    if (values.length > 1) {
      issues.push(`“${parameter}” appears ${values.length} times. Keep one value to avoid ambiguous attribution.`);
    }

    if (values.length > 0 && values[0] === "") {
      issues.push(`“${parameter}” is present but empty.`);
    }
  }

  for (const parameter of REQUIRED_PARAMETERS) {
    if (!attribution[parameter]) {
      issues.push(`Missing required parameter: ${parameter}.`);
    }
  }

  const known = new Set(TRACKED_PARAMETERS);
  const unknownParameters = [...new Set([...params.keys()].filter((key) => !known.has(key)))];

  return { attribution, issues, unknownParameters };
}

/**
 * Create a local conversion-event payload for preview and QA.
 * This function does not send data anywhere.
 */
export function buildConversionEvent(
  attribution,
  {
    eventId = "demo-event-001",
    occurredAt = "2026-01-01T00:00:00.000Z",
    conversionName = "demo_signup",
    ctaLocation = "demo_form",
  } = {},
) {
  return {
    event: "demo_conversion",
    event_id: eventId,
    occurred_at: occurredAt,
    conversion_name: conversionName,
    cta_location: ctaLocation,
    ...Object.fromEntries(
      TRACKED_PARAMETERS.map((parameter) => [
        parameter,
        String(attribution?.[parameter] ?? ""),
      ]),
    ),
  };
}

export { REQUIRED_PARAMETERS, TRACKED_PARAMETERS };
