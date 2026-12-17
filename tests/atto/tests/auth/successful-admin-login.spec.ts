import { test, expect } from "../../fixtures/test.fixture";

test.describe("TOK-TC-1 — Successful login with valid Admin credentials", () => {
  test("should authenticate and redirect to the dashboard with valid Admin credentials", async ({ page, loginPage }) => {
    // Arrange
    await loginPage.open();
    await expect(loginPage.usernameField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    // Act
    await loginPage.signIn("Admin", "admin123");

    // Assert — URL redirected to dashboard
    await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index/);

    // Assert — sidebar navigation is visible (authenticated session)
    await expect(loginPage.sidepanelNavigation).toBeVisible();

    // Assert — Dashboard menu item is visible in the sidebar
    await expect(loginPage.dashboardMenuItem).toBeVisible();

    // Assert — Dashboard link is active in the sidebar
    await expect(loginPage.dashboardLink).toBeVisible();
  });
});
