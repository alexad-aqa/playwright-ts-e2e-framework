import { SignUpPage } from './SignUpPage';

export class SignUpPageSteps {
  constructor(private readonly signUpPage: SignUpPage) {}

  async submitSignUpForm(username: string, email: string, password: string): Promise<void> {
    await this.signUpPage.fillUsername(username);
    await this.signUpPage.fillEmail(email);
    await this.signUpPage.fillPassword(password);
    await this.signUpPage.submit();
  }
}
