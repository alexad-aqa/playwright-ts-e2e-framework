import { BaseComponent } from '../BaseComponent';
import { CourseCardComponentLocators } from './CourseCardComponentLocators';

export class CourseCardComponent extends BaseComponent {
  readonly locators = new CourseCardComponentLocators(this.root);
}
