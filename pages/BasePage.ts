import { Page, Locator } from "@playwright/test";

export class BasePage
{
    readonly page: Page;

    constructor(page: Page)
    {
        this.page= page;
    }

    async clickElement(locator: Locator)
    {
        await locator.click();
    }

    async fillElement(locator: Locator, value: string)
    {
        await locator.fill(value);
    }
    
}