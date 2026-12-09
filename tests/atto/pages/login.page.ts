import { Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  readonly path = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

  private readonly usernameField;
  private readonly passwordField;
  private readonly loginButton;

  constructor(protected readonly page: Page) {
    super(page);
    this.usernameField = page.getByPlaceholder('Username');
    this.passwordField = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async open(): Promise<void> {
    await this.page.goto(this.path);
    await this.page.evaluate(() => localStorage.clear());
    await this.page.evaluate(() => sessionStorage.clear());
    await this.page.context().clearCookies();
  }

  async enterUsername(username: string): Promise<void> {
    await this.usernameField.fill(username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordField.fill(password);
  }

  async submit(): Promise<void> {
    await this.loginButton.click();
  }

  async currentUrl(): Promise<string> {
    return this.page.url();
  }
}
