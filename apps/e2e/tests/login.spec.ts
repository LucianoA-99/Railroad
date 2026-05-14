import fs from 'node:fs';
import path from 'node:path';

import { expect, test } from '@playwright/test';

import { LoginPage } from '../pages/loginPage';

function resolveE2ERoot(): string {
  const candidates = [process.cwd(), path.join(process.cwd(), 'apps', 'e2e')];
  for (const root of candidates) {
    if (fs.existsSync(path.join(root, 'auth', 'user.json'))) {
      return root;
    }
  }
  return process.cwd();
}

function loadTestUser(): { email: string; password: string } | null {
  const credentialsPath = path.join(resolveE2ERoot(), 'auth', 'user.json');
  if (!fs.existsSync(credentialsPath)) {
    return null;
  }
  const raw: unknown = JSON.parse(fs.readFileSync(credentialsPath, 'utf-8'));
  if (
    typeof raw !== 'object' ||
    raw === null ||
    typeof (raw as { email?: unknown }).email !== 'string' ||
    typeof (raw as { password?: unknown }).password !== 'string'
  ) {
    return null;
  }
  const { email, password } = raw as { email: string; password: string };
  if (!email.trim() || !password) {
    return null;
  }
  return { email: email.trim(), password };
}

test.describe('Login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('shows sign-in form', async ({ page }) => {
    const login = new LoginPage(page);
    await test.step('Main controls visible', async () => {
      await expect(login.loginPageRoot, 'login-page root should be in the DOM').toBeVisible();
      await expect(login.usernameInput, 'email field visible').toBeVisible();
      await expect(login.passwordInput, 'password field visible').toBeVisible();
      await expect(login.loginButton, 'Sign-in button visible').toBeVisible();
      await expect(login.forgotPasswordLink, 'forgot password link visible').toBeVisible();
      await expect(login.registerLink, 'register link visible').toBeVisible();
    });
  });

  test('successful login redirects to map', async ({ page }) => {
    const creds = loadTestUser();
    test.skip(!creds, 'Requires auth/user.json with valid email/password and API running.');
    const login = new LoginPage(page);
    await test.step('Submit valid credentials', async () => {
      await login.login(creds!.email, creds!.password);
    });
    await test.step('Redirect and localStorage', async () => {
      await expect(page, 'After OK login app should navigate to /mapa').toHaveURL(/\/mapa/, {
        timeout: 30_000,
      });
      const stored = await page.evaluate(() => localStorage.getItem('user'));
      expect(stored, 'user object should be stored in localStorage').toBeTruthy();
      const parsed = JSON.parse(stored!) as { rol?: string; nombre?: string };
      expect(
        parsed,
        'stored user should include role and name returned by the API',
      ).toMatchObject({ rol: expect.any(String), nombre: expect.any(String) });
    });
  });

  test('wrong password shows API error', async ({ page }) => {
    const creds = loadTestUser();
    test.skip(!creds, 'Requires auth/user.json (email must exist in DB).');
    const login = new LoginPage(page);
    await test.step('Login attempt with wrong password', async () => {
      await login.login(creds!.email, '__wrong_password_e2e__');
    });
    await test.step('Error message and stay on /login', async () => {
      await expect(login.errorMessage, 'login error paragraph should show').toBeVisible({
        timeout: 15_000,
      });
      await expect(login.errorMessage, 'API returns invalid credentials').toContainText(
        'Invalid credentials',
      );
      await expect(page, 'should not leave login').toHaveURL(/\/login/);
    });
  });

  test('unknown email or inactive account: generic message', async ({ page }) => {
    const login = new LoginPage(page);
    await test.step('Login with email not in DB', async () => {
      await login.login(`does-not-exist-${Date.now()}@example.com`, 'SomePass#1');
    });
    await expect(login.errorMessage, 'credentials/account error visible').toBeVisible({
      timeout: 15_000,
    });
    await expect(
      login.errorMessage,
      'aligned with 401 unknown/inactive account',
    ).toContainText('Invalid credentials or inactive account');
  });

  test('empty email does not submit form', async ({ page }) => {
    const login = new LoginPage(page);
    await test.step('Submit without email', async () => {
      await login.passwordInput.fill('password-only');
      await login.loginButton.click();
    });
    await expect(
      login.usernameInput,
      'browser should set valueMissing on email',
    ).toHaveJSProperty('validity.valueMissing', true);
    await expect(page, 'without valid email should stay on /login').toHaveURL(/\/login/);
  });

  test('empty password does not submit form', async ({ page }) => {
    const login = new LoginPage(page);
    await test.step('Submit without password', async () => {
      await login.usernameInput.fill('test@example.com');
      await login.loginButton.click();
    });
    await expect(
      login.passwordInput,
      'browser should set valueMissing on password',
    ).toHaveJSProperty('validity.valueMissing', true);
    await expect(page, 'without password should stay on /login').toHaveURL(/\/login/);
  });

  test('invalid email format before server call', async ({ page }) => {
    const login = new LoginPage(page);
    await test.step('Value that fails type=email', async () => {
      await login.usernameInput.fill('not-an-email');
      await login.passwordInput.fill('Whatever1!');
      await login.loginButton.click();
    });
    const mismatch = await login.usernameInput.evaluate(
      (el: HTMLInputElement) => el.validity.typeMismatch || el.validity.patternMismatch,
    );
    expect(mismatch, 'email input should reject invalid format (validity)').toBeTruthy();
    await expect(page, 'should not navigate to map').toHaveURL(/\/login/);
  });

  test('network error on login shows connection message', async ({ page }) => {
    await test.step('Simulate network failure on POST login', async () => {
      await page.route('**/api/usuarios/login', (route) => route.abort('failed'));
    });
    const login = new LoginPage(page);
    await login.login('anyone@example.com', 'Pass#123');
    await expect(
      login.errorMessage,
      'UI should show same message as login fetch catch',
    ).toContainText('Could not reach the server', {
      timeout: 15_000,
    });
  });

  test('submit button shows loading state', async ({ page }) => {
    await page.route('**/api/usuarios/login', async (route) => {
      await new Promise((r) => setTimeout(r, 800));
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Invalid credentials' }),
      });
    });
    const login = new LoginPage(page);
    await login.usernameInput.fill('a@b.co');
    await login.passwordInput.fill('x');
    await test.step('While waiting: disabled + loading label', async () => {
      const responsePromise = page.waitForResponse(
        (res) =>
          res.url().includes('/api/usuarios/login') && res.request().method() === 'POST',
      );
      await login.loginButton.click();
      await expect(
        login.loginButton,
        'during request button should not accept double submit',
      ).toBeDisabled({ timeout: 5_000 });
      await expect(login.loginButton, 'Component loading state on button').toHaveText(
        /Loading/i,
      );
      await responsePromise;
    });
    await expect(
      login.loginButton,
      'after response button should be enabled again',
    ).toBeEnabled({ timeout: 10_000 });
  });

  test('register link navigates to /register', async ({ page }) => {
    const login = new LoginPage(page);
    await test.step('Go to register from login', async () => {
      await login.registerLink.click();
    });
    await expect(page, 'URL should be /register').toHaveURL(/\/register/);
    await expect(
      page.getByTestId('register-page'),
      'register page should render',
    ).toBeVisible();
  });

  test('forgot password without email: client validation', async ({ page }) => {
    const login = new LoginPage(page);
    await login.forgotPasswordLink.click();
    await expect(
      login.errorMessage,
      'without email handler should require the field',
    ).toHaveText('Enter your email to reset the password.');
  });

  test('forgot password with bad email: client validation', async ({ page }) => {
    const login = new LoginPage(page);
    await login.usernameInput.fill('no-at-sign');
    await login.forgotPasswordLink.click();
    await expect(
      login.errorMessage,
      'isValidEmail must fail before calling the API',
    ).toHaveText('Enter a valid email address.');
  });

  test('forgot password: user not found (real API)', async ({ page }) => {
    const login = new LoginPage(page);
    const email = `ghost-${Date.now()}@example.com`;
    await test.step('POST forgot-password with unknown email', async () => {
      await login.usernameInput.fill(email);
      await login.forgotPasswordLink.click();
    });
    await expect(
      login.errorMessage,
      'API responds 404 User not found',
    ).toContainText('User not found', { timeout: 15_000 });
    await expect(
      login.resetModal,
      'reset modal should not open when reset failed',
    ).not.toBeVisible();
  });

  test('forgot password: modal with new password (mocked response, no DB)', async ({
    page,
  }) => {
    await test.step('Mock forgot-password success', async () => {
      await page.route('**/api/usuarios/forgot-password', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ nuevaPassword: 'MockTemp#99' }),
        });
      });
    });
    const login = new LoginPage(page);
    await login.usernameInput.fill('mock-user@example.com');
    await login.forgotPasswordLink.click();
    await expect(login.resetModal, 'dialog with new password should appear').toBeVisible({
      timeout: 10_000,
    });
    await expect(
      login.passwordMessage,
      'shown code should match mocked JSON',
    ).toHaveText('MockTemp#99');
    await login.passwordResetCloseButton.click();
    await expect(login.resetModal, 'Closing should hide the modal').not.toBeVisible();
  });

  test('network error on forgot-password', async ({ page }) => {
    await page.route('**/api/usuarios/forgot-password', (route) => route.abort('failed'));
    const login = new LoginPage(page);
    await login.usernameInput.fill('valid@example.com');
    await login.forgotPasswordLink.click();
    await expect(
      login.errorMessage,
      'same connection error path as login',
    ).toContainText('Could not reach the server', {
      timeout: 15_000,
    });
  });

  test('very long input does not break the UI', async ({ page }) => {
    const long = 'a'.repeat(4000);
    const login = new LoginPage(page);
    await test.step('Fill and submit very long strings', async () => {
      await login.usernameInput.fill(`${long.slice(0, 64)}@x.co`);
      await login.passwordInput.fill(long);
      await login.loginButton.click();
    });
    await expect(
      login.loginPageRoot,
      'login page should stay mounted after attempt',
    ).toBeVisible();
    await expect(page, 'should not successfully navigate to map').toHaveURL(/\/login/);
  });

  test('after successful login can open /login again and see form', async ({ page }) => {
    const creds = loadTestUser();
    test.skip(!creds, 'Requires auth/user.json and API.');
    const login = new LoginPage(page);
    await test.step('Login until map', async () => {
      await login.login(creds!.email, creds!.password);
      await expect(page, 'should reach map').toHaveURL(/\/mapa/, { timeout: 30_000 });
    });
    await test.step('Navigate explicitly to /login again', async () => {
      await login.goto();
    });
    await expect(page, 'should allow /login route again').toHaveURL(/\/login/);
    await expect(login.usernameInput, 'login form should show again').toBeVisible();
  });
});
