// @ts-check
import { defineConfig, devices } from '@playwright/test';


const config = ({
  testDir: './tests',
  retries :2,
  timeout : 30 * 1000,
  expect : {
     timeout : 5000
  },
  reporter : 'html',
  use: {

    browserName : 'chromium',
    headless : false,
    screenshot : 'on',
    // trace : 'on' //check logs for all testcases
    trace : 'retain-on-failure' //for failed steps only
},

});
module.exports = config

