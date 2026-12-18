import type { LoginPage } from './LoginPage';

export class LoginPageSteps {
  constructor(private readonly loginPage: LoginPage) {}

  async submitLoginForm(email: string, password: string): Promise<void> {
    await this.loginPage.fillEmail(email);
    await this.loginPage.fillPassword(password);
    await this.loginPage.submit();
  }
}
