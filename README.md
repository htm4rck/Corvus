# Corvus

Backend Rust y UI Angular básica para la plataforma de datos analíticos de Tordo. Reimplementación iniciada por decisión del propietario el 2026-10-30. Los modelos, puertos y casos de uso viven en Tordo.SDK/rust/corvus-core siguiendo la arquitectura Business/SDK.Business.

La primera fase entrega eventos durables con replay compatible, lotes con validación estructural real, publicación transaccional de snapshots, alcance por empresa y una UI de operación inicial. Añade el piloto comercial Acme con curado de comprobantes/pedidos y serving de tres consultas registradas. Ingesta incremental, catálogo universal, linaje y workers siguen pendientes.

El backend Quarkus previo y su README se conservan íntegros en legacy/. AnpyeReports permanece en su repositorio; Tordo.Reports es el nuevo producto complementario de BI.

## Ejecutar y verificar

Requiere Tordo.SDK y Tordo.Reports como checkouts hermanos, Rust 1.85.1, Node 24, Docker y la red DEV de Tordo.Platform. Los lockfiles están versionados.

```sh
cargo build --locked
cargo clippy --locked --all-targets -- -D warnings
cd apps/ui
npm ci
npm run build -- --base-href /corvus/
npm test -- --watch=false
cd ../..
python3 scripts/bootstrap_dev.py
python3 scripts/bootstrap_mysql_dev.py
python3 scripts/apply_dev_routes.py
python3 scripts/verify_dev.py
```

También se debe compilar Tordo.Reports y su UI antes del bootstrap compartido. Los scripts sólo provisionan las nuevas bases/servicios analytics DEV. El token para las operaciones del fixture está en .runtime/stack.json, archivo privado excluido de Git.

- UI DEV: https://dev.tordo.io/corvus/
- UI local mediante gateway: http://127.0.0.1:8000/corvus/
- Salud: /corvus/health mediante gateway, o http://127.0.0.1:8086/health

Ver [arquitectura, contratos, continuidad y límites](https://dev.tordo.io/tecolyt/ui/wiki?path=Z_Archivo%2FMigracion%20documental%202026-11-15%2FCorvus%2Fdocs%2Farchitecture.md). No hay migración de datos históricos ni despliegue de producción en esta primera fase.

## Piloto Acme disponible en DEV

[Acme: ingesta Birdport/Amazilia y tres reportes](https://dev.tordo.io/tecolyt/ui/wiki?path=Z_Archivo%2FMigracion%20documental%202026-11-15%2FCorvus%2Fdocs%2Facme-sales-ingestion-design.md), con reconocimiento de datos DEV y requisitos de homologación a la arquitectura Business. Estado: ejecutado y verificado. Ver [operación y aceptación](https://dev.tordo.io/tecolyt/ui/wiki?path=Z_Archivo%2FMigracion%20documental%202026-11-15%2FCorvus%2Fdocs%2Facme-pilot-runbook.md).


## Ingesta por dominio, sin componentes por empresa

El producto organiza definiciones reutilizables de ingesta por dominio y scope de empresa. `sales_documents` publica bronce, plata y oro en esquemas separados. Acme es configuración/datos del ejemplo, no un componente. El modelo vigente está en `Tordo.SDK/rust/docs/analytics-product-model.md`; ver [operación por dominio](docs/runbook.md).

## Publicación

Ver [CI e imágenes para DEV](https://dev.tordo.io/tecolyt/ui/wiki?path=Z_Archivo%2FMigracion%20documental%202026-11-15%2FCorvus%2Fdocs%2FRELEASE_DEV.md). La publicación utiliza la distribución Rust del SDK fijada a un commit; no depende de cambios locales sin publicar.

<!-- tecolyt:documentacion-base:v1 -->

## Identidad y responsables

Propietario documental: Tordo interno. La asignación nominal del responsable técnico se mantiene en el proyecto; esta migración no asigna cargos ni crea registros de catálogo.

## Mapa del repositorio

`apps/`, `docs/`, `infra/`, `legacy/`, `scripts/`, `source/`. Consultar el detalle por componente en Desarrollo y en los anexos conservados.
## Por dónde empezar

[Desarrollo](docs/DESARROLLO.md) · [Configuración](docs/CONFIGURACION.md) · [Pruebas](docs/PRUEBAS.md)

## Documentación canónica en la wiki

[Mapa documental en la wiki](https://dev.tordo.io/tecolyt/ui/wiki?path=Gobierno%2FDocumentacion%2FRepositorios%2FCorvus%2FIndice.md) · [Referencias de desarrollo](https://dev.tordo.io/tecolyt/ui/wiki?path=Arquitectura%2FEstandares%2FIndice.md)

## Registro documental adicional

| Ruta | Motivo de conservación | Condición |
|---|---|---|
| `apps/ui/AGENTS.md` | CONSERVAR | Revisión del consumidor o condición de retiro antes de la baja |
| `docs/runbook.md` | Fuente del manifiesto de manuales; preservar hechos y procedencia | Revisión del consumidor o condición de retiro antes de la baja |

El registro corresponde a esta normalización documental. Los archivos de fuente editorial, contratos y herramientas conservan su autoridad hasta migrar sus consumidores; no se consideran otra definición funcional mantenida.
