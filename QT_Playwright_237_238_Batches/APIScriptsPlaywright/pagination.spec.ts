import { test, expect } from '@playwright/test';

test('Pagination', async ({ request }) => {

    const response = await request.get(
        '/employees',
        {
            params: {
                page: 1,
                limit: 5
            }
        }
    );

    console.log('Status Code:', response.status());

    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

    expect(response.status()).toBe(200);

});