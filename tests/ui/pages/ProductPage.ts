import { Page } from "@playwright/test";

export class ProductPage {
    constructor(private page: Page) {}

    async goToLaptops() {
        await this.page.hover('a:has-text("Laptops & Notebooks")');
        await this.page.click('a:has-text("Show All Laptops & Notebooks")');
    }

    async addProductToCart(productName: string) {
        await this.page.locator(`text=${productName}`).first().click();
        await this.page.click('#button-cart');
    }

    async searchAndAddToCart(productName: string) {
        await this.page.fill('input[name="search"]', productName);
        await this.page.press('input[name="search"]', 'Enter');
        await this.page.click(`text=${productName}`);
        await this.page.getByRole('link', { name: 'Samsung Galaxy Tab' }).first().click();
        await this.page.getByRole('button', { name: 'Add to Cart' }).click();
        await this.page.getByRole('button', { name: ' 2 item(s) - $' }).click();
    }
}