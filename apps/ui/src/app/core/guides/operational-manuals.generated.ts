// Generated from Tordo.Platform/docs/manuales by scripts/generate-screen-guides.py.
export interface OperationalManual {id:string;title:string;description:string;group:string;path:string;applications:readonly string[];routes:Readonly<Record<string,readonly string[]>>;}
export const OPERATIONAL_MANUALS:readonly OperationalManual[]=[
  {
    "id": "corvus-manual-usuario",
    "title": "Corvus — manual de usuario",
    "description": "Corvus — manual de usuario",
    "group": "Procedimientos compartidos",
    "applications": [
      "corvus"
    ],
    "routes": {},
    "path": "Manuales/Aplicaciones/Corvus/manual-usuario.md"
  },
  {
    "id": "compartido-acceso-y-soporte",
    "title": "Acceso y soporte para todas las aplicaciones",
    "description": "Acceso y soporte para todas las aplicaciones",
    "group": "Procedimientos compartidos",
    "applications": [
      "amazilia",
      "cyanocitta",
      "aquila",
      "anser",
      "carabo",
      "columba",
      "corvus",
      "passer",
      "buteo",
      "tecolyt",
      "tordo-core",
      "tordo-service",
      "one",
      "reports",
      "odoo",
      "origins",
      "rnc",
      "learnex-exporter",
      "mimus",
      "leanix-reports",
      "sternia",
      "birdport"
    ],
    "routes": {},
    "path": "Manuales/Compartidos/acceso-y-soporte.md"
  },
  {
    "id": "corvus-acceso",
    "title": "Cargar el espacio autorizado",
    "description": "Cargar el espacio autorizado",
    "group": "Guía de esta pantalla",
    "applications": [
      "corvus"
    ],
    "routes": {
      "corvus": [
        "/workspace/Alcance"
      ]
    },
    "path": "Manuales/Aplicaciones/Corvus/manual-usuario.md"
  },
  {
    "id": "corvus-lotes",
    "title": "Crear y validar un lote",
    "description": "Crear y validar un lote",
    "group": "Guía de esta pantalla",
    "applications": [
      "corvus"
    ],
    "routes": {
      "corvus": [
        "/workspace/Lotes"
      ]
    },
    "path": "Manuales/Aplicaciones/Corvus/manual-usuario.md"
  },
  {
    "id": "corvus-datasets",
    "title": "Publicar y comprobar el snapshot",
    "description": "Publicar y comprobar el snapshot",
    "group": "Guía de esta pantalla",
    "applications": [
      "corvus"
    ],
    "routes": {
      "corvus": [
        "/workspace/Datasets"
      ]
    },
    "path": "Manuales/Aplicaciones/Corvus/manual-usuario.md"
  },
  {
    "id": "corvus-ingestas",
    "title": "Ejecutar una ingesta de dominio",
    "description": "Ejecutar una ingesta de dominio",
    "group": "Guía de esta pantalla",
    "applications": [
      "corvus"
    ],
    "routes": {
      "corvus": [
        "/workspace/Ingestas"
      ]
    },
    "path": "Manuales/Aplicaciones/Corvus/manual-usuario.md"
  }
];
