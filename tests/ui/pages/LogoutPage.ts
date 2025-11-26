import { Page } from "@playwright/test";

export class LogoutPage {
    constructor(private page: Page) {}

    async logoutUser() {
        await this.page.getByRole('link', { name: ' My Account' }).click();
        await this.page.locator('#top-links').getByRole('link', { name: 'Logout' }).click();
    }
}