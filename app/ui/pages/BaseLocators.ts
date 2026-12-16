import type { Locator } from '@playwright/test';

export abstract class BaseLocators {
  protected readonly root: Locator;

  constructor(root: Locator) {
    this.root = root;
  }
}
