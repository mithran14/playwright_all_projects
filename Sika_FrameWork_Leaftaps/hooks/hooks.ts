/**
 * This file contains Cucumber hooks for test initialization and cleanup
 * It handles browser setup, screenshot capture, and test environment management
 */

import { Before, After, BeforeAll, AfterAll, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, firefox, webkit } from '@playwright/test';
import fs from 'fs-extra';
import { STEP_TIMEOUT, browserOptions, screenshotOptions, videoOptions, traceOptions } from '../config/config';
import { createLogger } from '../utils/logger';
import { CustomWorld } from './custom-world';

// Initialize logger for this module
const logger = createLogger('hooks');
// Set global timeout for all steps based on config value
setDefaultTimeout(STEP_TIMEOUT);

/**
 * BeforeAll hook - Runs once before any tests execute
 * Creates necessary directories for test artifacts
 */
BeforeAll(async function () {
  logger.info('Setting up test environment');
  // Ensure directories exist for storing test artifacts
  await fs.ensureDir('./reports/screenshots');  // Directory for screenshot storage
  await fs.ensureDir('./reports/videos');       // Directory for video recordings
  await fs.ensureDir('./reports/traces');       // Directory for Playwright traces
  logger.info('Test environment setup complete');
});

/**
 * AfterAll hook - Runs once after all tests have completed
 * Performs any final cleanup operations
 */
AfterAll(async function () {
  logger.info('Cleaning up test environment');
  // Placeholder for any cleanup operations needed after all tests
  logger.info('Test environment cleanup complete');
});

/**
 * Before hook - Runs before each scenario
 * Sets up browser instance, context and page objects based on configuration
 *
 * @param {CustomWorld} this - The custom world instance for this scenario
 * @param {Object} scenario - The current scenario information
 * @param {Object} scenario.pickle - Contains scenario details
 * @param {string} scenario.pickle.name - Name of the current scenario
 */
Before(async function (this: CustomWorld, scenario) {
  // Record start time for duration calculation
  this.startTime = new Date();
  // Format test name for file naming (replace spaces and characters Windows does not allow in file names)
  this.testName = scenario.pickle.name.replace(/[\s\\/:*?"<>|]+/g, '-');
  logger.info(`Starting scenario: ${this.testName}`);

  // Determine which browser to use - either from parameters (cucumber.js profile) or default to msedge
  const browserType = this.parameters.browser || 'msedge';
  logger.info(`Using browser: ${browserType}`);

  // Launch appropriate browser based on browser type parameter
  switch (browserType) {
    case 'chrome':
      // Launch Chrome browser with options from config
      this.browser = await chromium.launch(browserOptions.chrome);
      break;
    case 'msedge':
      // Launch Edge browser with options from config (uses chromium engine)
      this.browser = await chromium.launch(browserOptions.msedge);
      break;
    case 'firefox':
      // Launch Firefox browser with options from config
      this.browser = await firefox.launch(browserOptions.firefox);
      break;
    case 'webkit':
      // Launch Safari/WebKit browser with options from config
      this.browser = await webkit.launch(browserOptions.webkit);
      break;
    default:
      // Throw error if unsupported browser specified
      throw new Error(`Unsupported browser type: ${browserType}`);
  }

  // Viewport null lets the window use the maximized size (WebKit ignores --start-maximized, so it keeps the default viewport)
  const shouldSetViewportNull = ['chrome', 'msedge', 'firefox'].includes(browserType);

  // Create new browser context with video recording and viewport settings
  this.context = await this.browser.newContext({
    recordVideo: videoOptions.enabled ? { dir: videoOptions.path } : undefined,
    ...(shouldSetViewportNull ? { viewport: null } : {})
  });

  // Start tracing if enabled in configuration
  if (traceOptions.enabled) {
    await this.context.tracing.start({
      screenshots: true,  // Include screenshots in trace
      snapshots: true,    // Include DOM snapshots in trace
    });
  }

  // Create a new page and the page objects that use it
  this.page = await this.context.newPage();
  this.initPages(this.page, this.context);
});

/**
 * After hook - Runs after each scenario
 * Captures screenshots, saves traces, and closes browser
 *
 * @param {CustomWorld} this - The custom world instance for this scenario
 * @param {Object} scenario - The completed scenario information
 * @param {Object} scenario.result - Contains result details
 * @param {Status} scenario.result.status - Status of the scenario (PASSED, FAILED, etc.)
 */
After(async function (this: CustomWorld, scenario) {
  logger.info(`Finishing scenario: ${this.testName}`);

  const failed = scenario.result?.status === Status.FAILED;
  const takeScreenshot = failed ? screenshotOptions.takeOnFailure : screenshotOptions.takeOnSuccess;

  // Take screenshot on failure (and on success too if enabled in config)
  if (this.page && takeScreenshot) {
    // Create screenshot path with scenario name, timestamp and result
    const screenshotPath = `${screenshotOptions.path}${this.testName}-${Date.now()}-${failed ? 'failed' : 'passed'}.png`;

    try {
      // Take screenshot, save to file and attach to test report
      const screenshot = await this.page.screenshot({ path: screenshotPath, fullPage: false });
      this.attach(screenshot, 'image/png');
      logger.info(`Screenshot saved to: ${screenshotPath}`);
    } catch (error) {
      logger.error(`Could not take screenshot: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  // Save trace file if tracing is enabled
  if (traceOptions.enabled && this.context) {
    // Create trace path with scenario name and timestamp
    const tracePath = `${traceOptions.path}${this.testName}-${Date.now()}.zip`;

    // Stop tracing and save trace file (open it with: npx playwright show-trace <file>)
    await this.context.tracing.stop({ path: tracePath });
    logger.info(`Trace saved to: ${tracePath}`);
  }

  // Close the context first so the video file is written, then the browser
  if (this.context) {
    await this.context.close();
  }
  if (this.browser) {
    await this.browser.close();
  }

  // Calculate and log test duration
  const endTime = new Date();
  const duration = endTime.getTime() - this.startTime.getTime();
  logger.info(`Scenario completed in ${duration}ms (${scenario.result?.status})`);
});
