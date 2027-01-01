import { test, expect } from "../../fixtures/test.fixture";
import { LoginPage } from "../../pages/login.page";
import { DashboardPage } from "../../pages/dashboard.page";
import { getCredential } from "../../utils/tesbo-vault";

test(
  "PRO-TC-2: Successful login with valid credentials redirects to Dashboard at /web/index.php/dashboard/index",
  async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    // Arrange — navigate to the login page
    await loginPage.open();

    // Assert — login page is displayed with all expected fields
    await expect(loginPage.usernameField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    // Act — fill credentials and submit
    const cred = await getCredential("Login from Atlas's card (Admin)");
    await loginPage.signIn(cred.username, cred.password);

    // Assert — redirected to Dashboard
    await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index/);
    await expect(dashboardPage.dashboardNavLink).toBeVisible();
    await expect(dashboardPage.adminNavLink).toBeVisible();
    await expect(dashboardPage.sidebarDashboardItem).toContainText("Dashboard");
  }
);
