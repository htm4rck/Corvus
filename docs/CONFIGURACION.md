# Configuración · Corvus

Consolidación documental del 2026-11-15. Los comandos se obtuvieron de los manifiestos de esta copia; no se ejecutaron builds ni operaciones de negocio para redactar esta guía. El detalle histórico está en la wiki.

[README](../README.md) · [Mapa documental](https://dev.tordo.io/tecolyt/ui/wiki?path=Gobierno%2FDocumentacion%2FRepositorios%2FCorvus%2FIndice.md)

## Opciones por componente

Las siguientes claves son referencias observadas en código, no una afirmación de obligatoriedad o de valor predeterminado. Los valores reales no se copian.

| Clave | Consumidor observado | Valor / requisito |
|---|---|---|
| `BIND_ADDRESS` | `apps/api/src/main.rs` | Consultar la configuración del consumidor; secreto fuera de Git cuando aplique |
| `CENTRAL_DATABASE_URL` | `apps/api/src/main.rs` | Consultar la configuración del consumidor; secreto fuera de Git cuando aplique |
| `CORVUS_ANALYTICS_SOURCES` | `apps/api/src/sales_source.rs` | Consultar la configuración del consumidor; secreto fuera de Git cuando aplique |
| `DATABASE_URL` | `apps/api/src/main.rs` | Consultar la configuración del consumidor; secreto fuera de Git cuando aplique |
| `RUST_LOG` | `apps/api/src/main.rs` | Consultar la configuración del consumidor; secreto fuera de Git cuando aplique |
| `UI_DIR` | `apps/api/src/main.rs` | Consultar la configuración del consumidor; secreto fuera de Git cuando aplique |

## Dependencias externas

Consultar las instrucciones específicas consolidadas abajo y los anexos registrados en README. Si no hay definición suficiente en las fuentes, el requisito queda pendiente de documentar; no se infiere un comportamiento nuevo.

## Acceso, identidad y empresa

Las instrucciones o referencias específicas se conservan a continuación; sus fuentes y limitaciones siguen identificadas.

### Fuente: `README.md`

Consultar **Ingesta por dominio, sin componentes por empresa** en la [fuente local conservada](../README.md). Se mantiene por sus consumidores; contrastar versiones y comandos con los manifiestos de arriba.

### Fuente: `docs/runbook.md`

Consultar **Operar ingestas por dominio y empresa** en la [fuente local conservada](runbook.md). Se mantiene por sus consumidores; contrastar versiones y comandos con los manifiestos de arriba.

## Persistencia y preparación local

Consultar las instrucciones específicas consolidadas abajo y los anexos registrados en README. Si no hay definición suficiente en las fuentes, el requisito queda pendiente de documentar; no se infiere un comportamiento nuevo.

## Rutas, puertos y prefijos

Consultar las instrucciones específicas consolidadas abajo y los anexos registrados en README. Si no hay definición suficiente en las fuentes, el requisito queda pendiente de documentar; no se infiere un comportamiento nuevo.

## Ambientes y secretos

No versionar `.env`, tokens, certificados ni valores de producción. Los nombres observados no acreditan acceso ni autorización. Usar el mecanismo de secretos y los perfiles ya definidos; los ejemplos preservados son documentales.
