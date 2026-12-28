/** @type {import('@playwright/test').PlaywrightTestConfig} */
const config = {
  // Uses the installed Chrome, so there is no browser to download.
  use: { channel: 'chrome' },
  webServer: {
    // Not `npm run build`: that also syncs src/contents/data from the sheet.
    command: 'npx vite build && npx vite preview --port 4173 --strictPort',
    port: 4173,
  },
  testDir: 'tests',
  testMatch: /(.+\.)?(test|spec)\.[jt]s/,
};

export default config;
