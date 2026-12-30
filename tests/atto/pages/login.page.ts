import { Page, Locator } from "@playwright/test";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  readonly path = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

  readonly loginHeading: Locator = this.page.getByRole("heading", { name: "Login" });
  readonly usernameInput: Locator = this.page.getByPlaceholder("Username");
  readonly passwordInput: Locator = this.page.getByPlaceholder("Password");
  readonly loginButton: Locator = this.page.getByRole("button", { name: "Login" });

  readonly sideNavigation: Locator = this.page.getByRole("navigation", { name: "Sidepanel" });
  readonly dashboardMenuItem: Locator = this.page.locator(
    "aside.oxd-sidepanel > nav.oxd-navbar-nav > div.oxd-sidepanel-body:nth-of-type(2) > ul.oxd-main-menu > li.oxd-main-menu-item-wrapper:nth-of-type(8)"
  );
  readonly userDropdown: Locator = this.page.locator(
    "header.oxd-topbar > div.oxd-topbar-header:nth-of-type(1) > div.oxd-topbar-header-userarea:nth-of-type(3) > ul > li.oxd-userdropdown"
  );

  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.page.goto(this.path);
  }

  async enterUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async submitLogin(): Promise<void> {
    await this.loginButton.click();
  }
}
