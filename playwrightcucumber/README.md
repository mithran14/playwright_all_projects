# Playwright + Cucumber + TypeScript starter

## Requirements
- Node.js (LTS)
- npm
- VS Code (recommended)

## Setup
```bash
npm install
npx playwright install chromium
```

## Run all scenarios
```bash
npm test
```

## Run smoke scenarios
```bash
npm run test:smoke
```

## Run headed (visible browser)
```bash
npm run test:headed
```

The HTML report is generated at `reports/cucumber-report.html`.

## Framework flow
Feature file -> Step definition -> Page Object -> Playwright -> Browser

## Project structure
- `src/features`: Gherkin feature files
- `src/stepDefinitions`: Cucumber step implementations
- `src/pages`: Page Object Model classes
- `src/support`: World and hooks
- `reports`: HTML execution report

The Google example uses Google's public homepage. Search page elements and consent
dialogs can vary by region, so selectors may occasionally need adjustment.
