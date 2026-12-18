# Release Checklist

Use this checklist for each release. Do not check boxes until the corresponding work is complete.

## Before release

- [ ] Confirm the intended scope and update the roadmap.
- [ ] Run `npm test` locally.
- [ ] Complete the documented browser smoke test.
- [ ] Inspect the browser Network and Storage panels for unexpected data transmission or storage.
- [ ] Review accessibility and keyboard interaction for UI changes.
- [ ] Update the README and changelog.
- [ ] Check the license and third-party dependency notices.

## Publish

- [ ] Update the version in `package.json`.
- [ ] Create a Git tag that matches the version.
- [ ] Publish release notes with limitations and known issues.
- [ ] Confirm GitHub Actions passes on the release commit.

## After release

- [ ] Verify the published demo works.
- [ ] Review new issues and contributor feedback.
- [ ] Record follow-up work in the roadmap.
