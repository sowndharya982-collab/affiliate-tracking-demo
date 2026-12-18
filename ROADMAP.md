# Roadmap

This roadmap describes possible next steps. Items are plans, not completed features.

## Near term

- [ ] Add edge-case tests for encoded values, malformed URLs, and repeated optional parameters.
- [ ] Add an accessible visual indicator for each validation severity.
- [ ] Add a downloadable JSON export for a generated event preview.
- [ ] Document a recommended UTM naming convention with examples.

## Next

- [ ] Add optional validation rules for campaign naming conventions.
- [ ] Add tests for browser-facing behavior.
- [ ] Improve screen-reader announcements for newly generated results.
- [ ] Collect feedback through GitHub issues and prioritize changes based on actual user needs.

## Later

- [ ] Evaluate a reusable command-line interface only if there is demonstrated demand.
- [ ] Consider additional attribution platforms only after documenting privacy and data-handling implications.

## Project principles

- Keep the core utility dependency-free where practical.
- Do not transmit entered URLs, campaign values, or event payloads.
- Prefer small, tested, documented changes.
- Do not add production analytics integrations without a clear opt-in and privacy review.
