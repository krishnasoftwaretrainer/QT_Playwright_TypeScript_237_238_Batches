import { test, expect } from '@playwright/test';

test.only('Get Single Employee Details', async ({ request }) => {

const response = await request.get(
        'https://employee-crud-api-1ubt.onrender.com/employees/108'
    );

    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');

    const responseBody = await response.json();
    console.log(responseBody);

    expect(responseBody.message).toBe('Employee retrieved successfully');
    expect(responseBody.employee.id).toBe(108);
});

test('Get All Employee Details', async ({ request }) => {

const response = await request.get(
        'https://employee-crud-api-1ubt.onrender.com/employees'
    );

    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');

    const responseBody = await response.json();
    console.log(responseBody);

    expect(responseBody.message).toBe('Employees retrieved successfully');
   
});