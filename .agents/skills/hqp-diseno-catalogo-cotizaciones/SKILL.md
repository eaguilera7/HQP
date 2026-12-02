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

Esta skill define las reglas obligatorias de diseño, arquitectura visual, accesibilidad y veracidad comercial para construir o modificar la interfaz de **HQP Ecuador** (*High Quality Products*) en `web/`.

## Paso 0: Lectura obligatoria antes de diseñar o editar

Antes de escribir componentes, estilos o textos de interfaz, leer y verificar siempre los siguientes documentos del proyecto:

1. [guia-de-marca.md](../../../marca-y-activos/guia-de-marca.md) — Paleta HEX, proporciones, combinaciones legibles, tipografías aprobadas, fotografía y movimiento.
2. [arquitectura-web.md](../../../documentacion/arquitectura-web.md) — Mapa de rutas, roles de cada vista y guion técnico de la apertura de cacao.
3. [categorias.json](../../../contenido-y-datos/categorias.json) — Orden oficial e identificadores de las cuatro categorías confirmadas.
4. [campos-de-ficha.md](../../../contenido-y-datos/campos-de-ficha.md) — Campos autorizados cuando existan fichas validadas y regla de omisión limpia.
5. [solicitud-de-cotizacion.md](../../../contenido-y-datos/solicitud-de-cotizacion.md) — Conservación de selección, campos del formulario y aviso obligatorio de simulación local.
6. [pendientes-de-validacion.md](../../../contenido-y-datos/pendientes-de-validacion.md) — Qué datos NO están confirmados aún (prohibido inventarlos).

---

## Reglas verificables de diseño e implementación

### 1. Modelo comercial y jerarquía de producto
- **Protagonismo del cacao**: en el inicio (`/`), el cacao ocupa el primer plano visual y narrativo, seguido de accesos claros y ordenados a **Rosas**, **Frutas frescas** y **Pulpas de fruta** (orden `1..4` de `categorias.json`).
- **Componentes unificados entre categorías**: las vistas y tarjetas de `Cacao`, `Rosas`, `Frutas frescas` y `Pulpas de fruta` deben compartir exactamente la misma arquitectura de componentes, retícula, estilos y niveles tipográficos. No crear diseños aislados o estilos incompatibles por categoría.
- **Llamada a la acción única**: usar exactamente **`Solicitar cotización`** como CTA principal.
- **Prohibiciones absolutas**: no incluir precios, rangos tarifarios, divisas de compra, carrito, botones de pago ni confirmaciones automáticas de pedido. Usar únicamente hechos confirmados.

### 2. Color y contraste (Tokens de `guia-de-marca.md`)
- Usar exclusivamente los tokens de color definidos:
  - Fondo principal: `#FAF7F2` (Blanco cálido)
  - Superficie secundaria / tarjetas: `#F2ECE1` (Pergamino suave)
  - Estructura y bloques institucionales: `#163024` (Verde profundo)
  - Acento editorial y botón CTA primario: `#6E1F2A` (Vino)
  - Detalles puntuales y foco visible: `#8C6214` (Mostaza oscura)
  - Texto principal y secundario: `#1F1D1A` y `#57524A` sobre fondos claros; `#FAF7F2` sobre `#163024` o `#6E1F2A`.
- **Proporción visual**: mantener ~70 % fondos claros (`#FAF7F2` / `#F2ECE1`), ~20 % estructura y texto oscuro (`#163024` / `#1F1D1A`), ~8 % acento vino (`#6E1F2A`) y ~2 % detalles mostaza oscura (`#8C6214`).
- **Pares prohibidos**: nunca colocar texto `#6E1F2A` ni `#8C6214` directamente sobre fondo `#163024` (contraste insuficiente). Separar verde profundo y vino mediante superficies `#FAF7F2` o `#F2ECE1`.
- **Contraste mínimo verificable**: `≥ 4.5:1` para texto normal y controles; `≥ 3:1` para titulares grandes (`≥ 24 px`) y bordes interactivos.

### 3. Tipografía (Autoalojada y verificada `SIL OFL 1.1`)
- **Titulares (`h1–h3`)**: `'Cormorant Garamond', Georgia, serif` (pesos `400`, `500`, `600`).
- **Cuerpo, navegación, botones, tablas y formularios**: `'Plus Jakarta Sans', system-ui, sans-serif` (pesos `400`, `500`, `600`, `700`).
- **Números y datos técnicos**: aplicar `font-variant-numeric: tabular-nums` en medidas, volúmenes o numeración de pasos.
- **Legibilidad**: ancho máximo de lectura en párrafos `≤ 65ch`; tamaño base mínimo `16 px`; interlineado de cuerpo `≥ 1.5`.
- Servir fuentes únicamente desde archivos locales optimizados en `web/public/fonts/` (tras conservar originales y `OFL.txt` en `marca-y-activos/tipografias/`). No incorporar fuentes no verificadas.

### 4. Espaciado y retícula
- Basar márgenes, paddings y separaciones en múltiplos de `8 px` (`8, 16, 24, 32, 48, 64, 96 px`).
- Mantener aire generoso entre secciones (`64–96 px` en escritorio; `48–64 px` en móvil) para sostener el posicionamiento premium B2B.
- Contenedor máximo de página entre `1200 px` y `1280 px` con margen lateral mínimo de `20 px` en móvil y `48 px` en escritorio.

### 5. Fotografía y activos
- Todo original maestro debe existir en `marca-y-activos/` y solo su versión optimizada (`.webp`, `.svg`, `.mp4`/`.webm`) debe referenciarse desde `web/public/`.
- Mantener relación de aspecto constante por tipo de tarjeta (por ejemplo `4:3` o `3:4`) con `object-fit: cover` y `alt` descriptivo en español.
- Si en demo temporal se usara material ilustrativo con licencia verificada, identificarlo de forma visible como imagen ilustrativa referencial y nunca atribuirlo a fincas, proveedores o lotes reales de HQP.

### 6. Movimiento y apertura audiovisual de cacao
- **Reproducción silenciosa**: el video de la mazorca de cacao abriéndose debe llevar `muted` y `playsinline`, sin audio ni bloqueo de pantalla.
- **Disponibilidad inmediata (`t = 0s`)**: el titular del inicio, la navegación y el CTA `"Solicitar cotización"` deben ser visibles, legibles e interactivos desde la primera carga, sin esperar al fin del video.
- **Respaldo obligatorio**: definir atributo `poster` con imagen estática y regla CSS/JS para `@media (prefers-reduced-motion: reduce)` que desactive la reproducción automática de video y elimine animaciones de desplazamiento.
- **Transiciones UI**: entre `200 ms` y `360 ms` (`cubic-bezier(0.22, 1, 0.36, 1)`), nunca rebotes ni efectos llamativos.

### 7. Tono editorial
- Redactar en español claro, sobrio y B2B (con estructura lista para futura traducción al inglés).
- Evitar superlativos sin respaldo y cualquier promesa logística o certificación no confirmada por HQP.

---

## Lista de verificación obligatoria antes de dar por buena una vista

Antes de finalizar cualquier cambio en las vistas comerciales, comprobar todos estos puntos:

1. **Vista en móvil (`320 px` – `430 px`)**:
   - Cero desbordamiento horizontal (`scrollWidth <= clientWidth`).
   - Encuadre correcto de la apertura de cacao sin que el titular o el CTA queden cortados ni tapen el centro visual.
   - Botones e inputs con área táctil mínima de `44 × 44 px`.
2. **Navegación con teclado**:
   - Todo enlace, tarjeta interactiva, selector y botón es alcanzable con `Tab` en orden lógico y operable con `Enter`/`Space`.
   - Indicador `:focus-visible` nítido de al menos `2 px` con contraste verificable (ej. anillo en `#8C6214` sobre claro o `#FAF7F2` sobre oscuro).
3. **Preferencia por movimiento reducido**:
   - Al activar `prefers-reduced-motion: reduce`, el hero muestra la fotografía fija (`poster`) y no ejecuta animaciones de entrada ni transiciones bruscas.
4. **Conservación del producto en cotización**:
   - Entrar desde una categoría o ficha usando `"Solicitar cotización"` preselecciona automáticamente esa categoría o producto en `/cotizacion` y muestra claramente el contexto elegido.
5. **Simulación local transparente**:
   - Al enviar el formulario en la demo local, se muestra de forma explícita e inequívoca que la solicitud fue **simulada para demostración y no fue enviada** a HQP Ecuador.
6. **Consistencia y ausencia de comercio transaccional**:
   - Las 4 categorías usan la misma plantilla base y no aparece ningún precio, carrito, pago ni confirmación automática de compra.
