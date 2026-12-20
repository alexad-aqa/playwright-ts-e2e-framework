import { BaseComponent } from '../BaseComponent';
import { CourseCardLocators } from './CourseCardComponentLocators';

export class CourseCardComponent extends BaseComponent {
  readonly locators = new CourseCardLocators(this.root);
}
