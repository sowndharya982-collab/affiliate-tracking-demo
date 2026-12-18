# Campaign Attribution QA Sandbox

A dependency-free project for marketers and developers to inspect campaign URLs, validate UTM parameters, and preview conversion-event payloads before implementing analytics tracking.

## Why this exists

Campaign tracking can become unreliable when required UTM values are missing, parameter names are duplicated, or teams have no quick way to inspect the event payload they intend to send. This sandbox makes those checks visible in one browser page.

## Features

- Parses `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, and `utm_content`.
- Supports optional `affiliate_id` and `click_id`.
- Flags missing required values, empty parameters, and duplicated attribution keys.
- Identifies unknown query parameter names without copying their values into the inspection result.
- Previews a deterministic conversion-event structure with a generated local event ID and timestamp.
- Includes Node.js tests for parsing and event-payload behavior.

## Privacy and scope

All parsing and payload previews run locally in the browser. The project does not load third-party analytics scripts, set cookies, collect personal information, or send events to a server. The displayed event is a QA preview, not a live conversion.

## Run locally

Use Node.js 20 or later.

```bash
npm test
```

Open `index.html` in a modern browser, preferably through a local static server so JavaScript modules work consistently.

Try this sample URL:

```
https://store.example/product?utm_source=instagram&utm_medium=paid_social&utm_campaign=summer_launch&affiliate_id=partner_24&click_id=demo_click_001
```

## Project structure

- `index.html` — accessible browser interface.
- `src/attribution.js` — framework-free parsing, validation, and event-payload functions.
- `src/app.js` — browser UI behavior.
- `test/attribution.test.js` — automated tests using Node's built-in test runner.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions that improve accessibility, parsing edge cases, test coverage, documentation, and privacy are welcome. Open an issue before substantial changes.

## License

MIT. See [LICENSE](LICENSE).
