import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { DashboardPage } from "../pages/dashboard.page";

/**
 * The single entry point every spec imports. Register page objects here as you create them, so
 * a spec receives ready-made objects instead of constructing them:
 *
 *   import { test, expect } from "./test.fixture";
 *   test("...", async ({ loginPage }) => { await loginPage.open(); });
 */
export interface Fixtures {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
}

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
});

export { expect };
