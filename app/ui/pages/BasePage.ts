import type { Page } from '@playwright/test';
import { HeaderComponent } from '@ui/components/HeaderComponent/HeaderComponent';

export abstract class BasePage {
  protected readonly page: Page;
  readonly header: HeaderComponent;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderComponent(page.getByTestId('nav-main'));
  }

  async reloadPage(): Promise<void> {
    await this.page.reload();
  }

  /** Path of the current URL, for `expect.poll` in specs. */
  currentPath(): string {
    return new URL(this.page.url()).pathname;
  }
}
