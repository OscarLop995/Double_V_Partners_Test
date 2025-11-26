import { Page } from "@playwright/test";

export class LoginPage {
    constructor(private page: Page) {}

    async loginUser(email: string, password: string) {
        await this.page.getByRole('link', { name: ' My Account' }).click();
        await this.page.locator('#top-links').getByRole('link', { name: 'Login' }).click();
        await this.page.fill("#input-email", email);
        await this.page.fill("#input-password", password);
        await this.page.click("input[value='Login']");
    }
}