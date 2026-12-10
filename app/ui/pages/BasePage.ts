import type { Page } from '@playwright/test';
import { HeaderComponent } from '@ui/components/HeaderComponent';

export class BasePage {
  readonly header: HeaderComponent;

  constructor(protected readonly page: Page) {
    this.header = new HeaderComponent(page);
  }

  async reloadPage(): Promise<void> {
    await this.page.reload();
  }
}
