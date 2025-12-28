import BasePage from "./BasePage";

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.loginLink = page.getByRole('link', { name: 'user Login' });
    this.emailField = page.locator('//*[@id="email"]');
    this.passwordField = page.locator('//form/div[2]/div/div/div/div/span/input');
    this.loginButton = page.locator('//button/span[text()="Login"]');
    this.welcomeMessage = page.locator('//div/main/div[1]/div/div/div[1]/h1');
  }

  async goToLoginPage() {
    await this.loginLink.click();
  }

  async login(email, password) {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }
}

export default LoginPage;
