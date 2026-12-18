import { BaseComponent } from '../BaseComponent';
import { HeaderComponentLocators } from './HeaderComponentLocators';

export class HeaderComponent extends BaseComponent {
  readonly locators = new HeaderComponentLocators(this.root);

  async goToCourses(): Promise<void> {
    await this.locators.coursesNavLink.click();
  }

  async goToMyLearningDashboard(): Promise<void> {
    await this.locators.myLearningNavLink.click();
  }

  async gotToCoursesAdmin(): Promise<void> {
    await this.locators.coursesAdminNavLink.click();
  }

  async signOut(): Promise<void> {
    await this.locators.signOutButton.click();
  }

  async login(): Promise<void> {
    await this.locators.loginButton.click();
  }

  async signUp(): Promise<void> {
    await this.locators.signUpButton.click();
  }
}
