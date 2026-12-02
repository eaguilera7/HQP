# Inventario de Activos — HQP Ecuador

> **Fecha de corte inicial:** al revisar el espacio de trabajo en esta fase, la carpeta del proyecto estaba vacía. No existen aún archivos binarios originales entregados por HQP Ecuador. Este inventario deja registrada la línea base real y los entregables requeridos antes de construir la demo final.

## 1. Resumen de estado actual

- **Activos propios de HQP disponibles actualmente:** `0` (logotipo, fotos y videos pendientes de entrega).
- **Tipografías con licencia verificada listas para descarga en Fase 2:** `2` familias de Google Fonts (`Cormorant Garamond` y `Plus Jakarta Sans`).
- **Activos optimizados en `web/public/`:** `0` (la carpeta permanece reservada para la siguiente fase).

## 2. Inventario detallado por categoría

### 2.1 Logotipos (`marca-y-activos/logos/`)

| ID | Activo requerido | Estado actual | Procedencia | Formato maestro esperado | Derivado previsto en `web/public/` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `LOG-01` | Logotipo principal HQP Ecuador | **Pendiente de entrega** | HQP Ecuador | `.svg` vectorial (y editable `.ai`/`.eps`) | `/images/logo-hqp.svg` |
| `LOG-02` | Versión monocroma clara (sobre `#163024`) | **Pendiente de entrega** | HQP Ecuador | `.svg` | `/images/logo-hqp-claro.svg` |
| `LOG-03` | Favicon / isotipo reducido | **Pendiente de entrega** | HQP Ecuador | `.svg` + `.png` (`512x512`) | `/favicon.svg` + `/apple-touch-icon.png` |

### 2.2 Tipografías (`marca-y-activos/tipografias/`)

| ID | Familia tipográfica | Estado actual | Procedencia | Formato maestro esperado | Derivado previsto en `web/public/` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `FNT-01` | `Cormorant Garamond` (400, 500, 600, 400i) | **Licencia verificada / Descarga pendiente para Fase 2** | Google Fonts (`google/fonts`) | `.ttf` / `.woff2` + `OFL.txt` | `/fonts/cormorant-garamond-*.woff2` |
| `FNT-02` | `Plus Jakarta Sans` (400, 500, 600, 700) | **Licencia verificada / Descarga pendiente para Fase 2** | Google Fonts (`google/fonts`) | `.ttf` / `.woff2` + `OFL.txt` | `/fonts/plus-jakarta-sans-*.woff2` |

### 2.3 Fotografía de producto (`marca-y-activos/imagenes/`)

| ID | Carpeta | Activo requerido | Estado actual | Procedencia | Formato maestro esperado | Derivado previsto en `web/public/` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `IMG-CAC-01` | `imagenes/cacao/` | Portada estática / `poster` mazorca de cacao (escritorio y móvil) | **Pendiente de entrega** | HQP Ecuador (producción real) | `.jpg`/`.png`/`.tiff` alta resolución (`≥ 2400 px`) | `/images/apertura-cacao-poster-*.webp` |
| `IMG-CAC-02` | `imagenes/cacao/` | Galería de categoría y granos/lotes de cacao | **Pendiente de entrega** | HQP Ecuador | Alta resolución (`≥ 1600 px`) | `/images/cacao-*.webp` |
| `IMG-ROS-01` | `imagenes/rosas/` | Galería de rosas de exportación (botón, tallo y empaque) | **Pendiente de entrega** | HQP Ecuador | Alta resolución (`≥ 1600 px`) | `/images/rosas-*.webp` |
| `IMG-FRU-01` | `imagenes/frutas-frescas/` | Galería de frutas frescas ecuatorianas | **Pendiente de entrega** | HQP Ecuador | Alta resolución (`≥ 1600 px`) | `/images/frutas-frescas-*.webp` |
| `IMG-PUL-01` | `imagenes/pulpas-de-fruta/` | Galería de pulpas de fruta y presentaciones industriales | **Pendiente de entrega** | HQP Ecuador | Alta resolución (`≥ 1600 px`) | `/images/pulpas-de-fruta-*.webp` |

### 2.4 Video de apertura (`marca-y-activos/videos/apertura-cacao/`)

| ID | Activo requerido | Estado actual | Procedencia | Formato maestro esperado | Derivado previsto en `web/public/` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `VID-CAC-01` | Toma maestra horizontal: mazorca de cacao abriéndose y caída de granos (`4–6 s`, sin audio) | **Pendiente de entrega / producción** | HQP Ecuador / productora designada | ProRes o MP4 maestro (`1080p/4K`, `16:9`) | `/videos/apertura-cacao-desktop.mp4` + `.webm` |
| `VID-CAC-02` | Adaptación o toma vertical móvil (`9:16` / `4:5`, sin audio) | **Pendiente de entrega / producción** | HQP Ecuador / productora designada | ProRes o MP4 maestro (`1080x1920` o `1080x1350`) | `/videos/apertura-cacao-mobile.mp4` + `.webm` |

## 3. Regla estricta sobre material ilustrativo temporal

Si en la fase de construcción de la demo local (`web/`) HQP Ecuador aún no ha entregado sus fotografías o video definitivos y autoriza usar material ilustrativo de apoyo para probar la interfaz:

1. Cada archivo temporal debe contar con **licencia comercial verificada** y quedar registrado en [licencias.md](./licencias.md).
2. Debe quedar **identificado explícitamente como material ilustrativo/referencial** tanto en este inventario como en la leyenda o documentación de la demo.
3. **Está prohibido** presentar fotografías o videos ilustrativos como si pertenecieran a fincas, cultivos, centros de acopio, proveedores o lotes reales de HQP Ecuador.
