import { BaseLocators } from '@ui/pages/BaseLocators';

export class HeaderComponentLocators extends BaseLocators {
  readonly coursesNavLink = this.root.getByTestId('nav-courses');
  readonly myLearningNavLink = this.root.getByTestId('nav-my-learning');
  readonly username = this.root.getByTestId('nav-username');
  readonly coursesAdminNavLink = this.root.getByTestId('nav-admin-courses');
  readonly signOutButton = this.root.getByTestId('nav-sign-out');
  readonly loginButton = this.root.getByTestId('nav-sign-in');
  readonly signUpButton = this.root.getByTestId('nav-sign-up');
}
