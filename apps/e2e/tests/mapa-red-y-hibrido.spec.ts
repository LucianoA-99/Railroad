/**
 * - Humo: red del mapa + Leaflet montado.
 * - Híbrido: antes se fabrica un tren nuevo por API en una estación lejana de Montevideo (sin depender de
 *   “si quedó otro tren en destino”); al final se intenta borrar para no ensuciar la BD.
 */
import { expect, test } from '@playwright/test';

import {
  aplicarVelocidadAltaAlTrenParaE2e,
  bumpVelocidadParaResincronizarSimE2e,
  reanudarSimulacion,
} from '../lib/apiTrenes';
import {
  comprobarQueElMapaSeMostróEnLaPantalla,
  esperarDistintoParLatLonEnApi,
  esperarEstadoDelTrenEnApi,
  esperarQueGetTrenesReflejeSimulacionDelTren,
  irAMapaCuandoYaHayConfigYTrenes200,
  leerClaveEspacialViaApiParaMapa,
  obtenerTextoDelFeedbackDelDespacho,
  textoSugiereDespachoCorrecto,
  tiemposE2eDespachoMapaPorProyecto,
} from '../lib/mapaTestUtils';
import { crearTrenFrescoParaTestDespachoMontevideo, intentarBorrarTrenE2e } from '../lib/trenE2eFabrica';
import { omitirSiNoHayUsuarioAdmin } from '../lib/testUtils';
import { HomePage } from '../pages/homePage';

test.describe('Mapa: carga y red', () => {
  test('config y lista de trenes vuelven 200 y el mapa deja de cargar', async ({ page }) => {
    await irAMapaCuandoYaHayConfigYTrenes200(page);
    await comprobarQueElMapaSeMostróEnLaPantalla(page);
  });
});

test.describe('Mapa: despacho desde la pantalla', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/mapa');
    await omitirSiNoHayUsuarioAdmin(page);
  });

  test.describe('despacho hacia Montevideo (reintentos por simulación asíncrona)', () => {
    test.describe.configure({ retries: 2 });

    test('despacho hacia Montevideo: RUNNING en API y después cambian lat/lon (misma fuente que el mapa)', async ({
      page,
      request,
    }) => {
      const { timeoutTestMs, timeoutPollMovimientoMs, timeoutEsperaSimEnGetTrenesMs } =
        tiemposE2eDespachoMapaPorProyecto(test.info().project.name);
      test.setTimeout(timeoutTestMs);
      let idTren = 0;
      try {
        await reanudarSimulacion(request);

        idTren = await crearTrenFrescoParaTestDespachoMontevideo({
          request,
          etiquetaEjecución: test.info().project.name,
        });

        const home = new HomePage(page);

        await home.dispatchButton.click();
        await expect(home.modalDespachar).toBeVisible();
        await expect(home.modalDespacharLoading).toBeHidden({ timeout: 45_000 });

        await expect(
          home.dispatchSelectTren.locator(`option[value="${idTren}"]`),
          'El modal debe listar el tren recién creado',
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

        const respuestaDespacho = page.waitForResponse(
          (r) =>
            r.url().includes('/trenes/despachar') &&
            r.request().method() === 'POST' &&
            r.status() === 200,
          { timeout: 90_000 },
        );
        await home.dispatchSubmitOne.click();
        await respuestaDespacho;

        const textoRespuestaUi = await obtenerTextoDelFeedbackDelDespacho(page);
        expect(
          textoSugiereDespachoCorrecto(textoRespuestaUi),
          `Se esperaba mensaje de despacho correcto; la UI mostró: ${textoRespuestaUi.slice(0, 300)}`,
        ).toBe(true);

        await esperarEstadoDelTrenEnApi(request, idTren, 'RUNNING');

        // `ejecutarDespacho` fija VelocidadKmh en 100; un PATCH antes del despacho queda anulado.
        await aplicarVelocidadAltaAlTrenParaE2e(request, idTren);

        await esperarQueGetTrenesReflejeSimulacionDelTren(request, idTren, {
          timeoutMs: timeoutEsperaSimEnGetTrenesMs,
          resyncSiSigueFallando:
            test.info().project.name === 'firefox'
              ? () => bumpVelocidadParaResincronizarSimE2e(request, idTren)
              : undefined,
        });

        const ubicacionAlPasarARunning = await leerClaveEspacialViaApiParaMapa(request, idTren);
        await esperarDistintoParLatLonEnApi({
          request,
          idTren,
          referencia: ubicacionAlPasarARunning,
          timeoutMs: timeoutPollMovimientoMs,
        });
      } finally {
        await intentarBorrarTrenE2e(request, idTren);
      }
    });
  });
});

test.afterAll(async ({ browser }) => {
  browser.close();
});