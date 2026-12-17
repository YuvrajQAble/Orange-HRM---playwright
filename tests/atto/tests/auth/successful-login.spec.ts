import { test, expect } from "../../fixtures/test.fixture";
import { LoginPage } from "../../pages/login.page";

test("TOK-TC-1 - Successful login with valid credentials", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.enterCredentials('Admin', 'admin123');
    await loginPage.submit();

    // Assertions
    await expect(page).toHaveURL(/.*\/dashboard/);
    await expect(loginPage.dashboardLink).toBeVisible();
});