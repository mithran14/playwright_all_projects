require('dotenv').config();

const browserName = process.env.BROWSER || 'msedge';

const common = {
  paths: ['features/**/*.feature'],
  requireModule: ['ts-node/register'],
  require: [
    'step_definitions/**/*.ts',
    'hooks/**/*.ts'
  ],
  format: [
    'progress',
    'json:reports/cucumber-report.json',
    'html:reports/cucumber-report.html'
  ],
  formatOptions: {
    snippetInterface: 'async-await'
  },
  // The Leaftaps demo server sometimes answers 502 Bad Gateway; run a failed scenario once more
  // (a real defect fails both attempts). Override with: npx cucumber-js --retry 0
  retry: Number(process.env.RETRY ?? 1)
};

module.exports = {
  chrome: {
    ...common,
    worldParameters: {
      browser: 'chrome'
    }
  },
  msedge: {
    ...common,
    worldParameters: {
      browser: 'msedge'
    }
  },
  firefox: {
    ...common,
    worldParameters: {
      browser: 'firefox'
    }
  },
  webkit: {
    ...common,
    worldParameters: {
      browser: 'webkit'
    }
  },
  default: {
    ...common,
    worldParameters: {
      browser: browserName
    }
  }
};
