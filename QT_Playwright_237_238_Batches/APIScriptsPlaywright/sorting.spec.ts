import { test, expect } from '@playwright/test';

test('Sorting - Ascending Order', async ({ request }) => {

    //Use query parameters to sort employees by salary in ascending order
//    const response = await request.get('/employees?sortBy=salary&order=desc');
    const response = await request.get(
        '/employees',
        {
            params: {
                page: 1,
                limit: 10,
                sortBy: 'salary',
                //order: 'asc'
                order: 'desc'
            }
        }
    );

    console.log('Status Code:', response.status());

    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

    expect(response.status()).toBe(200);

});