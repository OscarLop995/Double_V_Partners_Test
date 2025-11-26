import { Page } from "@playwright/test";

export class HomePage {
    constructor(private page: Page) {}

    async goToHome() {
        await this.page.goto("https://opencart.abstracta.us");
    }

    async goToRegister() {
        await this.page.click("text=My Account");
        await this.page.click("text=Register");
    }

    async goToLogin() {
        await this.page.click("text=My Account");
        await this.page.click("text=Login");
    }

    async goToForgotPassword() {
        await this.page.click("text=My Account");
        await this.page.click("text=Login");
        await this.page.click("text=Forgotten Password");
    }

    async openLaptopsMenu() {
        await this.page.hover("a[href*='category&path=18']");
        await this.page.click("text=Show All Laptops & Notebooks");
    }

    async searchProduct(productName: string) {
        await this.page.fill("input[name='search']", productName);
        await this.page.click("button.btn.btn-default.btn-lg");
    }
}