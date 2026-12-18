# Testing

## Automated tests

Use Node.js 20 or later:

```bash
npm test
```

The suite uses Node's built-in test runner; there are no third-party package dependencies.

## Browser smoke test

1. Open `index.html` through a local static server.
2. Select **Inspect URL** with the sample URL.
3. Generate a conversion-event preview.
4. Copy and download the JSON.
5. Inspect a URL missing a required parameter.
6. Inspect a URL with repeated UTM keys.
7. Inspect a URL with an unknown key and verify its value is not displayed.
8. Check the browser Network and Storage panels to confirm no analytics request or cookie is created.

## Example local server

```bash
python -m http.server 8000
```

Open `http://localhost:8000` and use synthetic test values only.
