---
name: hqp-diseno-catalogo-cotizaciones
description: >-
  Usar esta skill al diseñar, maquetar, editar o revisar cualquiera de las vistas
  comerciales de HQP Ecuador: el inicio, la portada y apertura audiovisual de cacao,
  el catálogo general, las páginas de categoría (Cacao, Rosas, Frutas frescas,
  Pulpas de fruta), las fichas individuales de producto y el flujo o formulario de
  solicitud de cotización.
---

# Diseño de Catálogo B2B y Cotizaciones — HQP Ecuador

Esta skill define las reglas obligatorias de diseño, identidad visual, accesibilidad y veracidad comercial para construir o modificar la interfaz de **HQP Ecuador** (*High Quality Products*) en `web/`.

## Paso 0: Lectura obligatoria antes de diseñar o editar

Antes de escribir componentes, estilos o textos de interfaz, leer y verificar siempre los siguientes documentos del proyecto:

1. [guia-de-marca.md](../../../marca-y-activos/guia-de-marca.md) — Paleta marfil, azul marino y naranja puntual, uso del logotipo color/blanco, tipografías y movimiento.
2. [arquitectura-web.md](../../../documentacion/arquitectura-web.md) — Mapa de rutas, roles de cada vista y guion técnico de la apertura de cacao.
3. [categorias.json](../../../contenido-y-datos/categorias.json) — Orden oficial e identificadores de las cuatro categorías confirmadas.
4. [campos-de-ficha.md](../../../contenido-y-datos/campos-de-ficha.md) — Campos autorizados cuando existan fichas validadas y regla de omisión limpia.
5. [solicitud-de-cotizacion.md](../../../contenido-y-datos/solicitud-de-cotizacion.md) — Recorrido completo, campos separados, resumen editable y mensaje de simulación local.
6. [pendientes-de-validacion.md](../../../contenido-y-datos/pendientes-de-validacion.md) — Qué datos NO están confirmados aún (prohibido inventarlos).

---

## Reglas verificables de diseño e implementación

### 1. Modelo comercial, portada y jerarquía de producto
- **Protagonismo del cacao**: en la primera pantalla (`/`), presentar a HQP Ecuador como exportador ecuatoriano hacia los Países Bajos con el cacao con mayor peso visual e incluir dos acciones funcionales: **`Explorar el catálogo`** y **`Solicitar cotización`**.
- **Cuatro categorías navegables**: leer dinámicamente `Cacao`, `Rosas`, `Frutas frescas` y `Pulpas de fruta` desde `contenido-y-datos/categorias.json` en orden `1..4`.
- **Componentes unificados entre categorías**: las vistas y tarjetas de las cuatro categorías comparten exactamente el mismo diseño, retícula y componentes base.
- **Fichas individuales condicionales**: mostrar fichas individuales únicamente cuando `fichasValidadasDisponibles === true` y existan productos confirmados; en caso contrario, omitirlas y dirigir a cotización por categoría.
- **Prohibiciones absolutas**: no incluir precios, divisas de venta, carrito, botones de pago ni conexión a servicios externos. Usar únicamente información comercial validada.

### 2. Color, logotipo y contraste (Tokens de `guia-de-marca.md`)
- **Logotipo**:
  - Usar la versión **a color** (`/logos/logo-hqp-color.png`) sobre fondos claros (`#FAF7F2`, `#F3EFE6`).
  - Usar la versión **blanca** (`/logos/logo-hqp-blanco.png`) sobre fondos oscuros (`#061039`, `#0D1B4C`).
- **Paleta oficial de la demo (editorial minimalista)**:
  - Fondo dominante: `#FAF7F2` (Marfil cálido) y superficie secundaria `#F3EFE6` (Arena marfil).
  - Texto y secciones oscuras: `#061039` (Azul marino HQP) y apoyo `#0D1B4C`; texto secundario `#4A5268`; borde sutil `#DDD6C8`.
  - Acentos puntuales naranja: `#FD5800` (curva del logo, acentos sobre `#061039` o botón con texto `#061039`) y `#B83D00` (texto de acento y foco `:focus-visible` sobre fondos claros).
- **Combinaciones prohibidas**: nunca colocar texto `#FAF7F2` sobre `#FD5800` (`2.99:1`, insuficiente) ni texto pequeño `#FD5800` sobre `#FAF7F2`.
- **Contraste mínimo verificable**: `≥ 4.5:1` para texto normal y controles; `≥ 3:1` para titulares grandes (`≥ 24 px`).

### 3. Tipografía (Google Fonts autoalojadas bajo `SIL OFL 1.1`)
- **Titulares (`h1–h3`)**: `'Cormorant Garamond', Georgia, serif` (pesos `500`, `600`).
- **Cuerpo, navegación, botones y formularios**: `'Plus Jakarta Sans', system-ui, sans-serif` (pesos `400`, `500`, `600`, `700`).
- **Números y datos**: `font-variant-numeric: tabular-nums`.
- **Legibilidad**: ancho máximo de lectura `≤ 65ch`; texto breve y conciso; tamaño base mínimo `16 px`; interlineado `≥ 1.5`.
- Servir las fuentes localmente (vía paquetes empaquetados y licencias `OFL.txt` respaldadas en `marca-y-activos/tipografias/`) sin peticiones externas en tiempo de ejecución.

### 4. Espaciado, fotografía y movimiento
- **Espaciado**: escala en múltiplos de `8 px` con amplio aire entre bloques (`64–96 px` escritorio; `48–64 px` móvil).
- **Fotografía**: priorizar imágenes limpias guardadas en `web/public/images/` con maestro en `marca-y-activos/imagenes/`. Toda imagen ilustrativa temporal debe quedar identificada en inventario y UI sin atribuirse a fincas o productos reales de HQP.
- **Apertura audiovisual de cacao**:
  - Preparar el hero para reproducir un video de mazorca abriéndose en dos y granos cayendo **sin sonido (`muted`), en línea (`playsinline`) y una sola vez** (sin `loop`) cuando exista en `marca-y-activos/videos/apertura-cacao/`.
  - Mientras falte el clip, ante fallo de reproducción o con `prefers-reduced-motion: reduce`, mostrar la imagen fija de cacao.
  - Mantener título, navegación y ambos botones disponibles desde la primera carga (`t = 0s`).

### 5. Flujo de solicitud de cotización
- Recorrido obligatorio: **catálogo → categoría o producto → solicitud → resumen → confirmación de demo**.
- Conservar seleccionada la categoría o producto de origen y permitir cambiarla manualmente.
- Campos obligatorios del formulario: `nombre`, `empresa`, `correo comercial`, `teléfono`, `producto o categoría de interés`, `cantidad` (numérica estrictamente positiva `> 0`, **separada** de unidad), `unidad` (campo separado), `ciudad de destino`, `país de destino` y `mensaje` (opcional).
- Antes de confirmar, mostrar un **resumen editable** que permita volver a modificar cualquier campo sin perder lo capturado.
- Al confirmar, mostrar literalmente **`Solicitud simulada. No se envió ningún dato`** y explicar que en la versión final el equipo de HQP contactará al comprador para revisar disponibilidad y condiciones.

---

## Lista de verificación obligatoria antes de entregar una vista

1. **Escritorio y móvil (`375 px` – `1280 px`)**: cero desbordamiento horizontal; botones/inputs táctiles `≥ 44 px`; lectura limpia.
2. **Navegación con teclado**: todo elemento interactivo accesible con `Tab`, operable con `Enter`/`Space` y menú cerrable con `Escape`, con `:focus-visible` nítido.
3. **Movimiento reducido (`prefers-reduced-motion: reduce`)**: portada en imagen fija sin reproducción automática ni desplazamientos bruscos.
4. **Recorrido de cotización**: contexto preseleccionado desde categoría, cantidad positiva validada y separada de unidad, resumen editable y mensaje exacto `Solicitud simulada. No se envió ningún dato`.
5. **Integridad comercial y de marca**: logo a color sobre marfil y blanco sobre azul marino, sin precios ni carrito, sin llamadas externas en ejecución.
