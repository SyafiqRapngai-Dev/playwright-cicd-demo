import { test, expect } from './fixtures';


test('has title', async ({ playwrightDocsPage }) => {

  // Expect a title "to contain" a substring.
  await expect(playwrightDocsPage.title).toHaveText("Playwright enables reliable web automation for testing, scripting, and AI agents.")
});

test('get started link', async ({ playwrightDocsPage, installationDocsPage, }) => {
  // Click the get started link.
  await playwrightDocsPage.clickGetStarted()

  // Expects page to have a heading with the name of Installation.
  await expect(installationDocsPage.title).toBeVisible();
});
