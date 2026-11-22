module.exports = {
    default: {
        requireModule: [
            'ts-node/register'
        ],

        require: [
            'hooks/**/*.ts',
            'step_definitions/**/*.ts'
        ],

        paths: [
            'features/**/*.feature'
        ],

        format: [
            'progress',
            'json:reports/cucumber-report.json'
        ],

        publishQuiet: true
    }
};