import { test, expect } from "../../fixtures/test.fixture";
import { LoginPage } from "../../pages/login.page";

test("Successful login with valid credentials", async ({ loginPage }) => {
  await loginPage.enterUsername('Admin');
  await loginPage.enterPassword('admin123');
  await loginPage.submit();

  await expect(await loginPage.currentUrl()).toMatch(/\/dashboard\/index/);
});