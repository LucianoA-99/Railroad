import { test, type Locator, type Page } from '@playwright/test';

/**
 * Los <input required> frenan el envío del formulario antes de ejecutar tu código React.
 * Sacamos required del HTML cuando queremos ver el mensaje de error que arma la app.
 */
export async function sacarRequiredDelHtml(campo: Locator): Promise<void> {
  await campo.evaluate((el) => {
    (el as HTMLInputElement).removeAttribute('required');
  });
}

export async function sacarRequiredSiSeVe(campo: Locator): Promise<void> {
  if (await campo.isVisible()) {
    await sacarRequiredDelHtml(campo);
  }
}

export async function omitirSiNoHayUsuarioAdmin(page: Page): Promise<void> {
  const esAdmin = await page.evaluate(() => {
    try {
      const usuario = JSON.parse(localStorage.getItem('user') || '{}');
      return usuario?.rol === 'Admin';
    } catch {
      return false;
    }
  });
  test.skip(!esAdmin, 'Necesitás auth/user.json con usuario de rol Admin.');
}
