# Desarrollo · Corvus

Consolidación documental del 2026-11-15. Los comandos se obtuvieron de los manifiestos de esta copia; no se ejecutaron builds ni operaciones de negocio para redactar esta guía. El detalle histórico está en la wiki.

[README](../README.md) · [Mapa documental](https://dev.tordo.io/tecolyt/ui/wiki?path=Gobierno%2FDocumentacion%2FRepositorios%2FCorvus%2FIndice.md)

## Requisitos y versiones

| Manifiesto | Stack | Requisito observado |
|---|---|---|
| `Cargo.toml` | Rust | Versión declarada en el manifiesto/wrapper; no se fija otra versión aquí |
| `apps/api/Cargo.toml` | Rust | Versión declarada en el manifiesto/wrapper; no se fija otra versión aquí |
| `apps/ui/package.json` | Node | @angular/core: `^22.2.0`; typescript: `~6.0.2` |
| `legacy/quarkus-api/build.gradle` | Java/Gradle | Versión declarada en el manifiesto/wrapper; no se fija otra versión aquí |

## Instalación

| Directorio | Instalación | Condición |
|---|---|---|
| `apps/ui` | `npm ci` | Lock presente; requiere acceso al registro privado |

### Fuente: `docs/runbook.md`

Consultar **Instalación y actualización DEV** en la [fuente local conservada](runbook.md). Se mantiene por sus consumidores; contrastar versiones y comandos con los manifiestos de arriba.

## Ejecución local

| Directorio | Comando disponible | Condición |
|---|---|---|
| `apps/ui` | `npm run start` | Script declarado; preparar configuración y dependencias |

## Estructura y puntos de extensión

Directorios existentes: `apps`, `docs`, `infra`, `legacy`, `scripts`, `source`. La responsabilidad detallada se conserva en los fragmentos y anexos siguientes.

### Fuente: `apps/ui/README.md`

#### Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Convenciones específicas y flujo de cambios

Aplicar las instrucciones AGENTS.md más cercanas cuando existan y las referencias centrales de [Arquitectura/Estandares](https://dev.tordo.io/tecolyt/ui/wiki?path=Arquitectura%2FEstandares%2FIndice.md). Las reglas específicas y contratos de la revisión conservan prioridad sobre una plantilla genérica.

## Diagnóstico local

Consultar las instrucciones específicas consolidadas abajo y los anexos registrados en README. Si no hay definición suficiente en las fuentes, el requisito queda pendiente de documentar; no se infiere un comportamiento nuevo.
