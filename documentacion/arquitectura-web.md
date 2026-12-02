# Arquitectura Web y Experiencia — HQP Ecuador

Este documento define la estructura de vistas, los recorridos B2B, la estrategia idiomática y el diseño de la apertura audiovisual de cacao para la demo local en `web/`.

## 1. Principios de arquitectura B2B

- **Claridad desde el primer segundo**: cualquier importador comprende al instante qué exporta HQP Ecuador, hacia dónde (**Países Bajos**) y cómo iniciar una solicitud de cotización.
- **Arquitectura uniforme por categoría**: las cuatro categorías (`Cacao`, `Rosas`, `Frutas frescas` y `Pulpas de fruta`) comparten exactamente los mismos componentes, retícula y jerarquía visual, con el cacao ocupando el protagonismo en la portada.
- **Cero fricción transaccional falsa**: no existen precios, carrito, botones de pago ni servicios externos. Toda intención comercial converge en `"Solicitar cotización"`.
- **Integridad de datos**: las fichas individuales de producto solo se habilitan cuando HQP haya validado sus datos reales; mientras tanto, el flujo opera a nivel de categoría confirmada sin inventar especificaciones.

## 2. Mapa de vistas y rutas de la demo

| Vista | Ruta | Propósito principal |
| :--- | :--- | :--- |
| **Inicio** | `/` | Presentar a HQP Ecuador hacia los Países Bajos con el cacao como protagonista, las acciones `Explorar el catálogo` y `Solicitar cotización`, y el acceso a las 4 categorías. |
| **Catálogo general** | `/catalogo` | Mostrar las cuatro categorías confirmadas leídas desde `categorias.json`. |
| **Página de categoría** | `/catalogo/:categoria` | Profundizar en una categoría (`cacao`, `rosas`, `frutas-frescas`, `pulpas-de-fruta`), mostrar su introducción breve, fichas confirmadas si existen y acceso a cotización con la categoría preseleccionada. |
| **Ficha individual** *(condicional)* | `/catalogo/:categoria/:producto` | Mostrar detalle técnico validado únicamente cuando `fichasValidadasDisponibles` sea `true`. |
| **Solicitud de cotización** | `/cotizacion` | Recorrido completo: solicitud → resumen editable → confirmación de demo (`Solicitud simulada. No se envió ningún dato`). |
| **Sobre HQP y contacto** | `/sobre-hqp` | Resumen institucional confirmado y espacios reservados para historia y canales oficiales pendientes de validación. |

## 3. Detalle de vistas y recorridos

### 3.1 Inicio (`/`)
1. **Cabecera clara**: logotipo a color sobre marfil (`#FAF7F2`), navegación (`Inicio`, `Catálogo`, `Sobre HQP`) y CTA `"Solicitar cotización"`.
2. **Apertura / Portada protagonista de cacao**: bloque principal presentando a HQP Ecuador como exportador ecuatoriano hacia los Países Bajos, con el cacao en primer plano, dos acciones funcionales (**`Explorar el catálogo`** y **`Solicitar cotización`**) y soporte preparado para video breve de una sola reproducción con imagen fija de respaldo.
3. **Cuatro categorías navegables**: tarjetas consistentes de `Cacao`, `Rosas`, `Frutas frescas` y `Pulpas de fruta` leídas desde [categorias.json](../contenido-y-datos/categorias.json).
4. **Banda institucional azul marino (`#061039`) y pie de página**: logotipo blanco (`/logos/logo-hqp-blanco.png`), explicación en tres pasos del proceso consultivo B2B y acceso directo a cotización.

### 3.2 Catálogo y categorías (`/catalogo`, `/catalogo/:categoria`)
- Todas las categorías comparten exactamente la misma plantilla de tarjeta y página de detalle.
- Cada categoría incluye introducción breve, parámetros consultables y botón `"Solicitar cotización"` hacia `/cotizacion?categoria=<id>`.
- Las fichas individuales solo se renderizan cuando existan datos validados por HQP.

### 3.3 Cotización (`/cotizacion`)
- Recorrido completo: **catálogo → categoría o producto → solicitud → resumen editable → confirmación de demo**.
- Conserva seleccionada la categoría o producto de origen y permite cambiarla manualmente.
- Campos separados para `cantidad` (positiva) y `unidad`, además de `nombre`, `empresa`, `correo comercial`, `teléfono`, `ciudad de destino`, `país de destino` y `mensaje` opcional.
- Especificación detallada en [solicitud-de-cotizacion.md](../contenido-y-datos/solicitud-de-cotizacion.md).

### 3.4 Sobre HQP y contacto (`/sobre-hqp`)
- Presenta los datos confirmados de HQP Ecuador y deja visibles como pendientes el relato histórico oficial y los datos de contacto definitivo.

## 4. Estrategia de idiomas (Español e Inglés)

- **Primera demo local**: idioma **español (`es`)** en toda la interfaz, etiquetas, categorías y validaciones.
- **Previsión bilingüe (`en`)**: textos y rutas preparados para incorporar versión en inglés en una fase posterior para compradores europeos.

## 5. Secuencia audiovisual de apertura — Mazorca de cacao

### 5.1 Concepto y comportamiento en la demo actual
- **Guion visual**: plano cercano de una mazorca de cacao abriéndose en dos mitades mientras caen los granos y queda revelada la portada.
- **Reglas de reproducción**: sin sonido (`muted`), en línea (`playsinline`) y **una sola vez** (sin atributo `loop`, manteniendo el último fotograma o transición limpia a portada).
- **Disponibilidad inmediata**: el titular, la navegación y los botones `Explorar el catálogo` y `Solicitar cotización` están disponibles desde la primera carga (`t = 0s`).
- **Estado actual de la demo**: como aún no existe clip de video en `marca-y-activos/videos/apertura-cacao/`, la portada muestra una **imagen fija de cacao** (`/images/apertura-cacao-poster.jpg`, identificada como referencia ilustrativa). Esa misma imagen fija actúa como respaldo automático si el video falla o si el usuario prefiere movimiento reducido (`prefers-reduced-motion: reduce`).

### 5.2 Activos previstos para incorporar el video posteriormente
- **Original maestro**: `marca-y-activos/videos/apertura-cacao/apertura-cacao-master.mp4` (`16:9`, `4–6 s`, sin audio).
- **Copia optimizada servida por la web**: `web/public/videos/apertura-cacao.mp4` (y `.webm` opcional), habilitando `videoAvailable: true` en `web/src/data/siteConfig.js`.
- **Imagen fija de respaldo actual**: `marca-y-activos/imagenes/cacao/cacao-portada-ilustrativo.png` → `web/public/images/apertura-cacao-poster.jpg`.
