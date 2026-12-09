import { Page } from 'playwright';
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  protected readonly path = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";
  
  private readonly usernameInput = this.page.getByPlaceholder('Username');
  private readonly passwordInput = this.page.getByPlaceholder('Password');
  private readonly loginButton = this.page.getByRole('button', { name: 'Login' });

  // Dashboard menu item assertion locator
  get dashboardMenuItem() {
    return this.page.locator('aside.oxd-sidepanel > nav.oxd-navbar-nav > div.oxd-sidepanel-body:nth-of-type(2) > ul.oxd-main-menu > li.oxd-main-menu-item-wrapper:nth-of-type(8)');
  }

  async signIn(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}