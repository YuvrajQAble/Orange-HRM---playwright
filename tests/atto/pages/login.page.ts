import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  readonly path = "/web/index.php/auth/login";

  readonly usernameField: Locator = this.page.getByPlaceholder("Username");
  readonly passwordField: Locator = this.page.getByPlaceholder("Password");
  readonly loginButton: Locator = this.page.getByRole("button", { name: "Login" });
  readonly sidepanelNavigation: Locator = this.page.getByRole("navigation", { name: "Sidepanel" });
  readonly dashboardMenuItem: Locator = this.page.locator(
    "aside.oxd-sidepanel > nav.oxd-navbar-nav > div.oxd-sidepanel-body:nth-of-type(2) > ul.oxd-main-menu > li.oxd-main-menu-item-wrapper:nth-of-type(8)"
  );
  readonly dashboardLink: Locator = this.page.getByRole("link", { name: "Dashboard" });

  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  }

  async signIn(username: string, password: string): Promise<void> {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }
}
