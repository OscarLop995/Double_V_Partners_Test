import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { RegisterPage } from "../pages/RegisterPage";
import { LogoutPage } from "../pages/LogoutPage";
import { LoginPage } from "../pages/LoginPage";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { PasswordResetPage } from "../pages/PasswordResetPage";
import { saveCredentials } from "../utils/CredentialsManager";

test("Full E2E UI Test - OpenCart", async ({ page }) => {
    const home = new HomePage(page);
    const register = new RegisterPage(page);
    const logout = new LogoutPage(page);
    const login = new LoginPage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);
    const passwordReset = new PasswordResetPage(page);

    // Validate to Home Page
    await home.goToHome();
    await expect(page).toHaveURL('https://opencart.abstracta.us/');

    // User Registration
    const credentials = await register.registerUser();
    await expect(page.getByText('Congratulations! Your new')).toBeVisible();
    saveCredentials(credentials);

    // Logout User
    await logout.logoutUser();
    await expect(page.getByText('You have been logged off your account. It is now safe to leave the computer.')).toBeVisible();

    // Password Reset
    await passwordReset.resetPassword(credentials.email);
    await expect(page.getByText('An email with a confirmation')).toBeVisible();

    // User Login
    await login.loginUser(credentials.email, credentials.password);
    await expect(page.getByRole('heading', { name: 'My Orders' })).toBeVisible();

    // See Laptops
    await product.goToLaptops();
    await expect(page.getByRole('heading', { name: 'Laptops & Notebooks' })).toBeVisible();

    // Add Product to Cart
    await product.addProductToCart("MacBook Pro");
    await expect(page.getByRole('button', { name: ' 1 item(s) - $' })).toBeVisible();

    // Add Samsung Galaxy to Cart via Search
    await product.searchAndAddToCart("Samsung Galaxy");
    await expect(page.locator('#cart').getByText('Samsung Galaxy Tab')).toBeVisible();

    // Remove MacBook Pro from Cart
    await cart.openCart();
    await cart.removeProduct("MacBook Pro");
    await expect(page.locator('#content').getByText('MacBook Pro')).not.toBeVisible();

    // Add another Samsung Galaxy to Cart
    await cart.updateQuantity("Samsung Galaxy Tab", 2);
    await expect(page.getByText('Success: You have modified')).toBeVisible();
    await checkout.fillBillingDetails();
    //await checkout.continueBilling();
    await checkout.continueShippingDetails();
    await checkout.continueShippingMethod();
    await checkout.agreeTerms();
    await checkout.continuePayment();
    await checkout.confirmOrder();
    await expect(page.locator('#content h1')).toHaveText('Your order has been placed!');
});