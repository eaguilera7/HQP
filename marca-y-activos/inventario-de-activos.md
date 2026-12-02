# Inventario de Activos — HQP Ecuador

> **Estado actual (Fase 2 — Demo Local):** Se incorporaron los archivos provisionales de logotipo entregados en `marca-y-activos/logos/`, las copias optimizadas para web en `web/public/`, las tipografías locales Google Fonts bajo `SIL OFL 1.1` y fotografías ilustrativas de demostración para las cuatro categorías. Aún faltan fotografías reales de producción, fichas técnicas validadas y el clip de video de apertura de cacao.

## 1. Resumen de estado actual

- **Logotipos provisionales disponibles en `marca-y-activos/logos/`:** `4` archivos fuente (3 PNG transparentes + 1 JPEG crudo), con 3 copias servidas desde `web/public/logos/`.
- **Tipografías locales verificadas (`SIL OFL 1.1`):** `2` familias Google Fonts empaquetadas localmente (`Cormorant Garamond` y `Plus Jakarta Sans`).
- **Fotografías en demo (`imagenes/` y `web/public/images/`):** `5` fotografías ilustrativas de referencia para la demo (no atribuibles a fincas ni lotes reales de HQP).
- **Video de apertura (`videos/apertura-cacao/`):** `0` clips entregados (en espera de `apertura-cacao-master.mp4`). La portada usa la imagen fija `/images/apertura-cacao-poster.jpg`.

## 2. Inventario detallado por categoría

### 2.1 Logotipos (`marca-y-activos/logos/`)

| ID | Activo | Estado actual | Procedencia | Archivo maestro (`marca-y-activos/`) | Copia servida (`web/public/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `LOG-01` | Logotipo principal a color (azul marino `#061039` + curva naranja `#FD5800`) | **Disponible (provisional demo)** | HQP Ecuador | `logos/Logo HQP Ecuador con fondo transparente-3.png` (`1875×839`) | `/logos/logo-hqp-color.png` |
| `LOG-02` | Logotipo blanco sobre fondo transparente (para fondos oscuros) | **Disponible (provisional demo)** | HQP Ecuador | `logos/Logo HQP Ecuador blanco sobre fondo transparente-2.png` (`1875×839`) | `/logos/logo-hqp-blanco.png` |
| `LOG-03` | Logotipo negro sobre fondo transparente (auxiliar) | **Disponible (provisional demo)** | HQP Ecuador | `logos/Logotipo HQP Ecuador en negro transparente-1.png` (`1875×839`) | `/logos/logo-hqp-negro.png` |
| `LOG-04` | Imagen cruda de referencia | **Disponible (archivo fuente)** | HQP Ecuador | `logos/logo crudo.jpeg` (`1600×715`) | *No se sirve directamente* |
| `LOG-05` | Logotipo vectorial definitivo (`.svg` / `.ai`) | **Pendiente de entrega** | HQP Ecuador | *Por recibir* | *Sustituirá copias PNG en producción* |

### 2.2 Tipografías (`marca-y-activos/tipografias/`)

| ID | Familia tipográfica | Estado actual | Procedencia | Licencia respaldada | Carga en `web/` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `FNT-01` | `Cormorant Garamond` (500, 600, 500i) | **Activa localmente** | Google Fonts / `@fontsource/cormorant-garamond` | `tipografias/Cormorant-Garamond-OFL-1.1.txt` | Empaquetada por Vite en `dist/assets/` (`.woff2`) |
| `FNT-02` | `Plus Jakarta Sans` (400, 500, 600, 700) | **Activa localmente** | Google Fonts / `@fontsource/plus-jakarta-sans` | `tipografias/Plus-Jakarta-Sans-OFL-1.1.txt` | Empaquetada por Vite en `dist/assets/` (`.woff2`) |

### 2.3 Fotografía de producto (`marca-y-activos/imagenes/`)

> **Advertencia obligatoria:** Las 5 imágenes actuales son **material ilustrativo de demostración** generado para evaluar diseño y recorrido en la demo local. **No representan fincas, cultivos, plantas procesadoras ni lotes reales de HQP Ecuador**, y se identifican así tanto aquí como en la interfaz.

| ID | Carpeta | Uso en demo | Estado y carácter | Archivo maestro (`marca-y-activos/`) | Copia optimizada (`web/public/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `IMG-CAC-00` | `imagenes/cacao/` | Portada fija de cacao (respaldo del hero) | **Ilustrativo de demo** *(reemplazar por foto/video real)* | `imagenes/cacao/cacao-portada-ilustrativo.jpg` | `/images/apertura-cacao-poster.jpg` (`1376×768`) |
| `IMG-CAC-01` | `imagenes/cacao/` | Tarjeta y vista categoría Cacao | **Ilustrativo de demo** *(reemplazar por foto real)* | `imagenes/cacao/cacao-categoria-ilustrativo.jpg` | `/images/cacao-editorial.jpg` (`1000×747`) |
| `IMG-ROS-01` | `imagenes/rosas/` | Tarjeta y vista categoría Rosas | **Ilustrativo de demo** *(reemplazar por foto real)* | `imagenes/rosas/rosas-categoria-ilustrativo.jpg` | `/images/rosas-editorial.jpg` (`1000×747`) |
| `IMG-FRU-01` | `imagenes/frutas-frescas/` | Tarjeta y vista categoría Frutas frescas | **Ilustrativo de demo** *(reemplazar por foto real)* | `imagenes/frutas-frescas/frutas-frescas-categoria-ilustrativo.jpg` | `/images/frutas-frescas-editorial.jpg` (`1000×747`) |
| `IMG-PUL-01` | `imagenes/pulpas-de-fruta/` | Tarjeta y vista categoría Pulpas de fruta | **Ilustrativo de demo** *(reemplazar por foto real)* | `imagenes/pulpas-de-fruta/pulpas-de-fruta-categoria-ilustrativo.jpg` | `/images/pulpas-de-fruta-editorial.jpg` (`1000×747`) |

### 2.4 Video de apertura (`marca-y-activos/videos/apertura-cacao/`)

| ID | Activo requerido | Estado actual | Archivo maestro esperado | Copia optimizada prevista (`web/public/`) |
| :--- | :--- | :--- | :--- | :--- |
| `VID-CAC-01` | Video breve de mazorca de cacao abriéndose en dos y caída de granos (`4–6 s`, sin audio, reproducción única) | **Pendiente de entrega / producción** | `videos/apertura-cacao/apertura-cacao-master.mp4` | `/videos/apertura-cacao.mp4` |
