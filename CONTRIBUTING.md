# Contributing

Thank you for considering a contribution.

## Before opening a pull request

1. Check existing issues and pull requests.
2. For a substantial change, open an issue explaining the problem and proposed approach.
3. Keep pull requests focused and explain their user-facing impact.
4. Use synthetic campaign values in examples and screenshots.

## Local development

Requirements: Node.js 20 or later. The project has no third-party runtime dependencies.

```bash
npm test
python -m http.server 8000
```

Open `http://localhost:8000` to test the browser interface.

## Pull request checklist

- Explain the problem, change, and expected result.
- Include automated tests for new parsing behavior.
- Complete the browser smoke test for UI changes.
- Check keyboard navigation and visible focus.
- Explain any privacy impact, including storage, cookies, or network requests.
- Update documentation when behavior changes.

## Good first contributions

- Add tests for a parsing edge case.
- Improve screen-reader announcements or keyboard behavior.
- Improve UTM naming guidance.
- Improve error messages without exposing unknown parameter values.
- Add accessibility checks to the browser QA process.

## Privacy requirements

Do not introduce analytics requests, cookies, local storage, or data collection without a documented proposal and privacy review. Do not include real customer information or private URLs in issues, tests, or documentation.
