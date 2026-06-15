// cypress.config.js
import { defineConfig } from "cypress";
export default defineConfig({
  e2e: {
    baseUrl: "http://127.0.0.1:5174/", // Your React dev server URL
    supportFile: "cypress/support/e2e.js",
    specPattern: "cypress/e2e/**/*.cy.js",
  },
});
