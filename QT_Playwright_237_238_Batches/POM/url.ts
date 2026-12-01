import { Page } from '@playwright/test';
import dotenv from 'dotenv';

export class BaseURL {

    page: Page;

    constructor(page: Page) {
        this.page = page;

        // Read .env file from root directory
        //dotenv.config();
  dotenv.config({ path: './POM/.env' });
    }

    async openApplication() {

        // Read URL from .env file
        await this.page.goto(process.env.URL!);

    }
}
