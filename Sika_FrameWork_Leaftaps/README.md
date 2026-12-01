# Playwright Cucumber TypeScript Framework

A BDD test automation framework built with Playwright, Cucumber and TypeScript for the Leaftaps CRM demo application (`http://leaftaps.com/opentaps/`). It includes page objects, reporting, test data handling and a logging wrapper around Playwright.

## Features

- TypeScript integration
- Cucumber BDD feature files with reusable steps
- Page Object Model (`pages/`) built on a shared `PlaywrightWrapper`
- Multiple browser support (Edge, Chrome, Firefox, WebKit)
- HTML and JSON reporting, plus a multiple-cucumber-html-reporter report
- Video recording of every scenario
- Screenshots on failure, attached to the report
- Trace recording for debugging
- CSV, JSON and Excel data handling, faker data and saved record ids
- Winston logging to the console and `logs/test.log`

## Prerequisites

- Node.js (v18 or higher)
- npm
- Microsoft Edge or Google Chrome installed (the `msedge` and `chrome` profiles use the installed browser)

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Copy the example environment file and configure as needed:

```bash
cp .env.example .env
```

## Running Tests

Run all tests with Edge (default, or the browser set in `BROWSER` in `.env`):

```bash
npm test
```

Run with a specific browser:

```bash
npm run test:chrome   or  npx cucumber-js -p chrome
npm run test:msedge   or  npx cucumber-js -p msedge
npm run test:firefox  or  npx cucumber-js -p firefox
npm run test:webkit   or  npx cucumber-js -p webkit
```

Run by tag:

```bash
npm run test:smoke                      # @smoke
npm run test:regression                 # @regression (all module and e2e features)
npm run test:e2e                        # @e2e
npm run test:samples                    # @sample (features/samples)
npx cucumber-js --tags "@TC003"         # one test case
npx cucumber-js --tags "@lead and @crud"
npx cucumber-js -p chrome --tags "@account and not @TC012"
```

Check that every step has a step definition, without opening a browser:

```bash
npm run test:dry
npm run typecheck
```

Run without a browser window: set `HEADLESS=true` in `.env`.

A failed scenario is run once more, because the Leaftaps demo server sometimes answers `502 Bad Gateway`. A real defect fails both attempts. Set `RETRY=0` in `.env` (or pass `--retry 0`) to turn this off.

Parallel execution (`npx cucumber-js --parallel 2`) is possible, but every scenario logs in with the same Leaftaps demo user, and parallel logins can end each other's sessions. Run serially (the default) for stable results.

## Reports

After a run:

- `reports/cucumber-report.html` - Cucumber HTML report with failure screenshots
- `reports/cucumber-report.json` - JSON results
- `reports/screenshots/` - screenshots (on failure; on success too if `takeOnSuccess` is set in config)
- `reports/videos/` - one video per scenario
- `reports/traces/` - Playwright traces; open one with `npx playwright show-trace reports/traces/<file>.zip`
- `logs/test.log` - every action the wrapper performed

Generate the multiple-cucumber-html-reporter report from the JSON results:

```bash
npm run report:generate
```

## Project Structure

```
├── config
│   ├── config.ts              # URL, timeouts, browser options, screenshot/video/trace settings
│   └── credentials.ts         # Login roles (SALESMANAGER, CSR) read from .env
├── features
│   ├── lead.feature           # TC001-TC006
│   ├── account.feature        # TC007, TC010-TC012
│   ├── contact.feature        # TC008, TC013-TC015
│   ├── opportunity.feature    # TC016-TC017
│   ├── e2e.feature            # TC009, TC018-TC021
│   └── samples                # Sample features showing how to write tests
│       ├── createLead.feature        # step-by-step login, literal values
│       ├── createAccount.feature     # role login, faker data
│       ├── scenarioOutline.feature   # Scenario Outline with Examples
│       └── testData.feature          # faker, JSON data and saved ids
├── hooks
│   ├── custom-world.ts        # CustomWorld: browser, page objects and test data of one scenario
│   └── hooks.ts               # Browser start, screenshots, traces, browser close
├── pages                      # Page objects (extend PlaywrightWrapper)
│   ├── selectors.ts           # All locators
│   ├── loginPage.ts
│   ├── homePage.ts            # Tabs, shortcuts, search, merge, common checks
│   ├── leadPage.ts
│   ├── accountPage.ts
│   ├── contactPage.ts
│   └── opportunityPage.ts
├── reports                    # Test reports (created by the run)
├── step_definitions           # One file per page + common steps
│   ├── leaftaps_common_steps.ts
│   ├── leaftaps_login_page.ts
│   ├── leaftaps_Leads_page.ts
│   ├── leaftaps_Account_page.ts
│   ├── leaftaps_Contacts_page.ts
│   └── leaftaps_Opportunity_page.ts
├── test-data
│   ├── leads.csv              # Rows for TC001
│   ├── leaftapsCrudData.json  # Values for the CRUD and e2e scenarios
│   └── leaddata.json          # Lead id written by TC001
└── utils
    ├── data-reader.ts         # CSV, JSON and Excel readers, JSON updater
    ├── fakerUtils.ts          # Random test data
    ├── logger.ts              # Winston logger
    ├── report-generator.js    # multiple-cucumber-html-reporter report
    └── wrapper.ts             # PlaywrightWrapper: logged actions and assertions
```

## How a scenario runs

1. `cucumber.js` picks the profile (browser) and loads `hooks/` and `step_definitions/`.
2. The `Before` hook launches the browser, opens a context and a page, starts tracing and creates the page objects on the World.
3. Each step calls a page object method, for example `this.leadPage.firstName(...)`.
4. The page object calls `PlaywrightWrapper` methods, which log every action. The `verify...` methods use Playwright `expect`, so a wrong value fails the step.
5. The `After` hook takes a screenshot if the scenario failed, saves the trace and closes the browser.

## Writing Tests

### Feature files

```gherkin
@lead
Feature: Leads in Leaftaps CRM

  Background:
    Given Login to Leaftaps CRM as "SALESMANAGER"

  @TC002 @smoke
  Scenario: Create lead
    Given Generate test data
      | firstName | faker:firstName |
    When Click on the "Leads" tab
    And Click on the "Create Lead" shortcut
    And Enter lead company name as "TestLeaf"
    And Enter lead first name as "${firstName}"
    And Enter lead last name as "R"
    And Click on the Create Lead button
    Then Verify the lead first name contains "${firstName}"
```

### Test data in steps

Any step value can contain `${name}`. It is replaced by a value saved earlier in the same scenario:

| Step | Saves |
|---|---|
| `Generate test data` (table `name \| value`) | `${name}`. A value `faker:<type>` is generated; other values are used as written and may use `${...}` of rows above |
| `Load test data "lead" from "leaftapsCrudData.json"` | every key of that section as `${lead.<key>}` |
| `Save the lead id as "leadId"`, `Create a lead ... and save the id as "leadId"` | the record id read from the page |

Faker types: `firstName`, `lastName`, `email`, `mobile`, `address`, `jobRole`, `company`, `description`, `employees`, `uniqueTitle`, `uniqueCourseName`. The `unique*` types add a number, for records that are later searched by name (accounts, opportunities).

### Step definitions

Steps use the page objects on the World (`this`) and pass every value through `this.resolve()`:

```typescript
import { When } from '@cucumber/cucumber';
import { CustomWorld } from '../hooks/custom-world';

When('Enter lead first name as {string}', async function (this: CustomWorld, firstName: string) {
  await this.leadPage.firstName(this.resolve(firstName));
});
```

### Page objects

Add locators to `pages/selectors.ts` and methods to the page object. Page objects extend `PlaywrightWrapper`:

```typescript
public async firstName(value: string) {
  await this.fill(selectors.leads.firstName, value, "First Name");
}

public async verifyFirstName(expectedValue: string) {
  await this.verifyTextContains(selectors.leads.viewFirstName, expectedValue);
}
```

A new page object also needs a property and a line in `initPages()` in `hooks/custom-world.ts`.

## Configuration

Edit the `.env` file to configure:

- `BASE_URL` - application URL
- `BROWSER` - browser for the default profile
- `HEADLESS` - run without a browser window
- `LOG_LEVEL` - logger level
- `SALESMANAGER_USERNAME` / `SALESMANAGER_PASSWORD`, `CSR_USERNAME` / `CSR_PASSWORD` - login roles

Timeouts, slowMo, video, trace and screenshot settings are in `config/config.ts`.

## License

This project is licensed under the MIT License.
