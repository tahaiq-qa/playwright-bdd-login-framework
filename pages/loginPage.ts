import { Page } from "@playwright/test";
import { ENV } from "../config/environment";

export class LoginPage {

    constructor(private page: Page) {}

    async navigate() {
       await this.page.goto(ENV.baseURL);
    }

    async enterUsername(username: string) {
        await this.page.fill("#user-name", username);
    }

    async enterPassword(password: string) {
        await this.page.fill("#password", password);
    }

    async clickLogin() {
        await this.page.click("#login-button");
    }

    async getErrorMessage() {
        return this.page.textContent("[data-test='error']");
    }
}