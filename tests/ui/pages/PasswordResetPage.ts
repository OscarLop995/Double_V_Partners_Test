import { Page } from "@playwright/test";

export class PasswordResetPage {
    constructor(private page: Page) {}

    async resetPassword(email: string) {
        await this.page.getByRole('link', { name: ' My Account' }).click();
        await this.page.locator('#top-links').getByRole('link', { name: 'Login' }).click();
        await this.page.locator('#content').getByRole('link', { name: 'Forgotten Password' }).click();
        await this.page.fill("#input-email", email);
        await this.page.click("input[value='Continue']");
        // validar mensaje de envío de email
        await this.page.getByText("An email with a confirmation link has been sent your email address").waitFor();
    }
}