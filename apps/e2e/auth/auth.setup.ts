import fs from 'node:fs';
import path from 'node:path';

import { test as setup, expect } from '@playwright/test';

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

const e2eRoot = resolveE2ERoot();
const credentialsPath = path.join(e2eRoot, 'auth', 'user.json');

function storageStateOutputPath(projectName: string): string {
  const m = /^setup-([\w-]+)$/u.exec(projectName);
  if (!m) {
    throw new Error(
      `Este setup debe ejecutarse en un proyecto "setup-<motor>" (ej. setup-firefox); recibido: "${projectName}".`,
    );
  }
  return path.join(e2eRoot, 'playwright', '.auth', `user-${m[1]}.json`);
}

setup('authenticate', async ({ page }, testInfo) => {

  if (!fs.existsSync(credentialsPath)) {
    throw new Error(`No se encontró ${credentialsPath} (credenciales para el login).`);
  }

  const raw: unknown = JSON.parse(fs.readFileSync(credentialsPath, 'utf-8'));
  if (
    typeof raw !== 'object' ||
    raw === null ||
    typeof (raw as { email?: unknown }).email !== 'string' ||
    typeof (raw as { password?: unknown }).password !== 'string'
  ) {
    throw new Error('auth/user.json debe ser un objeto con "email" y "password" (strings).');
  }
  const { email, password } = raw as { email: string; password: string };
  if (!email.trim() || !password) {
    throw new Error('auth/user.json: email y password no pueden estar vacíos.');
  }

  await page.goto('/login');

  const loginPage = new LoginPage(page);
  await loginPage.login(email.trim(), password);

  await expect(page).toHaveURL(/\/mapa/, { timeout: 30_000 });

  const storageStatePath = storageStateOutputPath(testInfo.project.name);

  fs.mkdirSync(path.dirname(storageStatePath), { recursive: true });
  await page.context().storageState({ path: storageStatePath });
});
