import { test, expect } from "../../fixtures/test.fixture";

test("TES-TC-1: Successful Login with Valid Credentials", async ({ loginPage }) => {
  // Arrange: Ensure we are on the login page
  await loginPage.open();

  // Act: Perform login
  await loginPage.enterUsername("Admin");
  // Correct password based on verified data
  await loginPage.enterPassword("admin");
  await loginPage.submit();

  // Assert: Verify redirection to the dashboard
  await expect(loginPage.currentUrl()).resolves.toContain("/index.php/dashboard");
});
