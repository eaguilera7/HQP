# Área Web (Futura Demo Local) — HQP Ecuador

## Propósito del área

La carpeta `web/` alojará en la siguiente fase la **demo local navegable** del catálogo B2B y solicitud de cotización de **HQP Ecuador** (*High Quality Products*). Esta fase permanece independiente de WordPress, proveedores de hosting y servicios externos.

## Qué corresponde guardar en cada subcarpeta

| Subcarpeta | Propósito | Estado actual |
| :--- | :--- | :--- |
| `src/` | Código fuente de la aplicación web, vistas, componentes compartidos entre categorías, hojas de estilo (tokens de marca) y lógica de cotización simulada. | Vacía (reservada con `.gitkeep` para Fase 2). |
| `public/` | **Exclusivamente versiones optimizadas** de activos estáticos listas para servirse al navegador (`.woff2`, `.webp`, `.mp4`/`.webm` ligeros y `.svg` minificado del logo). | Vacía (reservada con `.gitkeep` para Fase 2). |

## Reglas obligatorias antes de escribir código en `web/`

1. **Originales vs. optimizados**: nunca colocar archivos maestros editables dentro de `web/public/`; los originales permanecen intactos en [marca-y-activos/](../marca-y-activos/README.md).
2. **Consultar insumos rectores**: leer obligatoriamente [plan-demo-local.md](../documentacion/plan-demo-local.md), [arquitectura-web.md](../documentacion/arquitectura-web.md), [guia-de-marca.md](../marca-y-activos/guia-de-marca.md) y los archivos de [contenido-y-datos/](../contenido-y-datos/README.md).
3. **Activar la skill de diseño**: aplicar las reglas verificables de [hqp-diseno-catalogo-cotizaciones](../.agents/skills/hqp-diseno-catalogo-cotizaciones/SKILL.md) en todas las vistas comerciales.
4. **Cero datos inventados**: si HQP aún no ha validado variedades, fichas o contacto, mostrar únicamente la información confirmada o los estados transparentes previstos.

Volver al [README raíz](../README.md).
