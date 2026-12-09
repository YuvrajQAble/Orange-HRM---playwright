import { BasePage } from "./base.page";
import { Locator, Page } from "@playwright/test";

export class LoginPage extends BasePage {
  readonly path = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

  private readonly usernameField: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;

  constructor(protected readonly page: Page) {
    super(page);
    this.usernameField = page.getByPlaceholder('Username');
    this.passwordField = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async open() {
    await this.page.goto(this.path);
  }

  async enterUsername(username: string) {
    await this.usernameField.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordField.fill(password);
  }

  async submit() {
    await this.loginButton.click();
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}
