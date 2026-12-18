# Roadmap

This roadmap describes future work. Items are not complete until implemented and verified.

## Completed in 0.2.0

- [x] Add downloadable JSON export for a generated event preview.
- [x] Add edge-case tests for malformed URLs, encoded values, duplicate parameters, and unknown parameter privacy.
- [x] Document a recommended UTM naming convention.
- [x] Add browser smoke-testing instructions and release checklist.

## Next

- [ ] Add accessible severity summaries for validation results.
- [ ] Add opt-in campaign naming convention presets.
- [ ] Add browser-level automated tests.
- [ ] Gather user feedback and prioritize real issues.

## Later

- [ ] Evaluate a CLI only if there is demonstrated demand.
- [ ] Consider additional attribution systems after a privacy review.

## Principles

- Process URLs locally by default.
- Never transmit user-entered campaign data.
- Keep the core dependency-free where practical.
- Prefer small, tested, documented contributions.
