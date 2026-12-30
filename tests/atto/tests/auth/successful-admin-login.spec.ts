import { test, expect } from "../../fixtures/test.fixture";

test.describe("PRO-TC-1 — Successful login with valid Admin credentials", () => {
  test("should authenticate Admin and redirect to the dashboard", async ({ loginPage }) => {
    // Arrange — open the login page
    await loginPage.open();

    // Assert — login page preconditions
    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    expect(await loginPage.currentUrl()).toContain("/auth/login");

    // Act — enter credentials
    await loginPage.enterUsername("Admin");
    await expect(loginPage.usernameInput).toHaveValue("Admin");

    await loginPage.enterPassword("admin123");
    await expect(loginPage.passwordInput).toHaveAttribute("type", "password");

    // Act — submit and wait for dashboard element before any URL assertion
    await loginPage.submitLogin();

    // Assert — wait for side navigation to be visible; this confirms navigation is complete
    await expect(loginPage.sideNavigation).toBeVisible();

    // Assert — URL is now stable on the dashboard
    expect(await loginPage.currentUrl()).toContain("/dashboard/index");

    // Assert — remaining dashboard elements
    await expect(loginPage.dashboardMenuItem).toBeVisible();

    // Assert — user dropdown is visible and contains 'Will Smith'
    await expect(loginPage.userDropdown).toBeVisible();
    await expect(loginPage.userDropdown).toContainText("Will Smith");
  });
});
