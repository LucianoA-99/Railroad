/**
 * - Smoke: map network + Leaflet mounted.
 * - Hybrid: create a fresh train via API at a station far from Montevideo; cleanup tries to delete it.
 */
import { expect, test } from '@playwright/test';

import {
  applyHighSpeedTrainForE2e,
  bumpSpeedToResyncSimE2e,
  resumeSimulation,
} from '../lib/apiTrains';
import {
  dispatchFeedbackLooksSuccessful,
  expectMapVisibleWithLeaflet,
  getDispatchModalFeedbackText,
  mapDispatchE2eTimeouts,
  navigateToMapWhenConfigAndTrainsReturn200,
  readTrainSpatialSnapshotKeyFromApi,
  waitForSimulatorVisibleOnPublicTrainList,
  waitForTrainSpatialSnapshotToChange,
  waitForTrainStateViaPublicApi,
} from '../lib/mapaTestUtils';
import { createFreshTrainForMontevideoDispatchE2e, tryDeleteE2eTrain } from '../lib/trainE2eFactory';
import { skipIfNotAdminUser } from '../lib/testUtils';
import { HomePage } from '../pages/homePage';

test.describe('Map: load and network', () => {
  test('config and train list return 200 and map finishes loading', async ({ page }) => {
    await navigateToMapWhenConfigAndTrainsReturn200(page);
    await expectMapVisibleWithLeaflet(page);
  });
});

test.describe('Map: dispatch from UI', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/mapa');
    await skipIfNotAdminUser(page);
  });

  test.describe('Dispatch toward Montevideo (retries for async simulation)', () => {
    test.describe.configure({ retries: 2 });

    test('Montevideo dispatch: RUNNING in API then lat/lon change (same source as map)', async ({
      page,
      request,
    }) => {
      const { timeoutTestMs, timeoutPollMovementMs, timeoutWaitSimulatorOnGetTrainsMs } =
        mapDispatchE2eTimeouts(test.info().project.name);
      test.setTimeout(timeoutTestMs);
      let idTren = 0;
      try {
        await resumeSimulation(request);

        idTren = await createFreshTrainForMontevideoDispatchE2e({
          request,
          runLabel: test.info().project.name,
        });

        const home = new HomePage(page);

        await home.dispatchButton.click();
        await expect(home.modalDespachar).toBeVisible();
        await expect(home.modalDespacharLoading).toBeHidden({ timeout: 45_000 });

        await expect(
          home.dispatchSelectTren.locator(`option[value="${idTren}"]`),
          'Modal should list the newly created train',
        ).toHaveCount(1);

        await home.dispatchSelectTren.selectOption({ value: String(idTren) });
        await expect(home.dispatchSelectTren).toHaveValue(String(idTren));

        await home.dispatchTowardDestination.check();
        await expect(home.dispatchTowardDestination).toBeChecked();
        await expect(page.getByTestId('modal-despachar-box-destino')).toBeVisible();
        await expect(home.dispatchSelectTren).toHaveValue(String(idTren));

        const selectDestino = page.getByTestId('modal-despachar-select-destino-hacia');
        await selectDestino.selectOption('auto');
        await expect(selectDestino).toHaveValue('auto', { timeout: 15_000 });

        const dispatchResponse = page.waitForResponse(
          (r) =>
            r.url().includes('/trenes/despachar') &&
            r.request().method() === 'POST' &&
            r.status() === 200,
          { timeout: 90_000 },
        );
        await home.dispatchSubmitOne.click();
        await dispatchResponse;

        const feedbackText = await getDispatchModalFeedbackText(page);
        expect(
          dispatchFeedbackLooksSuccessful(feedbackText),
          `Expected successful dispatch message; UI showed: ${feedbackText.slice(0, 300)}`,
        ).toBe(true);

        await waitForTrainStateViaPublicApi(request, idTren, 'RUNNING');

        await applyHighSpeedTrainForE2e(request, idTren);

        await waitForSimulatorVisibleOnPublicTrainList(request, idTren, {
          timeoutMs: timeoutWaitSimulatorOnGetTrainsMs,
          resyncIfStillFailing:
            test.info().project.name === 'firefox'
              ? () => bumpSpeedToResyncSimE2e(request, idTren)
              : undefined,
        });

        const snapshotWhenRunning = await readTrainSpatialSnapshotKeyFromApi(request, idTren);
        await waitForTrainSpatialSnapshotToChange({
          request,
          idTren,
          baselineSnapshot: snapshotWhenRunning,
          timeoutMs: timeoutPollMovementMs,
        });
      } finally {
        await tryDeleteE2eTrain(request, idTren);
      }
    });
  });
});
