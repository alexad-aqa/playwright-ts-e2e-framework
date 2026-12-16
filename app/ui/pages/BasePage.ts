import type { Page } from '@playwright/test';
import { HeaderComponent } from '@ui/components/HeaderComponent';

export abstract class BasePage {
  protected readonly page: Page;
  readonly header: HeaderComponent;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderComponent(page);
  }

  async reloadPage(): Promise<void> {
    await this.page.reload();
  }
}
