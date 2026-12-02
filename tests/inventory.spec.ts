
import { test, expect } from '../Fixtures/base-test';

// Runs before every test
test.beforeEach(async ({ page }) => {
    console.log('Starting test...');
});

// Runs after every test
test.afterEach(async ({}, testInfo) => {
    console.log(`Test: ${testInfo.title}`);
    console.log(`Status: ${testInfo.status}`);
    console.log(`Expected: ${testInfo.expectedStatus}`);
});

test('Verify products sorted by price low to high', async ({ authenticatedInventoryPage }) => {

    await authenticatedInventoryPage.sortProductsByPriceLowToHigh();

    const prices = await authenticatedInventoryPage.productPrices.allTextContents();

    const numericPrices = prices.map(price =>
        Number(price.replace('$', ''))
    );

    const sortedPrices = [...numericPrices].sort((a, b) => a - b);

    expect(numericPrices).toEqual(sortedPrices);
});

test('Verify cart count after adding two products', async ({ authenticatedInventoryPage }) => {

    await authenticatedInventoryPage.addProductToCart('Sauce Labs Backpack');

    await authenticatedInventoryPage.addProductToCart('Sauce Labs Bike Light');

    const cartCount = await authenticatedInventoryPage.getCartCount();

    expect(cartCount).toBe('2');
});


test('Verify product removal from cart', async ({
    authenticatedInventoryPage,
    cartPage
}) => {

    await authenticatedInventoryPage.addProductToCart('Sauce Labs Backpack');
    await authenticatedInventoryPage.addProductToCart('Sauce Labs Bike Light');

    await authenticatedInventoryPage.openCart();

    await cartPage.removeProduct('Sauce Labs Backpack');

    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItems).toContainText('Sauce Labs Bike Light');

});
