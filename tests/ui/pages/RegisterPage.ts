import { Page } from "@playwright/test";
import { generateRandomEmail, generateRandomPassword } from "../utils/credentialsGenerator";

export class RegisterPage {
    constructor(private page: Page) {}

    // Registrar usuario y devolver las credenciales generadas
    async registerUser() {
        const email = generateRandomEmail();
        const password = generateRandomPassword();

        await this.page.getByRole('link', { name: ' My Account' }).click();
        await this.page.getByRole('link', { name: 'Register' }).click();
        await this.page.fill("#input-firstname", "Oscar");
        await this.page.fill("#input-lastname", "QA");
        await this.page.fill("#input-email", email);
        await this.page.fill("#input-telephone", "3123456789");
        await this.page.fill("#input-password", password);
        await this.page.fill("#input-confirm", password);
        await this.page.click("input[name='agree']");
        await this.page.click("input[value='Continue']");

        return { email, password };
    }
}