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

  test('muestra el formulario de acceso', async ({ page }) => {
    const login = new LoginPage(page);
    await test.step('Controles principales visibles', async () => {
      await expect(login.loginPageRoot, 'La raíz login-page debe estar en el DOM').toBeVisible();
      await expect(login.usernameInput, 'Campo email visible').toBeVisible();
      await expect(login.passwordInput, 'Campo contraseña visible').toBeVisible();
      await expect(login.loginButton, 'Botón Ingresar visible').toBeVisible();
      await expect(login.forgotPasswordLink, 'Enlace recuperar contraseña visible').toBeVisible();
      await expect(login.registerLink, 'Enlace ir a registro visible').toBeVisible();
    });
  });

  test('login exitoso redirige al mapa', async ({ page }) => {
    const creds = loadTestUser();
    test.skip(!creds, 'Requiere auth/user.json con email y password válidos y API en marcha.');
    const login = new LoginPage(page);
    await test.step('Enviar credenciales válidas', async () => {
      await login.login(creds!.email, creds!.password);
    });
    await test.step('Redirección y datos en localStorage', async () => {
      await expect(page, 'Tras login OK la app debe ir a /mapa').toHaveURL(/\/mapa/, {
        timeout: 30_000,
      });
      const stored = await page.evaluate(() => localStorage.getItem('user'));
      expect(stored, 'Debe guardarse el objeto user en localStorage').toBeTruthy();
      const parsed = JSON.parse(stored!) as { rol?: string; nombre?: string };
      expect(
        parsed,
        'El user en localStorage debe incluir rol y nombre devueltos por la API',
      ).toMatchObject({ rol: expect.any(String), nombre: expect.any(String) });
    });
  });

  test('contraseña incorrecta muestra error de la API', async ({ page }) => {
    const creds = loadTestUser();
    test.skip(!creds, 'Requiere auth/user.json (solo el email tiene que existir en BD).');
    const login = new LoginPage(page);
    await test.step('Intento de login con password errónea', async () => {
      await login.login(creds!.email, '__clave_incorrecta_e2e__');
    });
    await test.step('Mensaje y permanencia en /login', async () => {
      await expect(login.errorMessage, 'Debe mostrarse el párrafo de error del login').toBeVisible({
        timeout: 15_000,
      });
      await expect(login.errorMessage, 'La API devuelve Credenciales inválidas').toContainText(
        'Credenciales inválidas',
      );
      await expect(page, 'No debe redirigir fuera de login').toHaveURL(/\/login/);
    });
  });

  test('email inexistente o cuenta inactiva: mensaje genérico', async ({ page }) => {
    const login = new LoginPage(page);
    await test.step('Login con email que no existe en BD', async () => {
      await login.login(`no-existe-${Date.now()}@example.com`, 'AlgunaClave#1');
    });
    await expect(login.errorMessage, 'Debe verse el error de credenciales/cuenta').toBeVisible({
      timeout: 15_000,
    });
    await expect(
      login.errorMessage,
      'Mensaje alineado con respuesta 401 usuario inexistente/inactivo',
    ).toContainText('Credenciales inválidas o cuenta inactiva');
  });

  test('email vacío no envía el formulario', async ({ page }) => {
    const login = new LoginPage(page);
    await test.step('Submit sin completar email', async () => {
      await login.passwordInput.fill('solo-password');
      await login.loginButton.click();
    });
    await expect(
      login.usernameInput,
      'El navegador debe marcar valueMissing en el email',
    ).toHaveJSProperty('validity.valueMissing', true);
    await expect(page, 'Sin email válido no debe salir de /login').toHaveURL(/\/login/);
  });

  test('contraseña vacía no envía el formulario', async ({ page }) => {
    const login = new LoginPage(page);
    await test.step('Submit sin contraseña', async () => {
      await login.usernameInput.fill('test@example.com');
      await login.loginButton.click();
    });
    await expect(
      login.passwordInput,
      'El navegador debe marcar valueMissing en la contraseña',
    ).toHaveJSProperty('validity.valueMissing', true);
    await expect(page, 'Sin contraseña no debe salir de /login').toHaveURL(/\/login/);
  });

  test('formato de email inválido antes de llamar al servidor', async ({ page }) => {
    const login = new LoginPage(page);
    await test.step('Valor que no cumple type=email', async () => {
      await login.usernameInput.fill('no-es-un-email');
      await login.passwordInput.fill('Cualquier1!');
      await login.loginButton.click();
    });
    const mismatch = await login.usernameInput.evaluate(
      (el: HTMLInputElement) => el.validity.typeMismatch || el.validity.patternMismatch,
    );
    expect(mismatch, 'El input email debe rechazar formato inválido (validity)').toBeTruthy();
    await expect(page, 'No debe ejecutarse navegación al mapa').toHaveURL(/\/login/);
  });

  test('error de red en login muestra mensaje de conexión', async ({ page }) => {
    await test.step('Simular fallo de red en POST login', async () => {
      await page.route('**/api/usuarios/login', (route) => route.abort('failed'));
    });
    const login = new LoginPage(page);
    await login.login('cualquiera@example.com', 'Pass#123');
    await expect(
      login.errorMessage,
      'La UI debe mostrar el mismo mensaje que en catch del fetch del login',
    ).toContainText('Error de conexión con el servidor', {
      timeout: 15_000,
    });
  });

  test('durante el submit el botón entra en estado de carga', async ({ page }) => {
    await page.route('**/api/usuarios/login', async (route) => {
      await new Promise((r) => setTimeout(r, 800));
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Credenciales inválidas' }),
      });
    });
    const login = new LoginPage(page);
    await login.usernameInput.fill('a@b.co');
    await login.passwordInput.fill('x');
    await test.step('Mientras espera respuesta: disabled + texto de carga', async () => {
      const responsePromise = page.waitForResponse(
        (res) =>
          res.url().includes('/api/usuarios/login') && res.request().method() === 'POST',
      );
      await login.loginButton.click();
      await expect(
        login.loginButton,
        'Durante la petición el botón no debe aceptar doble submit',
      ).toBeDisabled({ timeout: 5_000 });
      await expect(login.loginButton, 'Debe reflejar estado loading del componente').toHaveText(
        /Cargando/i,
      );
      await responsePromise;
    });
    await expect(
      login.loginButton,
      'Tras la respuesta el botón vuelve a estar habilitado',
    ).toBeEnabled({ timeout: 10_000 });
  });

  test('enlace a registro navega a /register', async ({ page }) => {
    const login = new LoginPage(page);
    await test.step('Navegar a registro desde login', async () => {
      await login.registerLink.click();
    });
    await expect(page, 'Ruta debe ser /register').toHaveURL(/\/register/);
    await expect(
      page.getByTestId('register-page'),
      'Debe renderizarse la página de registro',
    ).toBeVisible();
  });

  test('olvidé contraseña sin email: validación en cliente', async ({ page }) => {
    const login = new LoginPage(page);
    await login.forgotPasswordLink.click();
    await expect(
      login.errorMessage,
      'Sin email el handler exige completar el campo',
    ).toHaveText('Ingresá tu correo para restablecer la contraseña.');
  });

  test('olvidé contraseña con email mal formado: validación en cliente', async ({ page }) => {
    const login = new LoginPage(page);
    await login.usernameInput.fill('sin-arroba');
    await login.forgotPasswordLink.click();
    await expect(
      login.errorMessage,
      'emailEsValido debe fallar antes de llamar a la API',
    ).toHaveText('Ingresá un correo electrónico válido.');
  });

  test('olvidé contraseña: usuario no encontrado (API real)', async ({ page }) => {
    const login = new LoginPage(page);
    const email = `ghost-${Date.now()}@example.com`;
    await test.step('POST forgot-password con email inexistente', async () => {
      await login.usernameInput.fill(email);
      await login.forgotPasswordLink.click();
    });
    await expect(
      login.errorMessage,
      'La API responde 404 Usuario no encontrado',
    ).toContainText('Usuario no encontrado', { timeout: 15_000 });
    await expect(
      login.resetModal,
      'No debe abrirse el modal de nueva contraseña si falló el reset',
    ).not.toBeVisible();
  });

  test('olvidé contraseña: modal con nueva clave (respuesta mockeada, no toca BD)', async ({
    page,
  }) => {
    await test.step('Mockear éxito de forgot-password', async () => {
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
    await expect(login.resetModal, 'Debe aparecer el diálogo con la nueva clave').toBeVisible({
      timeout: 10_000,
    });
    await expect(
      login.passwordMessage,
      'El código mostrado debe coincidir con el JSON mockeado',
    ).toHaveText('MockTemp#99');
    await login.passwordResetCloseButton.click();
    await expect(login.resetModal, 'Cerrar debe ocultar el modal').not.toBeVisible();
  });

  test('error de red en forgot-password', async ({ page }) => {
    await page.route('**/api/usuarios/forgot-password', (route) => route.abort('failed'));
    const login = new LoginPage(page);
    await login.usernameInput.fill('valido@example.com');
    await login.forgotPasswordLink.click();
    await expect(
      login.errorMessage,
      'Misma ruta de error de conexión que en login',
    ).toContainText('Error de conexión con el servidor', {
      timeout: 15_000,
    });
  });

  test('entrada muy larga no rompe la UI', async ({ page }) => {
    const long = 'a'.repeat(4000);
    const login = new LoginPage(page);
    await test.step('Rellenar y enviar strings muy largos', async () => {
      await login.usernameInput.fill(`${long.slice(0, 64)}@x.co`);
      await login.passwordInput.fill(long);
      await login.loginButton.click();
    });
    await expect(
      login.loginPageRoot,
      'La página de login debe seguir montada tras el intento',
    ).toBeVisible();
    await expect(page, 'No debe producir navegación exitosa al mapa').toHaveURL(/\/login/);
  });

  test('tras login exitoso se puede abrir /login de nuevo y ver el formulario', async ({ page }) => {
    const creds = loadTestUser();
    test.skip(!creds, 'Requiere auth/user.json y API.');
    const login = new LoginPage(page);
    await test.step('Login hasta mapa', async () => {
      await login.login(creds!.email, creds!.password);
      await expect(page, 'Debe llegarse al mapa').toHaveURL(/\/mapa/, { timeout: 30_000 });
    });
    await test.step('Ir explícitamente a /login otra vez', async () => {
      await login.goto();
    });
    await expect(page, 'debe permitir ruta /login de nuevo').toHaveURL(/\/login/);
    await expect(login.usernameInput, 'El formulario de login debe mostrarse otra vez').toBeVisible();
  });
});
