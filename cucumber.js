module.exports = {
  default: {
    require: ['pageobjects_ts/Features/step_definitions/**/*.js', 'pageobjects_ts/Features/support/**/*.js'],
    paths: ['pageobjects_ts/Features/**/*.feature'],
    format: ['progress-bar', 'html:cucumber-report.html'],
    formatOptions: { snippetInterface: 'async-await' }
  }
};
