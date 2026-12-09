import { test, expect } from "../../fixtures/test.fixture";


test("TES-TC-1 — Successful login with valid credentials", async ({ loginPage }) => {
  await loginPage.open();

  await loginPage.enterUsername("Admin");
  await loginPage.enterPassword("admin123");
  await loginPage.submit();

  await expect(loginPage.getCurrentUrl()).resolves.toMatch(/\/dashboard\/index/);
});
