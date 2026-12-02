
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {

    readonly productItems: Locator;
    readonly cartButton: Locator;
    readonly sortDropdown: Locator;
    readonly productPrices: Locator;

    constructor(page: Page) {
        super(page);

        this.productItems = page.locator('.inventory_item');
        this.cartButton = page.locator('.shopping_cart_link');
        this.sortDropdown = page.locator('.product_sort_container');
        this.productPrices = page.locator('.inventory_item_price');
    }

    async addProductToCart(productName: string) {

        const product = this.productItems.filter({
            hasText: productName
        });

        await product.getByRole('button', {
            name: 'Add to cart'
        }).click();
    }

    async openCart() {
        await this.cartButton.click();
    }

    async sortProductsByPriceLowToHigh() {
        await this.sortDropdown.selectOption('lohi');
    }

    async getCartCount() {
    return await this.page.locator('.shopping_cart_badge').textContent();
}





}
