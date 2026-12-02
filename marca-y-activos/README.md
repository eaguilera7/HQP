# Marca y Activos Maestros — HQP Ecuador

## Propósito del área

`marca-y-activos/` es el archivo maestro de identidad visual y recursos originales de **HQP Ecuador** (*High Quality Products*). Aquí se conservan intactos los archivos originales entregados por la empresa o descargados con licencia verificada, junto con la guía de marca, el inventario y el registro legal de licencias.

## Regla fundamental: originales vs. web optimizada

- **`marca-y-activos/` (Originales y maestros):** aquí se guardan los archivos editables, vectores maestros (`.svg`, `.ai`, `.eps`), paquetes tipográficos completos con su archivo `OFL.txt`, fotografías originales en alta resolución y videos maestros sin comprimir o de edición. **No se modifican ni se sirven directamente al navegador.**
- **`web/public/` (Versiones optimizadas para el sitio):** en la Fase 2, desde aquí se exportarán copias comprimidas y listas para producción web (`.webp`, `.woff2`, `.mp4`/`.webm` ligeros y SVG limpio del logo).

## Estructura de subcarpetas

| Carpeta / Archivo | Qué corresponde guardar |
| :--- | :--- |
| [guia-de-marca.md](./guia-de-marca.md) | Sistema visual propuesto para revisión de HQP (color, tipografía Google Fonts verificada, logo, foto y movimiento). |
| [inventario-de-activos.md](./inventario-de-activos.md) | Estado real, procedencia, formato y faltantes de cada recurso gráfico, tipográfico y audiovisual. |
| [licencias.md](./licencias.md) | Licencias comerciales y web verificadas (`SIL OFL 1.1` para fuentes) y política de material ilustrativo. |
| `logos/` | Logotipo oficial de HQP Ecuador en versiones vectoriales y maestras (actualmente vacío, pendiente de entrega). |
| `tipografias/` | Paquetes maestros descargados de Google Fonts (`Cormorant Garamond` y `Plus Jakarta Sans`) junto con su `OFL.txt`. |
| `imagenes/cacao/` | Fotografía maestra real del producto protagonista (mazorca, grano, procesos). |
| `imagenes/rosas/` | Fotografía maestra real de rosas de exportación. |
| `imagenes/frutas-frescas/` | Fotografía maestra real de frutas frescas ecuatorianas. |
| `imagenes/pulpas-de-fruta/` | Fotografía maestra real de pulpas de fruta y empaque. |
| `videos/apertura-cacao/` | Video maestro y fotograma/poster de la secuencia de apertura de la mazorca de cacao. |

> **Nota sobre uso de material ilustrativo:** si en la Fase 2 se llegara a utilizar alguna imagen o video temporal de referencia mientras HQP produce los propios, deberá quedar documentado explícitamente como *ilustrativo/temporal* en el inventario y nunca atribuirse a fincas, proveedores o lotes reales de HQP.

Volver al [README raíz](../README.md).
