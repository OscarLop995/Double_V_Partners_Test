import { Page } from "@playwright/test";

export class CheckoutPage {
    constructor(private page: Page) {}

    async fillBillingDetails() {
        await this.page.getByRole('link', { name: 'Checkout', exact: true }).click();
        await this.page.fill('#input-payment-firstname', 'Oscar');
        await this.page.fill('#input-payment-lastname', 'QA');
        await this.page.fill('#input-payment-address-1', '123 Test St');
        await this.page.fill('#input-payment-city', 'Bogota');
        await this.page.fill('#input-payment-postcode', '110111');
        await this.page.selectOption('#input-payment-country', { label: 'Colombia' });
        await this.page.selectOption('#input-payment-zone', { label: 'Bogota D.C.' });
    }

    async continueBilling() {
        await this.page.click('#button-payment-address');
    }

    async continueShippingDetails() {
        await this.page.getByRole('button', { name: 'Continue' }).click();
    }

    async continueShippingMethod() {
        await this.page.getByRole('button', { name: 'Continue' }).click();
    }

    async agreeTerms() {
        await this.page.check('input[name="agree"]');
        await this.page.getByRole('button', { name: 'Continue' }).click();
    }

    async continuePayment() {
        await this.page.click('#button-payment-method');
    }

    async confirmOrder() {
        await this.page.click('#button-confirm');
    }
}