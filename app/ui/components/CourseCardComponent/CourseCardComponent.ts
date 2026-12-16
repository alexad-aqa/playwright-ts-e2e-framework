import { BaseComponent } from '../BaseComponent';
import { CourseCardLocators } from './CourseCardLocators';

export class CourseCardComponent extends BaseComponent {
  readonly locators = new CourseCardLocators(this.root);
}
