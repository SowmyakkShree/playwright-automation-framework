import {
    test as base,
    expect,
    APIRequestContext
} from '@playwright/test';

type MyFixtures = {
    apiContext: APIRequestContext;
};

export const test = base.extend<MyFixtures>({

    apiContext: async ({ playwright }, use) => {

        const apiContext = await playwright.request.newContext({
            baseURL: 'https://api.example.com',

            extraHTTPHeaders: {
                'Accept': 'application/json'
            }
        });

        await use(apiContext);

        await apiContext.dispose();
    }

});

export { expect };