import { test, expect } from '@playwright/test';
import { Server } from 'node:http';

test('Get Single Response Header', async ({ request }) => {

    const response = await request.get('/employees',
        {
            params: {
                name: 'Ajit Rao',
                id: 24
            }
        }
    );

    const headercontenttype = response.headers()['content-type'];
    const headercontentlength = response.headers()['content-length'];
    const headerdate = response.headers()['date'];
    const headerstatus = response.headers()['status'];

    console.log('Content-Type:', headercontenttype);
    console.log('Content-Length:', headercontentlength);
    console.log('Date:', headerdate);
    console.log('Status Code:', response.status());

});

test.only('Validate Single Response Header', async ({ request }) => {

    const response = await request.get('/employees',
        {
            params: {
                name: 'Ajit Rao',
                id: 24
            }
        }
    );

    const headers = response.headers();

    console.log('Headers:', headers);
    
    // expect(headers['content-type']).toContain('application/json'); //Partial match of the header value
        expect(headers['content-type']).toBe('application/json; charset=utf-8'); //Compare exact value of the header
        expect(headers['content-length']).toBe('109'); //Compare exact value of the header
        expect(headers['date']).toBeTruthy();
        // expect(headers['status']).toBeTruthy();
        expect(response.status()).toBe(200);
        expect(headers['server']).toBe('cloudflare');

});