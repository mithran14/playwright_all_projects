import dotenv from 'dotenv';
import { LaunchOptions } from '@playwright/test';

dotenv.config();

const BASE_URL = process.env.BASE_URL || 'http://leaftaps.com/opentaps/control/main';

// Timeout values
const DEFAULT_TIMEOUT = 30000;
const STEP_TIMEOUT = 60000;
// Longer steps: lookup windows (merge) and preconditions that create several records
const LONG_STEP_TIMEOUT = 180000;

// Set HEADLESS=true in .env to run without opening a browser window
const HEADLESS = process.env.HEADLESS === 'true';

// Browser configuration
const browserOptions: Record<string, LaunchOptions> = {
  chrome: {
    channel: 'chrome',
    headless: HEADLESS,
    args: [
      '--start-maximized',
      '--disable-web-security',
      '--disable-features=IsolateOrigins,site-per-process',
      '--no-proxy-server'
    ],
    slowMo: 20
  },
  msedge: {
    channel: 'msedge',
    headless: HEADLESS,
    args: [
      '--start-maximized',
      '--disable-web-security',
      '--disable-features=IsolateOrigins,site-per-process',
      '--no-proxy-server'
    ],
    slowMo: 20
  },
  firefox: {
    headless: HEADLESS,
    slowMo: 20,
    args: ['--kiosk'],
  },
  webkit: {
    headless: HEADLESS,
    slowMo: 20,
    args: ['--start-maximized'],
  },
};

// Screenshot, video, and trace options
const screenshotOptions = {
  takeOnFailure: true,
  takeOnSuccess: false,
  path: './reports/screenshots/'
};

const videoOptions = {
  enabled: true,
  path: './reports/videos/'
};

const traceOptions = {
  enabled: true,
  path: './reports/traces/'
};

// Data storage paths
const dataPaths = {
  csv: './test-data/',
  json: './test-data/',
  excel: './test-data/'
};

export {
  BASE_URL,
  DEFAULT_TIMEOUT,
  STEP_TIMEOUT,
  LONG_STEP_TIMEOUT,
  browserOptions,
  screenshotOptions,
  videoOptions,
  traceOptions,
  dataPaths
};
