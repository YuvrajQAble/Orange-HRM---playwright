import { Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
    readonly path = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
    private readonly usernameField = this.page.getByPlaceholder('Username');
    private readonly passwordField = this.page.getByPlaceholder('Password');
    private readonly loginButton = this.page.getByRole('button', { name: 'Login' });
    public readonly dashboardLink = this.page.locator('aside.oxd-sidepanel > nav.oxd-navbar-nav > div.oxd-sidepanel-body:nth-of-type(2) > ul.oxd-main-menu > li.oxd-main-menu-item-wrapper:nth-of-type(8)');

    constructor(page: Page) {
        super(page);
    }

    async open(): Promise<void> {
        await this.page.goto(this.path);
    }

    async enterCredentials(username: string, password: string): Promise<void> {
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
    }

    async submit(): Promise<void> {
        await this.loginButton.click();
    }
}
