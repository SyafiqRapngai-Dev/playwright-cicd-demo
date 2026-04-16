import { test as base, expect } from "@playwright/test"
import { PlaywrightDocsPage } from "./pages/PlaywrightDocsPage"
import { InstallationDocsPage } from "./pages/InstallationDocsPage"

type MyFixtures = {
    playwrightDocsPage: PlaywrightDocsPage
    installationDocsPage: InstallationDocsPage
}

export const test = base.extend<MyFixtures>({
    playwrightDocsPage: async ({ page }, use) => {
        const docsPage = new PlaywrightDocsPage(page)
        await docsPage.navigate()
        await use(docsPage) // hand it to the test
        // any teardown goes here, after use()
    },
    installationDocsPage: async ({ page }, use) => {
        const installationPage = new InstallationDocsPage(page)
        await use(installationPage)
    }
})

export { expect }