module.exports = {
  default: {
    paths: ["src/features/**/*.feature"],
    requireModule: ["ts-node/register"],
    require: [
      "src/support/**/*.ts",
      "src/stepDefinitions/**/*.ts"
    ],
    format: [
      "progress",
      "html:reports/cucumber-report.html"
    ],
    publishQuiet: true,
    parallel: 1
  }
};
