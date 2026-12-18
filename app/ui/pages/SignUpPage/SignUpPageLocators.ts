import { BaseLocators } from '../BaseLocators';

const TEXT = {
  errorAlert: {
    emailAlreadyRegistered: 'Цей email уже зареєстровано',
    tooManyAttempts: 'Забагато спроб. Повторіть через 15 хвилин',
  },
};

export class SignUpPageLocators extends BaseLocators {
  readonly signUpNameInput = this.root.getByTestId('sign-up-name');
  readonly signUpEmailInput = this.root.getByTestId('sign-up-email');
  readonly signUpPasswordInput = this.root.getByTestId('sign-up-password');
  readonly signUpButton = this.root.getByTestId('sign-up-submit');
  readonly goToLoginTextLink = this.root.getByTestId('sign-up-to-sign-in');
  readonly errorAlert = this.root.getByTestId('form-error');

  errorMessage(error: keyof typeof TEXT.errorAlert) {
    return this.errorAlert.filter({ hasText: TEXT.errorAlert[error] });
  }
}
