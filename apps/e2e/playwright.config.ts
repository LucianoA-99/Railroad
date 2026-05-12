import fs from 'node:fs';
import path from 'node:path';

import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

/** Alineado con auth/auth.setup.ts */
function resolveE2EPackageRoot(): string {
  const candidates = [process.cwd(), path.join(process.cwd(), 'apps', 'e2e')];
  for (const root of candidates) {
    if (fs.existsSync(path.join(root, 'auth', 'user.json'))) {
      return root;
    }
  }
  return process.cwd();
}

/** Debe coincidir con el sufijo del proyecto setup-<slug> en auth/auth.setup.ts */
function storageStatePathFor(slug: string): string {
  return path.join(
    resolveE2EPackageRoot(),
    'playwright',
    '.auth',
    `user-${slug}.json`,
  );
}

/**
 * - Desde la raíz del monorepo: carga `.env` raíz y después `apps/e2e/.env` (este último gana).
 * - Desde `apps/e2e`: carga solo el `.env` de ese directorio.
 */
function loadE2EEnv(): void {
  const cwd = process.cwd();
  const repoRootEnv = path.join(cwd, '.env');
  const e2ePackageEnv = path.join(cwd, 'apps', 'e2e', '.env');

  if (fs.existsSync(e2ePackageEnv)) {
    if (fs.existsSync(repoRootEnv)) {
      dotenv.config({ path: repoRootEnv });
    }
    dotenv.config({ path: e2ePackageEnv, override: true });
    return;
  }

  if (fs.existsSync(repoRootEnv)) {
    dotenv.config({ path: repoRootEnv });
  }
}

loadE2EEnv();

const baseURL =
  process.env.E2E_BASE_URL?.trim() ||
  process.env.URL?.trim() ||
  'http://localhost:5173';

/** E2E_HEADED=1: ventana visible al depurar. Por defecto headless: Playwright cierra el navegador al terminar cada worker. */
const headed = process.env.E2E_HEADED === '1';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? '50%' : undefined,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL,
    headless: !headed,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'setup-chromium',
      testDir: './auth',
      testMatch: /auth\.setup\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'setup-firefox',
      testDir: './auth',
      testMatch: /auth\.setup\.ts/,
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'setup-edge',
      testDir: './auth',
      testMatch: /auth\.setup\.ts/,
      use: { ...devices['Desktop Edge'] },
    },
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: storageStatePathFor('chromium'),
      },
      dependencies: ['setup-chromium'],
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        storageState: storageStatePathFor('firefox'),
      },
      dependencies: ['setup-firefox'],
    },
    {
      name: 'edge',
      use: {
        ...devices['Desktop Edge'],
        storageState: storageStatePathFor('edge'),
      },
      dependencies: ['setup-edge'],
    },
  ]
});
