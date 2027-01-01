import { Page, Locator } from "@playwright/test";

export class LoginPage {
  readonly path = "/web/index.php/auth/login";

  readonly usernameField: Locator;
  readonly passwordField: Locator;
  readonly loginButton: Locator;

  constructor(protected readonly page: Page) {
    this.usernameField = page.getByPlaceholder("Username");
    this.passwordField = page.getByPlaceholder("Password");
    this.loginButton = page.getByRole("button", { name: "Login" });
  }

  async open(): Promise<void> {
    await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await this.page.waitForURL(/\/web\/index\.php\/auth\/login/);
  }

  currentUrl(): string {
    return this.page.url();
  }

  async signIn(username: string, password: string): Promise<void> {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
    await this.page.waitForURL((url) => url.pathname.includes("/dashboard/index"));
  }
}
