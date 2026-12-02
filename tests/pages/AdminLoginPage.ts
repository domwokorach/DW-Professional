import { expect, type Page } from '@playwright/test';

export class AdminLoginPage {
  constructor(private readonly page: Page) {}

  readonly email = () => this.page.getByLabel('Email');
  readonly password = () => this.page.getByLabel('Password', { exact: true });
  readonly submit = () => this.page.getByRole('button', { name: /sign in/i });
  readonly alert = () => this.page.getByRole('alert').filter({ hasText: /\S/ });

  async goto(next?: string) {
    await this.page.goto(next ? `/admin/login?next=${encodeURIComponent(next)}` : '/admin/login');
    await expect(this.email()).toBeVisible();
    // The form is `noValidate` with a JS submit handler: submitting before React has hydrated would be a native GET.
    await this.page.waitForFunction(() => {
      const form = document.querySelector('form');
      return !!form && Object.keys(form).some((k) => k.startsWith('__reactProps'));
    });
  }

  async signIn(email: string, password: string) {
    await this.email().fill(email);
    await this.password().fill(password);
    await this.submit().click();
  }
}
