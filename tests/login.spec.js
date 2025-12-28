import { test, expect } from '@playwright/test';
import LoginPage from '../Pages/loginPage';

test.describe('Login Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToHomePage();
  });

  test('should login successfully with valid credentials', async () => {
    await loginPage.goToLoginPage();
    await loginPage.login('komaljha5567@gmail.com', 'Password@123');
    await expect(loginPage.welcomeMessage).toBeVisible(); // Assertion in the test file
  });
});
