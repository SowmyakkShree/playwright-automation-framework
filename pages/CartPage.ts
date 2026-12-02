
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {

    readonly cartItems: Locator;
    readonly removeButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(page: Page) {
        super(page);

        this.cartItems = page.locator('.cart_item');
        this.removeButton = page.getByRole('button', { name: 'Remove' });
        this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    }

    async removeProduct(productName: string) {
        const product = this.cartItems.filter({ hasText: productName });

        await product.getByRole('button', { name: 'Remove' }).click();
    }
}
