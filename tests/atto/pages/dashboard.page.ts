import { Page, Locator } from "@playwright/test";

export class DashboardPage {
  readonly path = "/web/index.php/dashboard/index";

  readonly dashboardNavLink: Locator;
  readonly adminNavLink: Locator;
  readonly sidebarDashboardItem: Locator;

  constructor(protected readonly page: Page) {
    this.dashboardNavLink = page.getByRole("link", { name: "Dashboard" });
    this.adminNavLink = page.getByRole("link", { name: "Admin" });
    this.sidebarDashboardItem = page.locator(
      "aside.oxd-sidepanel > nav.oxd-navbar-nav > div.oxd-sidepanel-body:nth-of-type(2) > ul.oxd-main-menu > li.oxd-main-menu-item-wrapper:nth-of-type(8)"
    );
  }

  async open(): Promise<void> {
    await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    await this.page.waitForURL(/\/web\/index\.php\/dashboard\/index/);
  }

  currentUrl(): string {
    return this.page.url();
  }
}
