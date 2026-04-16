import { type Page, type Locator } from "@playwright/test";

export class InstallationDocsPage {
    readonly page: Page

    readonly title: Locator

    constructor(page: Page) {
        this.page = page

        this.title = this.page.getByRole('heading', { name: 'Installation', level: 1 })
    }

    async navigate() {
        await this.page.goto('https://playwright.dev/')
    }
}