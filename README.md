# Selenium TypeScript

Selenium WebDriver + TypeScript automation framework for [the-internet.herokuapp.com](https://the-internet.herokuapp.com), built with the page object model and run via Mocha.

## Requirements

- Node.js
- Google Chrome (tests drive `chromedriver` via `selenium-webdriver`)

## Setup

```
npm install
```

## Running tests

```
npm test              # headless run of the full suite
npm run test:headed   # same, but with a visible Chrome window
npm run test:grep -- "<pattern>"   # run only tests matching <pattern>
```

Example: watch just the drag-and-drop spec run headed:

```
npx cross-env HEADLESS=false ts-mocha --grep "Drag and Drop"
```

## Reports

Test runs generate a [Mochawesome](https://github.com/adamgruber/mochawesome) report at `mochawesome-report/mochawesome.html`.

## Project structure

- `src/driver.ts` — WebDriver setup (headless/headed toggle, download handling)
- `src/pages/` — page objects, one per demo page
- `tests/` — one Mocha spec per page, exercising its page object
