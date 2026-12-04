import { test, expect } from '@playwright/test';

test('Get Employee Using Path Parameter', async ({ request }) => {

    // const response = await request.get(
    //     'https://employee-crud-api-1ubt.onrender.com/employees/24'
    // );

    const response = await request.get('/employees/24'); // Using baseURL from playwright.config.ts

    console.log('Status Code:', response.status());

    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

    expect(response.status()).toBe(200);

    expect(responseBody.employee.id).toBe(24);

});

test.only('Get Employee Using Dynamic Path Parameter', async ({ request }) => {

    let employeeId: number = 25;

    const response = await request.get(`/employees/${employeeId}`);

    const responseBody = await response.json();

    console.log(responseBody);

    expect(response.status()).toBe(200);

    expect(responseBody.employee.id).toBe(employeeId);

});
