import { test, expect } from '@playwright/test';


test('Delete Employee Using Static ID', async ({ request }) => {

    // DELETE Request
    const response = await request.delete(
        'https://employee-crud-api-1ubt.onrender.com/employees/108'
    );

    // Validate Status Code
    expect(response.status()).toBe(200);

    // Convert Response into JSON
    const responseBody = await response.json();

    console.log(responseBody);

    console.log('Employee Deleted Successfully');

});   

test('Delete Employee Using Dynamic ID', async ({ request }) => {

    // Dynamic Employee ID
    let employeeId = 106;

    // DELETE Request
    const response = await request.delete(
        `https://employee-crud-api-1ubt.onrender.com/employees/${employeeId}`
    );

    // Validate Status Code
    expect(response.status()).toBe(200);

    // Response JSON
    const responseBody = await response.json();

    console.log(responseBody);

    console.log(`Employee ${employeeId} Deleted Successfully`);

});

test.only('Delete Multiple Employees Using Array', async ({ request }) => {

    // Static Employee IDs
    const employeeIds = [105, 106, 107];

    // Iterate through employee IDs
    for (const employeeId of employeeIds) {

        // DELETE Request
        const response = await request.delete(
            `https://employee-crud-api-1ubt.onrender.com/employees/${employeeId}`
        );

        // Validate Status Code
        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        console.log(responseBody);

        console.log(`Employee ${employeeId} Deleted Successfully`);

    }

});