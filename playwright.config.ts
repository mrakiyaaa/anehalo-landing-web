import { defineConfig, devices } from "@playwright/test";

const PORT = 4173;

// Tests the static export, so run `npm run build` first. `npm run test:e2e` does both.
export default defineConfig({
  testDir: "tests/e2e",
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL: `http://localhost:${PORT}`, contextOptions: { reducedMotion: "reduce" } },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `npx vite preview --outDir out --port ${PORT} --strictPort`,
    port: PORT,
    reuseExistingServer: !process.env.CI,
  },
});
