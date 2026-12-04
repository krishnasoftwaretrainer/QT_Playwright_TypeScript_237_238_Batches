import { test, expect } from '@playwright/test';

test('Query Parameters - Direct URL', async ({ request }) => {

    // const response = await request.get('/employees?id=24');
    const response = await request.get('/employees?id=37&name=Krishna&email=krishna@gmail.com');

    console.log('Status Code:', response.status());

    console.log('Response:', await response.json());

    expect(response.status()).toBe(200);

});

test.only('Multiple Query Parameters', async ({ request }) => {

    const response = await request.get('/employees', {

        params: {
            id: 37,
            name: 'Krishna',
            email: 'krishna@gmail.com',
            salary: 5000.00

        }

    });

    const responseBody = await response.json();

    console.log(responseBody);

    expect(response.status()).toBe(200);

});
