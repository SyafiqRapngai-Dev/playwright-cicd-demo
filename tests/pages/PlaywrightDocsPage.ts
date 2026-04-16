import { type Page, type Locator } from "@playwright/test";

export class PlaywrightDocsPage {
    readonly page: Page

    readonly title: Locator
    readonly getStartedLink: Locator

    constructor(page: Page) {
        this.page = page

        this.title = this.page.getByRole('heading', { level: 1 })
        this.getStartedLink = this.page.getByRole('link', { name: 'Get started' })
    }

    async navigate() {
        await this.page.goto('https://playwright.dev/')
    }

    async clickGetStarted() {
        await this.getStartedLink.click()
    }
}