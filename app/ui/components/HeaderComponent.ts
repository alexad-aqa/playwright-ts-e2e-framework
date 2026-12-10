import type { Page } from '@playwright/test';

export class HeaderComponent {
  constructor(protected readonly page: Page) {}
}
