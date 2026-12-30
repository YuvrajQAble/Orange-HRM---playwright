import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { ApplyLeavePage } from "../pages/apply-leave.page";
import { MyLeavePage } from "../pages/my-leave.page";

export interface Fixtures {
  loginPage: LoginPage;
  applyLeavePage: ApplyLeavePage;
  myLeavePage: MyLeavePage;
}

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  applyLeavePage: async ({ page }, use) => { await use(new ApplyLeavePage(page)); },
  myLeavePage: async ({ page }, use) => { await use(new MyLeavePage(page)); },
});

export { expect };
