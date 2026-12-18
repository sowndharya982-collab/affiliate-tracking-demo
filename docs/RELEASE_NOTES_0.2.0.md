# Release 0.2.0

This release expands the Campaign Attribution QA Sandbox with clearer validation and local QA export functionality.

## Highlights

- Explicit validity state for required and ambiguous campaign parameters.
- JSON serialization, copy, and download for the local conversion-event preview.
- Expanded tests for empty values, repeated keys, malformed URLs, and unknown parameter privacy.
- UTM naming guide, browser testing instructions, sample fixtures, release checklist, and PR template.

## Privacy

All processing remains client-side. This release does not add cookies, analytics requests, third-party tracking, or server-side event transmission.

## Validation

- [ ] CI passes on Node.js 20.
- [ ] CI passes on Node.js 22.
- [ ] Browser smoke tests completed.
- [ ] Privacy smoke test completed.
