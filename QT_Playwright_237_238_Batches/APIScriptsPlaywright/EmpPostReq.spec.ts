import { test, expect } from '@playwright/test';
import employee from './empdata.json';

test('Create Employee Using Static JSON Data', async ({ request }) => {

    const employee = {
        name: 'Krishna',
        email: 'krishna@gmail.com',
        salary: '50000.00'
    };

    const response = await request.post(
        'https://employee-crud-api-1ubt.onrender.com/employees',
        {
            data: employee
        }
    );

    
    expect(response.status()).toBe(201); //Pass 

    const responseBody = await response.json();

    console.log(responseBody);

    
    // Validate response message
    expect(responseBody.message).toBe('Employee added successfully');

    // Validate employee details
    expect(responseBody.employee.name).toBe(employee.name);
    expect(responseBody.employee.email).toBe(employee.email);
    expect(responseBody.employee.salary).toBe(employee.salary);

});

test.only('Create Employee Using Dynamic JSON Data', async ({ request }) => {

     const response = await request.post(
        'https://employee-crud-api-1ubt.onrender.com/employees',
        {
            data: employee
        }
    );

    
    expect(response.status()).toBe(201); //Pass 

    const responseBody = await response.json();

    console.log(responseBody);

    
    // Validate response message
    expect(responseBody.message).toBe('Employee added successfully');

    // Validate employee details
    expect(responseBody.employee.name).toBe(employee.name);
    expect(responseBody.employee.email).toBe(employee.email);
    expect(responseBody.employee.salary).toBe(employee.salary);

});