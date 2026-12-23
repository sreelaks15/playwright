// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  reporter: 'html',
  retries: 2,
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
use:{
screenshot:'only-on-failure',
video:'retain-on-failure',
trace:'retain-on-failure',
permissions:['notifications','camera','microphone','geolocation'],
ignoreHTTPSErrors:true,
//geolocation:{latitude:12.9716,longitude:77.5946},
},
  projects: [
    {
      name: 'chromeproject',
      use: {
        viewport: { 'width': 700, 'height': 500 },
        browserName: 'chromium',
        headless: false,  // to always run in headed mode -- opens link we given
        timeout: 50 * 1000, // or 50000 both can be used -- to set timeout -- if process not completed within 3 sec timeout error occurs. so timeout is given
        expect: {
          timeout: 60000 //timeout for assertion -- if assertion not completed within 3 sec timeout error occurs. so timeout is given
        },
      },
    },

    {
      name: 'webkitproject',
      use: {
        ...devices['iPhone 12 Pro'],
        browserName: 'webkit',
        headless: false,  // to always run in headed mode -- opens link we given
        timeout: 50 * 1000, // or 50000 both can be used -- to set timeout -- if process not completed within 3 sec timeout error occurs. so timeout is given
        expect: {
          timeout: 60000 //timeout for assertion -- if assertion not completed within 3 sec timeout error occurs. so timeout is given
        },
      },
    },
    {
      name: 'firefoxproject',
      use: {
        browserName: 'firefox',
        headless: false,  // to always run in headed mode -- opens link we given
        timeout: 50 * 1000, // or 50000 both can be used -- to set timeout -- if process not completed within 3 sec timeout error occurs. so timeout is given
        expect: {
          timeout: 60000 //timeout for assertion -- if assertion not completed within 3 sec timeout error occurs. so timeout is given
        },
      },

    }
  ]

});