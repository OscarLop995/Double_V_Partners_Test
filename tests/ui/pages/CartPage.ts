import { Page } from "@playwright/test";

export class CartPage {
    constructor(private page: Page) {}

    async openCart() {
        await this.page.click('#top-links a[title="Shopping Cart"]');
    }

    async removeProduct(productName: string) {
        await this.page.locator(`#content td:has-text("${productName}") ~ td button[data-original-title="Remove"]`).click();
    }

    async updateQuantity(productName: string, quantity: number) {
        const qtyInput = this.page.locator(`#content td:has-text("${productName}") ~ td input`);
        await qtyInput.fill(quantity.toString());
        await this.page.click(`#content td:has-text("${productName}") ~ td button[data-original-title="Update"]`);
    }
}