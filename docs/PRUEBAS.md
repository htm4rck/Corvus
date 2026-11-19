# Pruebas · Corvus

Consolidación documental del 2026-11-15. Los comandos se obtuvieron de los manifiestos de esta copia; no se ejecutaron builds ni operaciones de negocio para redactar esta guía. El detalle histórico está en la wiki.

[README](../README.md) · [Mapa documental](https://dev.tordo.io/tecolyt/ui/wiki?path=Gobierno%2FDocumentacion%2FRepositorios%2FCorvus%2FIndice.md)

## Preparación del entorno de prueba

Preparar las dependencias indicadas por cada script. Las pruebas que incluyen DEV, proveedores reales o mutaciones necesitan un destino explícito; esta normalización no las ejecuta ni concede esa autorización.

## Comandos por componente

| Directorio | Comando disponible | Condición |
|---|---|---|
| `.` | `cargo build` | Toolchain y features del workspace |
| `.` | `cargo test` | Confirmar infraestructura desechable de integración |
| `apps/api` | `cargo build` | Toolchain y features del workspace |
| `apps/api` | `cargo test` | Confirmar infraestructura desechable de integración |
| `apps/ui` | `npm run build` | Script declarado; revisar destino y requisitos antes de ejecutar |
| `apps/ui` | `npm run test` | Script declarado; revisar destino y requisitos antes de ejecutar |
| `legacy/quarkus-api` | `bash gradlew check` | Usar la configuración de pruebas del wrapper |

### Fuente: `README.md`

Consultar **Ejecutar y verificar** en la [fuente local conservada](../README.md). Se mantiene por sus consumidores; contrastar versiones y comandos con los manifiestos de arriba.

### Fuente: `apps/ui/README.md`

#### Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

### Fuente: `apps/ui/README.md`

#### Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

### Fuente: `docs/architecture.md`

#### DEV y verificación

Rust 1.85.1 y lockfile fijados. Las APIs usan el SDK hermano por path; todavía no hay artefacto Cargo publicado. PostgreSQL de analytics y el MySQL opcional son contenedores nuevos de laboratorio; sus datos no pertenecen a las bases operativas del stack existente. Cada catálogo usa su base y usuario propios.

`bootstrap_dev.py` crea secretos privados, provisiona esas bases, ejecuta migraciones y arranca los binarios compilados como contenedores sin privilegios. `deploy_dev_containers.py` recrea sólo las dos APIs para cargar nuevos binarios/UI. Las imágenes runtime están fijadas por digest y los volúmenes de aplicación son de sólo lectura; el DEV usa artefactos Linux compilados en este host, no imágenes de release.

`apply_dev_routes.py` obtiene la configuración actual del Kong DEV, conserva backup privado y añade/actualiza sólo los dos servicios propios. La configuración de fuente también está en Tordo.Platform/kong/kong.dev.yml. Hasta desplegar esa fuente por el flujo normal de Platform, un reinicio del Kong que recargue su checkout anterior requiere volver a ejecutar el script. No cambia Kong PROD.

```sh
cargo build --locked
cd apps/ui && npm ci && npm run build -- --base-href /corvus/
cd ../..
python3 scripts/bootstrap_dev.py
python3 scripts/bootstrap_mysql_dev.py
python3 scripts/apply_dev_routes.py
python3 scripts/verify_dev.py
```

UI: https://dev.tordo.io/corvus/ o http://127.0.0.1:8000/corvus/. Desarrollo con recarga: `npm start -- --port 4206 --proxy-config proxy.conf.json` desde apps/ui.

La evidencia reproducible se guarda en `.runtime/verification.json` y los scripts. El cierre de esta fase no declara aceptadas REP13–REP20 completas ni todo el alcance datalake/BI.

### Fuente: `docs/runbook.md`

Consultar **Verificación** en la [fuente local conservada](runbook.md). Se mantiene por sus consumidores; contrastar versiones y comandos con los manifiestos de arriba.

## Casos relevantes y negativos

Consultar las instrucciones específicas consolidadas abajo y los anexos registrados en README. Si no hay definición suficiente en las fuentes, el requisito queda pendiente de documentar; no se infiere un comportamiento nuevo.

## Resultado esperado y limpieza

Consultar las instrucciones específicas consolidadas abajo y los anexos registrados en README. Si no hay definición suficiente en las fuentes, el requisito queda pendiente de documentar; no se infiere un comportamiento nuevo.

## Cobertura y límites conocidos

Esta entrega comprueba documentación, enlaces y consumidores; no certifica funcionalidad ni aceptación productiva. Se conservan las limitaciones originales y los resultados fechados en la wiki.

## Aceptación y evidencia

[Fuentes y evidencias documentales](https://dev.tordo.io/tecolyt/ui/wiki?path=Gobierno%2FDocumentacion%2FRepositorios%2FCorvus%2FIndice.md). Build, prueba local, despliegue y aceptación de negocio se registran por separado.
