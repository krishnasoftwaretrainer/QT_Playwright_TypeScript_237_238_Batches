import { test, expect } from '@playwright/test';

test('Validate API Cookies', async ({ request }) => {

    const response = await request.get(
        // 'https://employee-crud-api-1ubt.onrender.com/employees/24'
        'https://www.google.com/'
    );

    console.log('Status Code:', response.status());

    // Get response headers
     const headers = response.headers();
    console.log('Response Headers:', headers);

    // Get Set-Cookie header
    const cookies = headers['set-cookie'];
    console.log('Cookies:', cookies);
     //Validate cookie
   expect(cookies).toBeDefined();


});