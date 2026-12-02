# Guía de Marca — HQP Ecuador *(Identidad Provisional de Demo)*

> **Estado del documento:** HQP Ecuador entregó los archivos PNG de logotipo provisional en `marca-y-activos/logos/`. La paleta cromática de esta guía adopta como punto de partida obligatorio los colores del logotipo elegido (**letras azul marino `#061039` y curva naranja `#FD5800`**), combinados con un fondo dominante en **marfil / blanco cálido (`#FAF7F2`)**. Cualquier referencia anterior a paletas verdes, vino o mostaza queda reemplazada por esta identidad.

## 1. Decisiones aprobadas vs. provisionales para la demo

| Elemento | Estado | Detalle |
| :--- | :--- | :--- |
| **Nombre y significado** | **Aprobado / Confirmado** | HQP Ecuador — *High Quality Products*. |
| **Posicionamiento y modelo** | **Aprobado / Confirmado** | Marca exportadora ecuatoriana B2B premium hacia Países Bajos; catálogo de 4 categorías con cacao protagonista y flujo exclusivo de cotización (sin precios ni carrito). |
| **Logotipo provisional y colores base** | **Adoptado para demo (sujeto a versión vectorial final)** | Letras azul marino `#061039` y curva naranja `#FD5800`; versiones blanca y negra transparentes para contraste sobre fondos oscuros o claros. |
| **Sistema tipográfico** | **Adoptado para demo** | Par editorial `Cormorant Garamond` + `Plus Jakarta Sans` (ambas verificadas en Google Fonts bajo licencia `SIL OFL 1.1`), autoalojadas localmente. |
| **Apertura audiovisual de cacao** | **Aprobado / En espera de clip real** | Mazorca de cacao que se abre en dos y deja caer los granos (sin sonido, en línea, una sola vez). Mientras falte el clip, la demo muestra una imagen fija de cacao documentada como ilustrativa. |

## 2. Esencia y tono de marca

- **Esencia**: Origen ecuatoriano selecto traducido en claridad comercial para compradores internacionales en Europa.
- **Atributos visuales**: Editorial, minimalista, luminoso y sobrio. Prioriza fotografía de producto, amplio espacio entre bloques y texto breve.
- **Tono verbal**: Experto, directo y honesto (ver [identidad-del-negocio.md](../documentacion/identidad-del-negocio.md)).

## 3. Jerarquía visual

1. **Primer nivel — Promesa y protagonista (Cacao)**: el titular principal, el destino Países Bajos y las acciones **`Explorar el catálogo`** y **`Solicitar cotización`** dominan la apertura sin barreras visuales.
2. **Segundo nivel — Oferta estructurada (4 categorías)**: tarjetas e índices uniformes con fotografía limpia y texto breve para `Cacao`, `Rosas`, `Frutas frescas` y `Pulpas de fruta`.
3. **Tercer nivel — Cotización B2B guiada**: recorrido claro desde la selección hacia el formulario, el resumen editable y la confirmación.

## 4. Usos del logotipo

Los tres archivos PNG fuente se conservan intactos en `marca-y-activos/logos/` y sus copias servidas por la web viven en `web/public/logos/`:

- **Sobre fondos claros (`#FAF7F2`, `#F3EFE6`)**: usar siempre la **versión a color** (`/logos/logo-hqp-color.png`, originada de `Logo HQP Ecuador con fondo transparente-3.png`).
- **Sobre fondos oscuros (`#061039`, `#0D1B4C` o fotografía oscura)**: usar siempre la **versión blanca** (`/logos/logo-hqp-blanco.png`, originada de `Logo HQP Ecuador blanco sobre fondo transparente-2.png`).
- **Uso monocromo auxiliar** (`/logos/logo-hqp-negro.png`, originada de `Logotipo HQP Ecuador en negro transparente-1.png`): reservado para papelería o impresiones en tinta negra.
- **Área de resguardo y legibilidad**: dejar margen libre mínimo equivalente a la altura de la letra `H` alrededor del logotipo. Ancho mínimo en pantalla: `120 px`.
- **Usos prohibidos**: estirar o deformar proporciones, rotar el emblema, usar la versión a color sobre azul marino `#061039` o colocar el logotipo sobre fotografía sin contraste limpio.

## 5. Paleta cromática (Marfil, Azul Marino y Naranja puntual)

### 5.1 Colores principales y de apoyo

| Rol | Nombre | HEX | Función concreta en la interfaz |
| :--- | :--- | :--- | :--- |
| **Fondo dominante** | Marfil cálido | `#FAF7F2` | Lienzo base de páginas, cabecera clara, respiración editorial y fondo principal de lectura. |
| **Superficie secundaria** | Arena marfil | `#F3EFE6` | Tarjetas de categoría, cajas de resumen, módulos de ayuda y formulario. |
| **Estructura y texto** | Azul marino HQP | `#061039` | Extraído directamente del logotipo. Titulares, texto principal, navegación, botones primarios oscuros, bandas institucionales y pie de página. |
| **Azul marino de apoyo** | Marino profundo | `#0D1B4C` | Hover de botones oscuros y variación sutil en bloques secundarios oscuros. |
| **Acento puntual** | Naranja HQP | `#FD5800` | Extraído directamente de la curva del logotipo. Acentos puntuales sobre fondo oscuro (`#061039`), filetes finos decorativos y botón destacado de acento con texto `#061039`. |
| **Acento accesible sobre claro** | Naranja editorial oscuro | `#B83D00` | Etiquetas de texto en acento, indicadores de paso, enlaces puntuales y anillo de foco `:focus-visible` sobre marfil (`#FAF7F2` / `#F3EFE6`). |
| **Texto secundario** | Pizarra neutra | `#4A5268` | Subtítulos de apoyo, ayudas de formulario, metadatos y leyendas ilustrativas sobre fondos claros. |
| **Borde sutil** | Piedra cálida | `#DDD6C8` | Divisores finos (`1 px`), bordes de tarjetas y campos de formulario en reposo. |
| **Estados UI** | Éxito / Error | `#14533D` / `#A62626` | Mensajes de confirmación simulada (`#14533D`) y errores de validación (`#A62626`) sobre fondos claros. |

### 5.2 Proporciones y pares de uso

- **Proporción cromática global**:
  - **~75 %** Fondos claros y respiración (`#FAF7F2` y `#F3EFE6`).
  - **~20 %** Azul marino y neutros oscuros (`#061039`, `#0D1B4C`, `#4A5268`, `#DDD6C8`).
  - **~5 %** Naranja en acentos puntuales (`#FD5800` sobre oscuro o filetes; `#B83D00` para texto de acento sobre claro).
- **Regla de pares**:
  - **Marfil (`#FAF7F2`) + Azul marino (`#061039`)**: par principal de lectura, tanto en modo claro (texto `#061039` sobre `#FAF7F2`) como en bandas o pie oscuro (texto `#FAF7F2` sobre `#061039`).
  - **Azul marino (`#061039`) + Naranja HQP (`#FD5800`)**: par de identidad del logotipo; se usa en acentos de botones o etiquetas sobre oscuro (`#FD5800` sobre `#061039`, o texto `#061039` sobre fondo `#FD5800`).

### 5.3 Combinaciones legibles verificadas (WCAG 2.1)

| Texto / Primer plano | Fondo | Contraste medido | Uso autorizado |
| :--- | :--- | :--- | :--- |
| `#061039` (Azul marino) | `#FAF7F2` (Marfil cálido) | `17.22:1` (AAA) | Titulares, cuerpo de texto, enlaces, botones contorno y texto en campos. |
| `#061039` (Azul marino) | `#F3EFE6` (Arena marfil) | `16.04:1` (AAA) | Texto dentro de tarjetas, resúmenes y paneles secundarios. |
| `#FAF7F2` (Marfil cálido) | `#061039` (Azul marino) | `17.22:1` (AAA) | Texto sobre pie de página, bandas oscuras y botones oscuros sólidos. |
| `#4A5268` (Pizarra neutra) | `#FAF7F2` (Marfil cálido) | `7.28:1` (AAA) | Textos secundarios, ayudas y metadatos (`6.78:1` sobre `#F3EFE6`). |
| `#061039` (Azul marino) | `#FD5800` (Naranja HQP) | `5.76:1` (AA) | Texto oscuro sobre botón o insignia naranja puntual. |
| `#FD5800` (Naranja HQP) | `#061039` (Azul marino) | `5.76:1` (AA) | Indicadores, bordes de foco y detalles puntuales sobre secciones oscuras. |
| `#B83D00` (Naranja oscuro) | `#FAF7F2` (Marfil cálido) | `5.30:1` (AA) | Etiquetas de texto en acento y foco `:focus-visible` sobre fondo claro (`4.94:1` sobre `#F3EFE6`). |

- **Combinación prohibida**: texto blanco/marfil `#FAF7F2` sobre naranja `#FD5800` (`2.99:1`, insuficiente) y texto `#FD5800` pequeño sobre fondo claro `#FAF7F2` (`2.99:1`, insuficiente).

## 6. Tipografía (Google Fonts verificadas y autoalojadas)

Se mantienen dos familias de **Google Fonts** verificadas para **uso comercial, web y autoalojamiento local**:

1. **Titulares: `Cormorant Garamond`** (`500`, `600`, `500 Italic`)
   - Ficha oficial: `https://fonts.google.com/specimen/Cormorant+Garamond`
   - Licencia verificada: **SIL Open Font License 1.1 (`OFL-1.1`)** — *Copyright 2015 The Cormorant Project Authors* (`https://github.com/google/fonts/blob/main/ofl/cormorantgaramond/OFL.txt`).
2. **Texto e interfaz: `Plus Jakarta Sans`** (`400`, `500`, `600`, `700`)
   - Ficha oficial: `https://fonts.google.com/specimen/Plus+Jakarta+Sans`
   - Licencia verificada: **SIL Open Font License 1.1 (`OFL-1.1`)** — *Copyright 2020 The Plus Jakarta Sans Project Authors* (`https://github.com/google/fonts/blob/main/ofl/plusjakartasans/OFL.txt`).

- **Alojamiento local**: las fuentes se empaquetan localmente en la compilación web mediante `@fontsource/cormorant-garamond` y `@fontsource/plus-jakarta-sans` (conservando los archivos `OFL-1.1` en `marca-y-activos/tipografias/`), evitando dependencias externas en tiempo de ejecución.

## 7. Fotografía y dirección de arte

- **Prioridad visual**: fotografías de producto limpias, iluminación natural cálida, amplio margen de aire entre bloques y texto breve.
- **Veracidad documental**: toda fotografía ilustrativa usada en la demo mientras HQP entrega su banco fotográfico real debe identificarse en el inventario y mediante leyenda discreta en la interfaz sin atribuirse a fincas o lotes reales de HQP.

## 8. Movimiento e interacción

- **Apertura de cacao**: cuando se incorpore el video en `marca-y-activos/videos/apertura-cacao/`, se reproducirá **sin sonido, en línea y una sola vez** (sin bucle). Mientras falte el archivo de video, se muestra la imagen fija de cacao.
- **Accesibilidad obligatoria (`prefers-reduced-motion: reduce`)**: mostrar siempre la imagen fija sin reproducir el video y suprimir transiciones de desplazamiento (`200–320 ms` en modo normal).
