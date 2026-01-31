# SwiftWriter ITPM — Test Runner

## Overview
This repository contains Playwright end-to-end tests for the SwiftWriter translator. This README explains how to install dependencies, run tests, and view the HTML test report.

## Prerequisites
- Node.js 16+ (LTS recommended)
- npm (bundled with Node.js)

## Install
1. Install project dependencies:

```bash
npm install
```

2. Install Playwright browsers:

```bash
npx playwright install
```

(If on Linux and you need system dependencies, see Playwright docs for `install-deps`.)

## Run all tests
Run the Playwright test runner:

```bash
npx playwright test
```

This will execute tests in the `tests/` folder (for example `tests/swifttranslator.spec.js`).

## Run a single test file
To run one spec file:

```bash
npx playwright test tests/swifttranslator.spec.js
```

Or run a specific test using grep/name matching:

```bash
npx playwright test -g "Your test name"
```

## View the HTML report
After a test run Playwright will generate an HTML report in `playwright-report/`.

Open the report in your browser with:

```bash
npx playwright show-report
```

Or open the file directly at `playwright-report/index.html`.

## Optional: Add npm scripts
To simplify commands, add scripts to `package.json`:

```json
"scripts": {
  "test": "playwright test",
  "report": "playwright show-report"
}
```

Then run:

```bash
npm run test
npm run report
```

## Tests location
- Test files: `tests/`
- Example spec: `tests/swifttranslator.spec.js`
- Generated report: `playwright-report/`

## Troubleshooting
- If Playwright fails to launch a browser, run `npx playwright install` again.
- Ensure your Node.js version meets the prerequisite.

---
If you want, I can add the `npm` scripts to `package.json` for convenience or run the tests now. Tell me which you prefer.