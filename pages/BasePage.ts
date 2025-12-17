import { Page } from '@playwright/test';

export class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async isElementVisible(selector: string): Promise<boolean> {
        return await this.page.isVisible(selector);
    }

    async waitForVisible(locator: ReturnType<Page['locator']>): Promise<void> {
        await locator.waitFor({ state: 'visible' });
    }

    async fillTextBox(locator: ReturnType<Page['locator']>, text: string): Promise<void> {
        await locator.fill(text);
    }

    async clickElement(locator: ReturnType<Page['locator']>): Promise<void> {
        await locator.click();
    }

    async navigateToURL(url: string) {
        await this.page.goto(url);
    }

    async getCurrentUrl(): Promise<string> {
        return this.page.url();
    }

    async validateCurrentURL(url: string): Promise<boolean> {
        try{
            await this.page.waitForLoadState('load');
            const currentUrl = await this.getCurrentUrl();
            return currentUrl.includes(url);
        } catch (error) {
            console.error('Error checking if user is on Employer Services page:', error);
            return false;
        }
    }
}