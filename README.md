
# Railroad System - Monorepo

Este proyecto es un sistema integral de gestión y simulación ferroviaria. Permite administrar una flota de trenes, definir rutas sobre una red de estaciones y visualizar en tiempo real el movimiento de las unidades mediante un motor de simulación.

## Arquitectura

El proyecto está organizado como un monorepo, siguiendo principios de arquitectura limpia donde la lógica de negocio está desacoplada de los controladores.

- **`apps/web`**: Aplicación frontend construida con React, TypeScript y Vite. Utiliza Leaflet para la visualización del mapa.
- **`apps/api`**: Backend en Node.js que expone una API REST y gestiona el motor de simulación.
- **`apps/e2e`**: Suite de pruebas de extremo a extremo utilizando Playwright.
- **`packages/database`**: Capa de datos que utiliza Prisma ORM para interactuar con la base de datos.

## Lógica de Negocio y Algoritmos

### Cálculo de Distancias (Haversine)
Aunque existen métodos más exactos, aplicamos la fórmula de **Haversine** para calcular la distancia entre estaciones. Es suficiente para los requisitos de este modelo de simulación.

1.  **Conversión**: Se calculan los deltas de latitud y longitud, convirtiéndolos a radianes.
2.  **Optimización**: Se utiliza `Math.pow(Math.sin(dLat / 2), 2)` para simplificar el cálculo.
3.  **Fórmula**: Se calcula el coseno de las latitudes y el seno de la mitad de la longitud.
4.  **Ángulo**: Se aplica la raíz cuadrada y `Math.atan2` para obtener el ángulo central.
5.  **Resultado**: Se multiplica el ángulo por el radio de la tierra (6371 km) para obtener la distancia final en kilómetros.

### Red Ferroviaria y Pathfinding
La red se modela como un **Grafo Dirigido** donde:
- **Nodos**: Estaciones ferroviarias (con coordenadas geográficas).
- **Aristas**: Tramos de ruta (`tramoruta`) que conectan dos estaciones con una distancia y factores de retraso opcionales.

Para encontrar la ruta óptima, el sistema implementa el algoritmo de **Dijkstra**. El simulador reconstruye este grafo dinámicamente considerando:
- **Eventos activos**: Si un tramo está bloqueado por un evento, se elimina del grafo de navegación.
- **Factores de retraso**: Los eventos climáticos o técnicos pueden aumentar el peso de un tramo, afectando la elección del camino.

### Motor de Simulación
El simulador opera mediante un servicio de "ticks" que actualiza la posición de los trenes en memoria y sincroniza periódicamente con la base de datos. Los trenes pueden estar en tres estados:
- `RUNNING`: El tren avanza hacia su destino siguiendo el grafo.
- `PAUSED`: El progreso se detiene pero mantiene su asignación actual.
- `STOPPED`: El tren se detiene y se cierra su ruta activa.

## Gestión de Trenes y Despacho

El controlador de trenes (`TrenesController`) gestiona tres modos de despacho:
1.  **Normal**: El tren viaja hacia el final de la línea definida en su ruta.
2.  **Inverso**: El tren realiza el recorrido de vuelta hacia la primera estación del orden de la ruta.
3.  **Hacia Destino**: El tren ignora una ruta predefinida y busca el camino más corto en el grafo global para llegar a una estación específica (por defecto, Montevideo Central).

## Stack Tecnológico

- **Frontend**: React, TypeScript, Vite, Leaflet.
- **Backend**: Node.js, Express, Prisma.
- **Base de Datos**: MariaDB.
- **Testing**: Jest (unitarios), Newman (API), Playwright (E2E).
- **Contenedores**: Docker Compose.

## Estrategia de pruebas

- **Unitarios** (`apps/api`): puerta principal en CI; validan controladores y servicios con mocks.
- **Newman** (`apps/postman`): colección Postman contra la API levantada en Docker.
- **E2E** (`apps/e2e`): Playwright sobre el front en Docker; en CI corre solo Chromium.

Flujos críticos cubiertos por E2E: humo del mapa, administración (ABM), pruebas híbridas API + UI y simulación de despacho.

## Configuración y ejecución

### Requisitos

- Node.js 20+
- Docker Desktop (opcional, para stack containerizado y Newman/E2E contra contenedores)
- MariaDB (solo si desarrollás API o Prisma en el host sin Docker)

### Instalación

```bash
npm install
```

### Variables de entorno

Los secretos no van en el repositorio. Copiá cada plantilla a su archivo local (`.env` y equivalentes están en `.gitignore`):

| Plantilla | Archivo local |
|-----------|----------------|
| `.env.example` | `.env` (raíz; Docker Compose y desarrollo) |
| `packages/database/.env.example` | `packages/database/.env` |
| `apps/e2e/.env.example` | `apps/e2e/.env` |
| `apps/e2e/auth/user.json.example` | `apps/e2e/auth/user.json` |
| `apps/postman/Railroad_environment.example.json` | `apps/postman/Railroad_environment.json` (opcional) |
| `apps/api/jest.setup.env.example.cjs` | `apps/api/jest.setup.env.cjs` |

Completá al menos `MARIADB_ROOT_PASSWORD` y `DATABASE_URL` en el `.env` de la raíz. Para overrides de puertos o credenciales en Docker, podés usar `docker-compose.override.yml` (también ignorado por git).

### Base de datos

El seed incluye datos de la red ferroviaria uruguaya (`estacionData.json`, `recorridosData.json`, rutas y roles base).

En el host, desde `packages/database`:

```bash
npx prisma db push
npx prisma db seed
```

Con Docker, el servicio `railroad-server` aplica esquema y seed al arrancar.

### Desarrollo en el host

```bash
npm run dev
```

API en `http://localhost:3000` y front en `http://localhost:5173`.

### Docker

Stack: MariaDB (`db-railroad`), API (`railroad-server`) y web (`railroad-web`).

```bash
cp .env.example .env
# Editá .env con tus valores reales

docker compose up --build
```

URLs por defecto: API `http://localhost:3000`, front `http://localhost:5173`, MariaDB `localhost:3306`.

`docker compose up` no ejecuta Newman ni Playwright. Solo levanta servicios; en el build local de imágenes pueden correr unitarios con cobertura salvo que uses `DOCKER_RUN_API_TESTS=0`.

Para repetir el mismo orden que en CI, con el stack arriba:

```bash
npm run test:unit
npm run test:newman
npm run test:e2e:ci
```

En Windows (PowerShell), para el build sin repetir unitarios en la imagen:

```powershell
$env:DOCKER_RUN_API_TESTS="0"
docker compose up --build
```

### CI/CD (GitHub Actions)

Workflow: `.github/workflows/ci-railroad.yml`.

Se dispara en cada pull request y en push a `main` y `dev`. Jobs en cadena:

1. **Tests unitarios** — `npm run test:unit`
2. **Newman** — `docker compose up` y `npm run test:newman`
3. **E2E** — stack en Docker, usuario admin de prueba y `npm run test:e2e:ci` (Chromium)

Si falla un job, los siguientes no corren. En E2E fallido se sube el reporte de Playwright como artefacto.

Scripts útiles en la raíz:

| Script | Uso |
|--------|-----|
| `npm run test:unit` | Jest de la API |
| `npm run test:coverage:api` | Cobertura de la API |
| `npm run test:newman` | Colección Postman |
| `npm run test:e2e` | Playwright (navegadores del config) |
| `npm run test:e2e:ci` | Playwright solo Chromium |

---

### Notas de Implementación

#### HAVERSINE para calcular distancia
Aunque no sea la mas exacta, aplicar Haversine es suficiente para este modelo de simulacion
1. seteo delta latitud y longitud y paso a radianes, ademas del radio de la tierra
2. en vez de hacer Math.sin(dLat / 2) * Math.sin(dLat / 2) hago Math.pow(Math.sin(dLat / 2), 2) para acortar
3. calculo como dice la formula el coseno de las latitudes y el seno de la mitad de la longitud
4. Calculo el resto (1 - a) y aplico raiz cuadrada para volver a valores normales antes de sacar el angulo
5. uso Math.atan2 para obtener el angulo central a partir del seno y el coseno calculados
6. Multiplico ese angulo por el radio para que el resultado me dé finalmente en kilómetros

#### Tramo Ruta
Para tramo ruta uso dos estaciones e implemento la distancia entre ambos, entonces siempre habrá una A y una B.
1. busco estaciones en la ruta
2. hago un bucle para recorrer
3. calculo distancia entre la actual y la anterior aplicando Haversine
4. guardo en la BD

#### Controladores vs Servicios
En una arquitectura limpia, los controladores (controllers) solo reciben el pedido, y los servicios (services) son los que tienen el cerebro y la logica de negocio, mover un tren es pura logica de negocio

---
