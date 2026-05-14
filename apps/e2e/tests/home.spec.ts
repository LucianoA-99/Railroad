import { expect, test } from '@playwright/test';

import { removeRequiredAttribute, removeRequiredIfVisible, skipIfNotAdminUser } from '../lib/testUtils';
import { HomePage } from '../pages/homePage';

test.describe('Home / map', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/mapa');
  });

  test.describe('Header and map', () => {
    test('shows panel, user and map after load', async ({ page }) => {
      const home = new HomePage(page);

      await expect(page).toHaveURL(/\/mapa/);
      await expect(home.controlPanel).toBeVisible();
      await expect(home.usernameDisplay).toBeVisible();
      await expect(home.logoutButton).toBeVisible();

      await expect(home.mapaRoot).toBeVisible({ timeout: 45_000 });
    });

    test('Admin role sees fleet management section', async ({ page }) => {
      await skipIfNotAdminUser(page);

      const home = new HomePage(page);
      await expect(home.adminSection).toBeVisible();
      await expect(home.fleetManagementText).toBeVisible();
    });

    test('sign out redirects to login', async ({ page }) => {
      const home = new HomePage(page);
      await home.logoutButton.click();

      await expect(page).toHaveURL(/\/login/, { timeout: 15_000 });
    });
  });

  test.describe('Admin panel', () => {
    test.describe.configure({ timeout: 90_000 });
    test.beforeEach(async ({ page }) => {
      await skipIfNotAdminUser(page);
    });

    test.describe('Users', () => {
      test('opens modal, loads table and can close', async ({ page }) => {
        const home = new HomePage(page);

        await home.usersButton.click();
        await expect(page.getByTestId('modal-users')).toBeVisible();
        await expect(page.getByTestId('modal-users-table')).toBeVisible({ timeout: 30_000 });

        await home.modalUsersClose.click();
        await expect(page.getByTestId('modal-users')).toBeHidden();
      });

      test('empty name shows validation before hitting the server', async ({ page }) => {
        const home = new HomePage(page);

        await home.usersButton.click();
        await expect(page.getByTestId('modal-users')).toBeVisible();

        await removeRequiredAttribute(home.modalUsersInputNombre);
        await removeRequiredAttribute(home.modalUsersInputEmail);
        await removeRequiredIfVisible(page.getByTestId('modal-users-input-password'));

        await home.modalUsersInputNombre.fill('');
        await home.modalUsersInputEmail.fill('newuser@test.com');
        await home.modalUsersSubmit.click();

        await expect(home.modalUsersFeedback).toContainText('Name is required.');
        await home.modalUsersClose.click();
      });
    });

    test.describe('Trains', () => {
      test('opens modal with form and list', async ({ page }) => {
        const home = new HomePage(page);

        await home.trenesButton.click();
        await expect(page.getByTestId('modal-trenes')).toBeVisible();
        await expect(home.trainName).toBeVisible();
        await expect(page.getByTestId('modal-trenes-table')).toBeVisible({ timeout: 30_000 });

        await home.modalTrainClose.click();
        await expect(page.getByTestId('modal-trenes')).toBeHidden();
      });

      test('empty name shows validation message', async ({ page }) => {
        const home = new HomePage(page);

        await home.trenesButton.click();

        await removeRequiredAttribute(home.trainName);
        await removeRequiredAttribute(home.trainSpeed);

        await home.trainName.fill('');
        await home.trainSubmit.click();

        await expect(home.modalTrenesFeedback).toContainText('Name is required.');
        await home.modalTrainClose.click();
      });
    });

    test.describe('Routes', () => {
      test('without route name shows validation', async ({ page }) => {
        const home = new HomePage(page);

        await home.rutasButton.click();
        await expect(page.getByTestId('modal-rutas')).toBeVisible();

        await removeRequiredAttribute(home.rutasInputNombre);
        await home.rutasInputNombre.fill('');
        await home.rutasSubmit.click();

        await expect(home.modalRutasFeedback).toContainText('Route name is required.');
        await home.rutasClose.click();
      });

      test('single station in path is not enough: business rule message', async ({ page }) => {
        const home = new HomePage(page);

        await home.rutasButton.click();
        await expect(page.getByTestId('modal-rutas')).toBeVisible();
        await expect(home.rutasSelectEstacionAgregar).toBeVisible({ timeout: 30_000 });

        const optionCount = await home.rutasSelectEstacionAgregar.locator('option').count();
        test.skip(
          optionCount < 2,
          'Database needs at least two stations to build this scenario.',
        );

        await home.rutasInputNombre.fill(`e2e-route-${Date.now()}`);

        const stationId = await home.rutasSelectEstacionAgregar
          .locator('option')
          .nth(1)
          .getAttribute('value');
        expect(stationId).toBeTruthy();

        await home.rutasSelectEstacionAgregar.selectOption(stationId!);
        await home.rutasBtnAgregarEstacion.click();
        await home.rutasSubmit.click();

        await expect(home.modalRutasFeedback).toContainText(
          'If you build a path, you need at least 2 stations.',
        );
        await home.rutasClose.click();
      });
    });

    test.describe('Stations', () => {
      test('opens modal and lists stations', async ({ page }) => {
        const home = new HomePage(page);

        await home.estacionesButton.click();
        await expect(page.getByTestId('modal-estaciones')).toBeVisible();
        await expect(page.getByTestId('modal-estaciones-table')).toBeVisible({
          timeout: 30_000,
        });

        await home.estacionesClose.click();
      });

      test('non-numeric coordinates show validation', async ({ page }) => {
        const home = new HomePage(page);

        await home.estacionesButton.click();
        await home.estacionesInputNombre.fill('E2E Test');
        await home.estacionesInputLat.fill('not-a-number');
        await home.estacionesInputLon.fill('also-not');
        await home.estacionesSubmit.click();

        await expect(home.modalEstacionesFeedback).toContainText(
          'Latitude and longitude must be valid numbers',
        );
        await home.estacionesClose.click();
      });
    });

    test.describe('Events', () => {
      test('opens modal with create form', async ({ page }) => {
        const home = new HomePage(page);

        await home.eventosButton.click();
        await expect(page.getByTestId('modal-eventos')).toBeVisible();
        await expect(home.eventosInputTipo).toBeVisible();
        await expect(home.eventosSubmit).toBeVisible();
        await expect(page.getByTestId('modal-eventos-table')).toBeVisible({ timeout: 30_000 });

        await page.getByTestId('modal-eventos-close').click();
      });

      test('without type shows validation', async ({ page }) => {
        const home = new HomePage(page);

        await home.eventosButton.click();

        await removeRequiredAttribute(home.eventosInputTipo);
        await removeRequiredAttribute(home.eventosInputFechaInicio);

        await home.eventosSubmit.click();

        await expect(home.modalEventosFeedback).toContainText('Type is required.');
        await page.getByTestId('modal-eventos-close').click();
      });

      test('without start datetime shows validation', async ({ page }) => {
        const home = new HomePage(page);

        await home.eventosButton.click();
        await removeRequiredAttribute(home.eventosInputTipo);
        await removeRequiredAttribute(home.eventosInputFechaInicio);

        await home.eventosInputTipo.fill('e2e-no-start');
        await home.eventosSubmit.click();

        await expect(home.modalEventosFeedback).toContainText('Start date and time are required.');
        await page.getByTestId('modal-eventos-close').click();
      });

      test('severity below 1 shows validation', async ({ page }) => {
        const home = new HomePage(page);

        await home.eventosButton.click();
        await home.eventosInputTipo.fill('e2e-severity');
        await home.eventosInputFechaInicio.fill('2030-06-01T09:00');
        await home.eventosInputSeveridad.evaluate((el) => {
          el.removeAttribute('min');
          el.removeAttribute('max');
        });
        await home.eventosInputSeveridad.fill('0');
        await home.eventosSubmit.click();

        await expect(home.modalEventosFeedback).toContainText('Invalid severity.');
        await page.getByTestId('modal-eventos-close').click();
      });

      test('non-positive delay factor shows validation', async ({ page }) => {
        const home = new HomePage(page);

        await home.eventosButton.click();
        await home.eventosInputTipo.fill('e2e-delay');
        await home.eventosInputFechaInicio.fill('2030-06-02T09:00');
        await home.eventosInputFactorRetraso.fill('0');
        await home.eventosSubmit.click();

        await expect(home.modalEventosFeedback).toContainText(
          'Delay factor must be a positive number.',
        );
        await page.getByTestId('modal-eventos-close').click();
      });

      test('adding the same segment twice shows validation', async ({ page }) => {
        const home = new HomePage(page);

        await home.eventosButton.click();
        await expect(page.getByTestId('modal-eventos-table')).toBeVisible({ timeout: 30_000 });

        const segmentOptions = home.eventosSelectTramo.locator('option');
        const count = await segmentOptions.count();
        test.skip(count < 2, 'Catalog needs at least one segment for this case.');

        const firstSegmentValue = await segmentOptions.nth(1).getAttribute('value');
        expect(firstSegmentValue).toBeTruthy();

        await home.eventosSelectTramo.selectOption(firstSegmentValue!);
        await home.eventosBtnAgregarTramo.click();
        await home.eventosBtnAgregarTramo.click();

        await expect(home.modalEventosFeedback).toContainText('That segment is already in the list.');
        await page.getByTestId('modal-eventos-close').click();
      });
    });

    test.describe('Dispatch', () => {
      test('opens modal, loads data and can switch to multiple trains', async ({ page }) => {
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

    test.describe('Simulation (pause / resume)', () => {
      test('buttons show API success message', async ({ page }) => {
        const home = new HomePage(page);

        await home.pauseSimulationButton.click();
        await expect(home.controlApiFeedback).toContainText('Simulation paused', {
          timeout: 15_000,
        });

        await home.resumeSimulationButton.click();
        await expect(home.controlApiFeedback).toContainText('Simulation resumed', { timeout: 15_000 });
      });
    });
  });
});
