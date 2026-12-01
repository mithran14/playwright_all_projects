const reporter = require('multiple-cucumber-html-reporter');
const fs = require('fs');
const path = require('path');

// Generate timestamp
const currentDate = new Date();
const timestamp = currentDate.toISOString().replace(/[:.]/g, '-');

// Check if cucumber report exists
const cucumberReportPath = path.join(__dirname, '../reports/cucumber-report.json');
if (!fs.existsSync(cucumberReportPath)) {
  console.error('Cucumber report not found. Please run tests first.');
  process.exit(1);
}

// The JSON report is written when the run ends, so its modified time is the execution end time
const executionEndTime = fs.statSync(cucumberReportPath).mtime;

// Generate report
reporter.generate({
  jsonDir: 'reports',
  reportPath: `reports/cucumber-html-report-${timestamp}`,
  metadata: {
    browser: {
      name: process.env.BROWSER || 'msedge',
      version: 'latest'
    },
    device: 'Local test machine',
    platform: {
      name: process.platform === 'win32' ? 'windows' : process.platform,
      version: ''
    }
  },
  customData: {
    title: 'Test Execution Info',
    data: [
      { label: 'Project', value: 'Playwright Cucumber TypeScript Framework' },
      { label: 'Application', value: 'Leaftaps CRM' },
      { label: 'Release', value: '1.0.0' },
      { label: 'Execution End Time', value: executionEndTime.toLocaleString() },
      { label: 'Report Generated', value: currentDate.toLocaleString() }
    ]
  }
});

console.log(`Report generated at: reports/cucumber-html-report-${timestamp}`);
