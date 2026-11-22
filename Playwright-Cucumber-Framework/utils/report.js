const reporter = require('multiple-cucumber-html-reporter');

reporter.generate({
    jsonDir: './reports',
    reportPath: './reports/html',

    metadata: {
        browser: {
            name: 'chromium',
            version: 'latest'
        },
        device: 'Local Machine',
        platform: {
            name: 'Windows',
            version: '11'
        }
    },

    customData: {
        title: 'Automation Execution Details',
        data: [
            {
                label: 'Project',
                value: 'Playwright Cucumber Framework'
            },
            {
                label: 'Application',
                value: 'LeafTaps'
            },
            {
                label: 'Test Case',
                value: 'Create Lead'
            },
            {
                label: 'Execution',
                value: new Date().toLocaleString()
            }
        ]
    }
});