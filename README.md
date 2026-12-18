# Affiliate Tracking Demo

A small, browser-based demonstration of affiliate campaign tracking.

This project is maintained as a learning and portfolio project. It demonstrates how campaign parameters can be captured, validated, and inspected without sending visitor data to a third-party service.

## What it demonstrates

- Reading UTM and affiliate query parameters from a URL.
- Validating and normalizing campaign values.
- Showing a readable attribution summary.
- Keeping tracking logic transparent for learning and testing.

## Run locally

This is a static HTML demo. Open `index.html` in a modern browser, or serve the repository with any local static file server.

Example test URL:

```
?utm_source=newsletter&utm_medium=email&utm_campaign=winter_launch&affiliate=partner-01
```

## Current scope

This demo is not a production attribution platform. It does not perform conversions, set marketing cookies, send data to analytics providers, or guarantee attribution across sessions.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the local development and pull request workflow. Please open an issue before making a substantial change.

## License

MIT. See [LICENSE](LICENSE).
