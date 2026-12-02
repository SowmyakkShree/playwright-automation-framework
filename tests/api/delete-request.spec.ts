import { test, expect } from '@playwright/test';

test('DELETE request - Delete a post', async ({ request }) => {

    const response = await request.delete(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    expect(response.status()).toBe(200);

    console.log('Status:', response.status());

});