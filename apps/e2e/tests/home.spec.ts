import { expect, test } from '@playwright/test';

import { omitirSiNoHayUsuarioAdmin, sacarRequiredDelHtml, sacarRequiredSiSeVe } from '../lib/testUtils';
import { HomePage } from '../pages/homePage';

test.describe('Home / mapa', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/mapa');
  });

  test.describe('Cabecera y mapa', () => {
    test('muestra panel, usuario y mapa tras la carga', async ({ page }) => {
      const home = new HomePage(page);

      await expect(page).toHaveURL(/\/mapa/);
      await expect(home.controlPanel).toBeVisible();
      await expect(home.usernameDisplay).toBeVisible();
      await expect(home.logoutButton).toBeVisible();

      await expect(home.mapaRoot).toBeVisible({ timeout: 45_000 });
    });

    test('rol Admin ve la sección de gestión de flota', async ({ page }) => {
      await omitirSiNoHayUsuarioAdmin(page);

      const home = new HomePage(page);
      await expect(home.adminSection).toBeVisible();
      await expect(home.fleetManagementText).toBeVisible();
    });

    test('cerrar sesión redirige al login', async ({ page }) => {
      const home = new HomePage(page);
      await home.logoutButton.click();

      await expect(page).toHaveURL(/\/login/, { timeout: 15_000 });
    });
  });

  test.describe('Panel de administración', () => {
    test.describe.configure({ timeout: 90_000 });
    test.beforeEach(async ({ page }) => {
      await omitirSiNoHayUsuarioAdmin(page);
    });

    test.describe('Usuarios', () => {
      test('abre el modal, carga la tabla y se puede cerrar', async ({ page }) => {
        const home = new HomePage(page);

        await home.usersButton.click();
        await expect(page.getByTestId('modal-users')).toBeVisible();
        await expect(page.getByTestId('modal-users-table')).toBeVisible({ timeout: 30_000 });

        await home.modalUsersClose.click();
        await expect(page.getByTestId('modal-users')).toBeHidden();
      });

      test('si el nombre está vacío, muestra el aviso antes de llamar al servidor', async ({
        page,
      }) => {
        const home = new HomePage(page);

        await home.usersButton.click();
        await expect(page.getByTestId('modal-users')).toBeVisible();

        await sacarRequiredDelHtml(home.modalUsersInputNombre);
        await sacarRequiredDelHtml(home.modalUsersInputEmail);
        await sacarRequiredSiSeVe(page.getByTestId('modal-users-input-password'));

        await home.modalUsersInputNombre.fill('');
        await home.modalUsersInputEmail.fill('nuevo@test.com');
        await home.modalUsersSubmit.click();

        await expect(home.modalUsersFeedback).toContainText('El nombre es obligatorio.');
        await home.modalUsersClose.click();
      });
    });

    test.describe('Trenes', () => {
      test('abre el modal, muestra formulario y listado', async ({ page }) => {
        const home = new HomePage(page);

        await home.trenesButton.click();
        await expect(page.getByTestId('modal-trenes')).toBeVisible();
        await expect(home.trainName).toBeVisible();
        await expect(page.getByTestId('modal-trenes-table')).toBeVisible({ timeout: 30_000 });

        await home.modalTrainClose.click();
        await expect(page.getByTestId('modal-trenes')).toBeHidden();
      });

      test('si el nombre está vacío, muestra el aviso de validación', async ({ page }) => {
        const home = new HomePage(page);

        await home.trenesButton.click();

        await sacarRequiredDelHtml(home.trainName);
        await sacarRequiredDelHtml(home.trainSpeed);

        await home.trainName.fill('');
        await home.trainSubmit.click();

        await expect(home.modalTrenesFeedback).toContainText('El nombre es obligatorio.');
        await home.modalTrainClose.click();
      });
    });

    test.describe('Rutas', () => {
      test('sin nombre de ruta, muestra el aviso', async ({ page }) => {
        const home = new HomePage(page);

        await home.rutasButton.click();
        await expect(page.getByTestId('modal-rutas')).toBeVisible();

        await sacarRequiredDelHtml(home.rutasInputNombre);
        await home.rutasInputNombre.fill('');
        await home.rutasSubmit.click();

        await expect(home.modalRutasFeedback).toContainText('El nombre de la ruta es obligatorio.');
        await home.rutasClose.click();
      });

      test('una sola estación en el recorrido no alcanza: muestra mensaje del negocio', async ({
        page,
      }) => {
        const home = new HomePage(page);

        await home.rutasButton.click();
        await expect(page.getByTestId('modal-rutas')).toBeVisible();
        await expect(home.rutasSelectEstacionAgregar).toBeVisible({ timeout: 30_000 });

        const cantidadOpciones = await home.rutasSelectEstacionAgregar.locator('option').count();
        test.skip(
          cantidadOpciones < 2,
          'En BD hacen falta al menos dos estaciones para armar este caso.',
        );

        await home.rutasInputNombre.fill(`e2e-ruta-${Date.now()}`);

        const idEstacion = await home.rutasSelectEstacionAgregar
          .locator('option')
          .nth(1)
          .getAttribute('value');
        expect(idEstacion).toBeTruthy();

        await home.rutasSelectEstacionAgregar.selectOption(idEstacion!);
        await home.rutasBtnAgregarEstacion.click();
        await home.rutasSubmit.click();

        await expect(home.modalRutasFeedback).toContainText(
          'Si armás el recorrido, necesitás al menos 2 estaciones.',
        );
        await home.rutasClose.click();
      });
    });

    test.describe('Estaciones', () => {
      test('abre el modal y lista estaciones', async ({ page }) => {
        const home = new HomePage(page);

        await home.estacionesButton.click();
        await expect(page.getByTestId('modal-estaciones')).toBeVisible();
        await expect(page.getByTestId('modal-estaciones-table')).toBeVisible({
          timeout: 30_000,
        });

        await home.estacionesClose.click();
      });

      test('coordenadas con texto muestran el aviso de números', async ({ page }) => {
        const home = new HomePage(page);

        await home.estacionesButton.click();
        await home.estacionesInputNombre.fill('E2E Test');
        await home.estacionesInputLat.fill('no-es-numero');
        await home.estacionesInputLon.fill('tampoco');
        await home.estacionesSubmit.click();

        await expect(home.modalEstacionesFeedback).toContainText(
          'Latitud y longitud deben ser números válidos',
        );
        await home.estacionesClose.click();
      });
    });

    test.describe('Eventos', () => {
      test('abre el modal y muestra formulario de alta', async ({ page }) => {
        const home = new HomePage(page);

        await home.eventosButton.click();
        await expect(page.getByTestId('modal-eventos')).toBeVisible();
        await expect(home.eventosInputTipo).toBeVisible();
        await expect(home.eventosSubmit).toBeVisible();
        await expect(page.getByTestId('modal-eventos-table')).toBeVisible({ timeout: 30_000 });

        await page.getByTestId('modal-eventos-close').click();
      });

      test('sin tipo, muestra el aviso de validación', async ({ page }) => {
        const home = new HomePage(page);

        await home.eventosButton.click();

        await sacarRequiredDelHtml(home.eventosInputTipo);
        await sacarRequiredDelHtml(home.eventosInputFechaInicio);

        await home.eventosSubmit.click();

        await expect(home.modalEventosFeedback).toContainText('El tipo es obligatorio.');
        await page.getByTestId('modal-eventos-close').click();
      });

      test('sin fecha de inicio, muestra el aviso de validación', async ({ page }) => {
        const home = new HomePage(page);

        await home.eventosButton.click();
        await sacarRequiredDelHtml(home.eventosInputTipo);
        await sacarRequiredDelHtml(home.eventosInputFechaInicio);

        await home.eventosInputTipo.fill('e2e-sin-fecha');
        await home.eventosSubmit.click();

        await expect(home.modalEventosFeedback).toContainText(
          'La fecha y hora de inicio son obligatorias.',
        );
        await page.getByTestId('modal-eventos-close').click();
      });

      test('severidad menor que 1, muestra el aviso', async ({ page }) => {
        const home = new HomePage(page);

        await home.eventosButton.click();
        await home.eventosInputTipo.fill('e2e-severidad');
        await home.eventosInputFechaInicio.fill('2030-06-01T09:00');
        // Sin esto el navegador aplica min=1 y no dispara el submit → no aparece el banner de React.
        await home.eventosInputSeveridad.evaluate((el) => {
          el.removeAttribute('min');
          el.removeAttribute('max');
        });
        await home.eventosInputSeveridad.fill('0');
        await home.eventosSubmit.click();

        await expect(home.modalEventosFeedback).toContainText('Severidad inválida.');
        await page.getByTestId('modal-eventos-close').click();
      });

      test('factor de retraso no positivo, muestra el aviso', async ({ page }) => {
        const home = new HomePage(page);

        await home.eventosButton.click();
        await home.eventosInputTipo.fill('e2e-factor');
        await home.eventosInputFechaInicio.fill('2030-06-02T09:00');
        await home.eventosInputFactorRetraso.fill('0');
        await home.eventosSubmit.click();

        await expect(home.modalEventosFeedback).toContainText(
          'El factor de retraso debe ser un número positivo.',
        );
        await page.getByTestId('modal-eventos-close').click();
      });

      test('agregar el mismo tramo dos veces muestra el aviso', async ({ page }) => {
        const home = new HomePage(page);

        await home.eventosButton.click();
        await expect(page.getByTestId('modal-eventos-table')).toBeVisible({ timeout: 30_000 });

        const opcionesTramo = home.eventosSelectTramo.locator('option');
        const cantidad = await opcionesTramo.count();
        test.skip(cantidad < 2, 'Hace falta al menos un tramo en el catálogo para este caso.');

        const valorPrimerTramo = await opcionesTramo.nth(1).getAttribute('value');
        expect(valorPrimerTramo).toBeTruthy();

        await home.eventosSelectTramo.selectOption(valorPrimerTramo!);
        await home.eventosBtnAgregarTramo.click();
        await home.eventosBtnAgregarTramo.click();

        await expect(home.modalEventosFeedback).toContainText('Ese tramo ya está en la lista.');
        await page.getByTestId('modal-eventos-close').click();
      });
    });

    test.describe('Despacho', () => {
      test('abre el modal, carga datos y se puede ir a varios trenes', async ({ page }) => {
        const home = new HomePage(page);

        await home.dispatchButton.click();
        await expect(home.modalDespachar).toBeVisible();
        await expect(home.modalDespacharLoading).toBeHidden({ timeout: 45_000 });
        await expect(home.dispatchSelectTren).toBeVisible({ timeout: 15_000 });

        await home.dispatchMultiple.click();
        await expect(home.dispatchSubmitMultiple).toBeVisible();

        await home.dispatchClose.click();
        await expect(home.modalDespachar).toBeHidden();
      });
    });

    test.describe('Simulación (pausar / reanudar)', () => {
      test('los botones muestran el mensaje que devuelve la API', async ({ page }) => {
        const home = new HomePage(page);

        await home.pauseSimulationButton.click();
        await expect(home.controlApiFeedback).toContainText('Simulación pausada', {
          timeout: 15_000,
        });

        await home.resumeSimulationButton.click();
        await expect(home.controlApiFeedback).toContainText('reanudada', { timeout: 15_000 });
      });
    });
  });
});
