import { test, type Locator, type Page } from '@playwright/test';

/**
 * Browser `required` on inputs blocks submit before React validation runs.
 * Strip `required` from the DOM when we need to assert app-built error messages.
 */
export async function removeRequiredAttribute(field: Locator): Promise<void> {
  await field.evaluate((el) => {
    (el as HTMLInputElement).removeAttribute('required');
  });
}

export async function removeRequiredIfVisible(field: Locator): Promise<void> {
  if (await field.isVisible()) {
    await removeRequiredAttribute(field);
  }
}

export async function skipIfNotAdminUser(page: Page): Promise<void> {
  const isAdmin = await page.evaluate(() => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      return user?.rol === 'Admin';
    } catch {
      return false;
    }
  });
  test.skip(!isAdmin, 'Requires auth/user.json with an Admin role user.');
}
