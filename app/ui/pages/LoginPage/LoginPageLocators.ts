import { BaseLocators } from '../BaseLocators';

const TEXT = {
  errorAlert: {
    invalidCredentials: 'Неправильний email або пароль',
    tooManyAttempts: 'Забагато спроб. Повторіть через 15 хвилин',
  },
};

export class LoginPageLocators extends BaseLocators {
  readonly loginEmailInput = this.root.getByTestId('sign-in-email');
  readonly loginPasswordInput = this.root.getByTestId('sign-in-password');
  readonly loginButton = this.root.getByTestId('sign-in-submit');
  readonly goToSignUpTextLink = this.root.getByTestId('sign-in-to-sign-up');
  readonly errorAlert = this.root.getByTestId('form-error');

  errorMessage(error: keyof typeof TEXT.errorAlert) {
    return this.errorAlert.filter({ hasText: TEXT.errorAlert[error] });
  }
}
