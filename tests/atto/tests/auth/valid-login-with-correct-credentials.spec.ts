import { test, expect } from "../../fixtures/test.fixture";

test.describe('Valid Login with Correct Credentials', () => {
  test('User should be able to log in with valid credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.enterUsername('Admin');
    await loginPage.enterPassword('admin123');
    await loginPage.submit();

    // Assert redirection to dashboard
    await expect(loginPage.currentUrl()).resolves.toContain('/dashboard/index');
  });
});
