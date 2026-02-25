import { defineConfig } from "cypress";

export default defineConfig({
  // 🔹 Enable Cypress built-in video recording
  video: true,               // record video for each spec in `cypress run`
  videoCompression: false,   // optional: better quality, larger files
  trashAssetsBeforeRuns: false, // optional: keep old videos/screenshots

  // use the cypress-mochawesome-reporter package as the reporter
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "cypress/reports",
    overwrite: false,
    html: true,
    json: true,
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
    reportFilename: "index"
  },

  e2e: {
    experimentalOriginDependencies: true,
    baseUrl: "https://appuat.franciscanecare.net/Login/Identifier?SchCode=DEMOIN",

    pageLoadTimeout: 120000,
    requestTimeout: 15000,
    responseTimeout: 15000,

    screenshotOnRunFailure: true,

    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
      return config;
    },
  },

  env: {
    URL: "https://appuat.franciscanecare.net/Login/Identifier?SchCode=DEMOIN",
    LMS_URL: "https://lmsuat.franciscanecare.net/portal",
  },
});
