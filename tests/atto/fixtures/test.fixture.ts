import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";

export interface Fixtures {
  loginPage: LoginPage;
}

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await use(loginPage);
  },
});

export { expect };