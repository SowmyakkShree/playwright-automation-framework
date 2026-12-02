import { test, expect } from '@playwright/test';

test('POST request - Create a post', async ({ request }) => {

    const response = await request.post(
        'https://jsonplaceholder.typicode.com/posts',
        {
            data: {
                title: 'Playwright Learning',
                body: 'Learning API automation',
                userId: 1
            }
        }
    );

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    expect(responseBody.title).toBe('Playwright Learning');
    expect(responseBody.body).toBe('Learning API automation');
    expect(responseBody.userId).toBe(1);

    console.log(responseBody);

});