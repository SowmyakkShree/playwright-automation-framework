
import { test, expect } from '../Fixtures/base-test';

test('Verify login page is accessible', async ({ loginPage }) => {

    await loginPage.goto();

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

});


test('Verify successful login', async ({ authenticatedPage, page }) => {

    // Login is already completed by the fixture

    await expect(page).toHaveURL(/inventory/);

    await expect(page.getByText('Products')).toBeVisible();

});
