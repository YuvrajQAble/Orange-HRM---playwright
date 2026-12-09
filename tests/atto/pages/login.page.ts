import { Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  readonly path = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
  private readonly usernameInput;
  private readonly passwordInput;
  private readonly loginButton;

  constructor(protected readonly page: Page) {
    super(page);
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async open() {
    await this.page.goto(this.path);
  }

  async enterUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async submit() {
    await this.loginButton.click();
  }

  async currentUrl(): Promise<string> {
    return this.page.url();
  }
}
