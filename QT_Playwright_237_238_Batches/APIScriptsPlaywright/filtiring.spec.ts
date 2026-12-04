import { test, expect } from '@playwright/test';
test('Filter Employee By ID', async ({ request }) => {

    //Use query parameters to filter employee by ID
    // const response = await request.get('/employees?id=5');
    //Multiple query parameters can be used to filter employee by ID, name and email
    //GET /employees?id=5&name=Krishna&email=krishna@gmail.com&salary=50000
    const response = await request.get(
        '/employees',
        {
            params: {
                id: 5
                //name: 'Krishna',
               // email: 'krishna@example.com'
            }
        }
    );

    console.log('Status Code:', response.status());

    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

    expect(response.status()).toBe(200);

});