import { test, expect } from '@playwright/test';


test('Update Employee Using Put Request', async ({ request }) => {

    const employee = {
        name: 'Murali Mohan',
              "email": "muralimohan@gmail.com",
               "salary": "50000"
    };

    const response = await request.put(
        'https://employee-crud-api-1ubt.onrender.com/employees/108',
        {
            data: employee
        }
    );

    
    expect(response.status()).toBe(200); //Pass 

    const responseBody = await response.json();

    console.log(responseBody);

    
    // Validate response message
    expect(responseBody.message).toBe('Employee updated successfully');

    // Validate employee details
    expect(responseBody.employee.name).toBe(employee.name);


});

test.only('Update Employee Data Using Patch Request', async ({ request }) => {

    const employee = {
        name: 'Murali'
   
    };

    const response = await request.patch(
        'https://employee-crud-api-1ubt.onrender.com/employees/108',
        {
            data: employee
        }
    );

    
    expect(response.status()).toBe(200); //Pass 

    const responseBody = await response.json();

    console.log(responseBody);

    
    // Validate response message
    expect(responseBody.message).toBe('Employee partially updated successfully');

    // Validate employee details
    expect(responseBody.employee.name).toBe(employee.name);


});