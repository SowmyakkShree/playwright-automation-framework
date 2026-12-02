
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

type MyFixtures = {
    loginPage: LoginPage;
    authenticatedPage: LoginPage;
    inventoryPage: InventoryPage;
    authenticatedInventoryPage: InventoryPage;
    cartPage: CartPage;
};

export const test = base.extend<MyFixtures>({

    // Creates LoginPage object
    loginPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);

        await use(loginPage);
    },

    // Automatically logs in before the test
    authenticatedPage: async ({ loginPage }, use) => {

        await loginPage.goto();

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );
         await use(loginPage);
    },
        
        inventoryPage: async ({ page }, use) => {

        const inventoryPage = new InventoryPage(page);

        await use(inventoryPage);
       
    },

    authenticatedInventoryPage: async ({ authenticatedPage, page }, use) => {

    const inventoryPage = new InventoryPage(page);

    await use(inventoryPage);
},

cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
}

});

export { expect };
