import { defineConfig } from "@playwright/test";

const url = "http://localhost:3100";

export default defineConfig({
  testDir: "./tests",
  forbidOnly: Boolean(process.env.CI),
  // Uses the installed Chrome, which GitHub's runners also have.
  use: { baseURL: url, channel: "chrome" },
  webServer: {
    command: "yarn start --port 3100",
    url: `${url}/en`,
    reuseExistingServer: !process.env.CI,
  },
});
