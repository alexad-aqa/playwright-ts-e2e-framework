import type { Locator } from '@playwright/test';

export abstract class BaseComponent {
  protected readonly root: Locator;

  constructor(root: Locator) {
    this.root = root;
  }
}
