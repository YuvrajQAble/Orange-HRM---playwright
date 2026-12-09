import { test, expect } from "../../fixtures/test.fixture";
import { LoginPage } from "../../pages/login.page";

// This test verifies that a user can successfully log in with valid credentials
// and is redirected to the dashboard page upon login.
test("TES-TC-1: Successful Login with Valid Credentials", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();

  // Arrange: Navigate to the login page is handled in the fixture
  const username = "Admin";
  const password = "admin123";

  // Act: Sign in with valid credentials
  await loginPage.signIn(username, password);

  // Assert: Verify redirection to the dashboard and visibility of the dashboard menu
  await expect(page).toHaveURL(/.*\/dashboard\/index.*/);
  await expect(loginPage.dashboardMenuItem).toBeVisible();
});
