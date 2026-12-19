# T2T Playwright Automation

This repository contains Playwright automation practice examples for learning browser automation and end-to-end testing.

## Technologies

- Playwright Test
- JavaScript
- Node.js
- Chromium, Firefox, and WebKit

## Project Structure

```text
.
|-- playwright.config.js
|-- package.json
|-- tests/
|   |-- Day_01.spec.js
|   |-- Day_02.spec.js
|   |-- Day_03.spec.js
|   |-- Day_04.spec.js
|   |-- Day_05.spec.js
|   |-- Day_06.spec.js
|   `-- example.spec.js
|-- playwright-report/
`-- test-results/
```

## Test Coverage

### Day 01

- Launches Chromium through Playwright.
- Creates a browser context and a new page.
- Navigates to the Playwright website.

### Day 02

- Automates login on Sauce Demo.
- Fills username and password fields.
- Clicks the login button.
- Uses assertions to verify the inventory URL and product logo.
- Demonstrates login and text retrieval on Demo Web Shop.

### Day 03

- Demonstrates browser navigation and waiting scenarios.
- Reuses locators for the Demo Web Shop login form.
- Retrieves product titles.
- Automates radio buttons using `check()`, `isChecked()`, and `toBeChecked()`.
- Automates checkboxes using `check()`, `uncheck()`, `isChecked()`, and `toBeChecked()`.
- Includes visibility assertions for checkbox elements.

### Day 04

- Demonstrates frame automation with `frameLocator()` and `frame()`.
- Fills text fields inside nested frames.
- Automates radio buttons and checkboxes inside an iframe.
- Submits a form from within a nested frame.
- Demonstrates mouse actions:
  - Hover
  - Right click
  - Double click
  - Drag and drop

### Day 05

- Demonstrates keyboard automation using `Control+A`, `Control+C`, and `Control+V`.
- Uses browser clipboard permissions for copy and paste actions.
- Fills and selects text in a diff-checker text area.
- Verifies that the pasted text is displayed in the second text area.

### Day 06

- Demonstrates single-file and multiple-file uploads on the Automation Testing Practice site.
- Uses `String.raw` for Windows file paths and passes multiple paths to `setInputFiles()` as an array.
- Captures viewport, full-page, and element screenshots.
- Includes examples for grouping and skipping tests.

The upload examples use files from `C:\Users\Asus\Downloads`; update these paths to files that exist on your machine before running them. The screenshot examples also use machine-specific output paths.

### Example

- Verifies that the Playwright documentation page has the expected title.
- Verifies navigation to the Installation page.

## Prerequisites

- Node.js 18 or later
- npm

## Installation

Install the project dependencies:

```bash
npm install
```

Install Playwright browsers if they are not already installed:

```bash
npx playwright install
```

## Running Tests

Run the complete test suite:

```bash
npx playwright test
```

Run tests in a specific file:

```bash
npx playwright test tests/Day_05.spec.js
```

Run tests with a visible browser:

```bash
npx playwright test --headed
```

Run tests in one browser project:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run tests in debug mode:

```bash
npx playwright test --debug
```

Open the generated HTML report:

```bash
npx playwright show-report
```

## Configuration

The test configuration is in [playwright.config.js](playwright.config.js).

It currently:

- Uses `./tests` as the test directory.
- Runs tests in parallel.
- Uses the HTML reporter.
- Captures traces on the first retry.
- Configures Chromium, Firefox, and WebKit projects.
- Uses CI-specific retries and worker limits when `CI` is enabled.

Generated folders are ignored through [`.gitignore`](.gitignore):

- `test-results`
- `playwright-report`
- `blob-report`
- `playwright/.cache`
- `playwright/.auth`

## Notes

- Some tests depend on external demo websites and require internet access.
- Demo login values are defined directly in the test files.
- Remove or adjust `test.only()` in [Day_06.spec.js](tests/Day_06.spec.js) when running the full suite, because Playwright runs only tests marked with `only` from loaded test files.