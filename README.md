# Campaign Attribution QA Sandbox

[![Tests](https://github.com/sowndharya982-collab/affiliate-tracking-demo/actions/workflows/test.yml/badge.svg)](https://github.com/sowndharya982-collab/affiliate-tracking-demo/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A dependency-free browser utility for marketers and developers to inspect campaign URLs, validate UTM parameters, and preview conversion-event payloads before implementing analytics tracking.

## Why this exists

Campaign reporting becomes difficult to trust when required UTM values are missing, keys are duplicated, or campaign naming is inconsistent. This project makes common tracking QA checks visible without requiring an ad account or analytics integration.

## Features

- Parse `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, and `utm_content`.
- Support optional `affiliate_id` and `click_id`.
- Flag missing required values, empty parameters, and duplicate attribution keys.
- Identify unknown query parameter names without copying their values into the inspection result.
- Preview a conversion event and copy or download its JSON.
- Use automated tests on Node.js 20 and 22 through GitHub Actions.

## Try the demo

Open the [GitHub Pages demo](https://sowndharya982-collab.github.io/affiliate-tracking-demo/) when Pages deployment is enabled, or run it locally. The live demo is published from the repository's configured Pages source.

Example URL:

```
https://store.example/product?utm_source=instagram&utm_medium=paid_social&utm_campaign=summer_launch&utm_content=video_01&affiliate_id=partner_24&click_id=demo_click_001
```

## Run locally

Requirements: Node.js 20 or later.

```bash
npm test
python -m http.server 8000
```

Then open `http://localhost:8000` in a modern browser.

## Project structure

- `index.html` — responsive browser interface.
- `src/attribution.js` — pure URL parsing, validation, and event serialization helpers.
- `src/app.js` — browser interactions, copy, and local download behavior.
- `test/attribution.test.js` — automated tests using Node's built-in test runner.
- `test/fixtures/` — synthetic example URLs.
- `docs/` — testing, UTM conventions, and release guidance.

## Privacy and limitations

All parsing and payload previews run in the browser. The project does not load third-party analytics scripts, set cookies, persist campaign values, or send events to a server. The event is a QA preview, not a live conversion or production attribution system.

Never put personal information, email addresses, phone numbers, passwords, or access tokens into campaign URLs.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Small, focused contributions to accessibility, parsing edge cases, tests, and documentation are welcome. Please open an issue before substantial changes and include reproduction steps using synthetic data only.

## Security

See [SECURITY.md](SECURITY.md). Do not post secrets, personal information, or private campaign URLs in public issues.

## Roadmap

See [ROADMAP.md](ROADMAP.md) for proposed work. Roadmap items are not claims of completed functionality.

## License

MIT. See [LICENSE](LICENSE).
