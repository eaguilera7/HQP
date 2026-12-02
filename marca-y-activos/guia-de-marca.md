# Guía de Marca — HQP Ecuador *(Para revisión y validación de HQP)*

> **Estado del documento:** Al inspeccionar el proyecto al inicio de esta fase no existía un logotipo previo ni manual de marca entregado. Esta guía distingue con claridad las **decisiones confirmadas por el negocio** de las **propuestas visuales para la demo** que el equipo de HQP Ecuador deberá aprobar o ajustar.

## 1. Decisiones aprobadas vs. propuestas para la demo

| Elemento | Estado | Detalle |
| :--- | :--- | :--- |
| **Nombre y significado** | **Aprobado / Confirmado** | HQP Ecuador — *High Quality Products*. |
| **Posicionamiento y modelo** | **Aprobado / Confirmado** | Marca exportadora ecuatoriana B2B premium hacia Países Bajos; catálogo de 4 categorías con cacao protagonista y flujo exclusivo de cotización (sin precios ni carrito). |
| **Guion conceptual de apertura** | **Aprobado / Confirmado** | Mazorca de cacao que se abre en dos y deja caer los granos al revelar el inicio, en silencio y con respaldo estático. |
| **Paleta cromática y proporciones** | **Propuesta para demo** | Construida sobre blanco cálido, verde profundo, vino y mostaza oscura; sujeta a ajuste si HQP entrega un logotipo oficial con paleta propia definida. |
| **Sistema tipográfico** | **Propuesta para demo** | Par editorial `Cormorant Garamond` + `Plus Jakarta Sans` (ambas verificadas en Google Fonts bajo licencia `SIL OFL 1.1`). |
| **Reglas de logotipo y fotografía** | **Propuesta para demo** | Criterios técnicos y de dirección de arte listos para aplicar una vez entregados los originales reales. |

## 2. Esencia y tono de marca

- **Esencia**: Origen ecuatoriano selecto traducido en claridad comercial para compradores internacionales en Europa.
- **Atributos visuales**: Editorial, botánico, estructurado, cálido y sobrio. Evita el exceso ornamental, los destellos artificiales y la estética de supermercado o tienda minorista.
- **Tono verbal**: Experto, directo y honesto (ver [identidad-del-negocio.md](../documentacion/identidad-del-negocio.md)).

## 3. Jerarquía visual

1. **Primer nivel — Promesa y protagonista (Cacao)**: el titular principal, el origen Ecuador → Países Bajos y la llamada a la acción `"Solicitar cotización"` dominan la apertura sin barreras visuales.
2. **Segundo nivel — Oferta estructurada (4 categorías)**: tarjetas e índices uniformes con fotografía limpia y tipografía clara que conducen a `Cacao`, `Rosas`, `Frutas frescas` y `Pulpas de fruta`.
3. **Tercer nivel — Especificación técnica y formulario**: datos tabulares o listas sobrias para facilitar la evaluación de compra B2B.

## 4. Usos del logotipo *(Sujeto a entrega de archivo maestro)*

Dado que actualmente no existe un archivo de logotipo en `marca-y-activos/logos/`:

- **Regla de prioridad**: si el logotipo oficial que entregue HQP Ecuador posee una paleta de marca definida, **esa versión será el punto de partida obligatorio** y se actualizarán los tokens secundarios de esta guía para armonizar con ella.
- **Versiones maestras requeridas**:
  1. Principal horizontal o isotipo + palabra en archivo vectorial (`.svg` / `.ai`).
  2. Monocroma clara (`#FAF7F2`) para fondos en verde profundo (`#163024`) o fotografía oscura.
  3. Monocroma oscura (`#163024` o `#1F1D1A`) para fondos en blanco cálido (`#FAF7F2`) y documentos impresos.
- **Área de resguardo y legibilidad**: dejar un margen libre mínimo equivalente a la altura de la letra `H` alrededor del logotipo en todos los lados. Ancho mínimo en pantalla: `120 px` para versión completa y `36 px` si existe isotipo independiente.
- **Usos prohibidos**: estirar o deformar proporciones, aplicar sombras paralelas pesadas, rotar el emblema o colocarlo sobre fotografía sin velo de contraste que asegure lectura limpia.

## 5. Paleta cromática propuesta (HEX, función y contraste)

### 5.1 Colores principales y de apoyo

| Rol | Nombre | HEX | Función concreta en la interfaz |
| :--- | :--- | :--- | :--- |
| **Fondo principal** | Blanco cálido | `#FAF7F2` | Lienzo base de páginas, respiración editorial y fondo limpio de lectura. |
| **Fondo de apoyo** | Pergamino suave | `#F2ECE1` | Superficies secundarias, tarjetas de categorías, bloques de especificaciones y cajas del formulario. |
| **Estructura** | Verde profundo | `#163024` | Barra superior o bandas institucionales, pie de página, titulares estructurales y bloques de cierre B2B. |
| **Acento editorial** | Vino | `#6E1F2A` | Botón primario `"Solicitar cotización"`, etiqueta de categoría protagonista (Cacao) y acentos editoriales puntuales. |
| **Detalle puntual** | Mostaza oscura | `#8C6214` | Filetes finos (`1 px`), numeración de pasos, indicadores de foco `:focus-visible` y micro-etiquetas sobre fondos claros. |
| **Texto principal** | Carbón cálido | `#1F1D1A` | Cuerpo de texto, formularios y datos técnicos sobre fondos claros. |
| **Texto secundario** | Pardo neutro | `#57524A` | Subtítulos de apoyo, ayudas de formulario, metadatos y pies de foto sobre fondos claros. |
| **Borde sutil** | Arena grisácea | `#D8CFC2` | Divisores, bordes de tarjetas y campos de formulario en estado reposo. |
| **Estados UI** | Verde confirmación / Ámbar / Carmesí | `#1F5138` / `#7A520B` / `#8B1E24` | Mensajes de confirmación simulada (`#1F5138`), advertencias (`#7A520B`) y validación de errores (`#8B1E24`) sobre `#FAF7F2`. |

### 5.2 Pares complementarios / opuestos y proporciones de uso

Para proyectar sobriedad editorial sin saturar la vista:

- **Proporción cromática global recomendada**:
  - **70 %** Fondos claros y respiración (`#FAF7F2` y `#F2ECE1`).
  - **20 %** Estructura y lectura oscura (`#163024`, `#1F1D1A`, `#57524A`, `#D8CFC2`).
  - **8 %** Acento editorial vino (`#6E1F2A`) concentrado en CTA `"Solicitar cotización"` y destacados clave.
  - **2 %** Detalles puntuales en mostaza oscura (`#8C6214`).
- **Uso de pares opuestos y complementarios**:
  1. **Par opuesto botánico–editorial (`#163024` Verde profundo ↔ `#6E1F2A` Vino)**: funciona por contraste cromático frío/cálido para diferenciar estructura institucional de acción comercial. **Regla estricta**: nunca colocar texto `#6E1F2A` directamente sobre `#163024` (ni viceversa); deben convivir siempre separados o mediados por `#FAF7F2` o `#F2ECE1`.
  2. **Par de temperatura estructural (`#163024` Verde profundo ↔ `#8C6214` Mostaza oscura)**: el tono dorado terroso aporta calidez de cosecha frente al verde profundo. Se emplea en líneas finas, separadores o marcadores de sección junto a bloques oscuros, manteniendo texto legible en `#FAF7F2` o `#1F1D1A`.

### 5.3 Combinaciones legibles verificadas (WCAG 2.1)

| Texto / Primer plano | Fondo | Contraste medido | Uso autorizado |
| :--- | :--- | :--- | :--- |
| `#1F1D1A` (Carbón cálido) | `#FAF7F2` (Blanco cálido) | `15.73:1` (AAA) | Párrafos, etiquetas de formulario, tablas técnicas. |
| `#1F1D1A` (Carbón cálido) | `#F2ECE1` (Pergamino suave) | `14.30:1` (AAA) | Texto dentro de tarjetas y bloques secundarios. |
| `#163024` (Verde profundo) | `#FAF7F2` (Blanco cálido) | `13.26:1` (AAA) | Titulares principales, enlaces de navegación y botones secundarios en contorno. |
| `#FAF7F2` (Blanco cálido) | `#163024` (Verde profundo) | `13.26:1` (AAA) | Texto e iconos sobre pie de página, bandas oscuras o botones secundarios sólidos. |
| `#FAF7F2` (Blanco cálido) | `#6E1F2A` (Vino) | `10.38:1` (AAA) | Botón primario `"Solicitar cotización"` y etiquetas sólidas de acento. |
| `#6E1F2A` (Vino) | `#FAF7F2` (Blanco cálido) | `10.38:1` (AAA) | Acentos editoriales, cejas de categoría y enlaces destacados. |
| `#57524A` (Pardo neutro) | `#FAF7F2` (Blanco cálido) | `7.25:1` (AAA) | Textos secundarios, notas aclaratorias y metadatos. |
| `#8C6214` (Mostaza oscura) | `#FAF7F2` (Blanco cálido) | `5.07:1` (AA) | Numeración editorial, micro-etiquetas y bordes de foco (`4.61:1` AA sobre `#F2ECE1`). |

- **Combinaciones prohibidas**: texto `#6E1F2A` sobre `#163024` (`1.28:1`, ilegible) y texto `#8C6214` sobre `#163024` (`2.61:1`, insuficiente).

## 6. Tipografía (Exclusivamente Google Fonts verificadas)

Se proponen dos familias de **Google Fonts** cuyas fichas oficiales y archivos `OFL.txt` fueron verificados para **uso comercial, web y autoalojamiento local**:

### 6.1 Familia para titulares: `Cormorant Garamond`
- **Rol**: Titulares `h1–h3`, cifras editoriales y citas breves de origen.
- **Pesos previstos**: `400` (Regular), `500` (Medium), `600` (SemiBold) y `400 Italic` para matices editoriales puntuales.
- **Ficha oficial**: `https://fonts.google.com/specimen/Cormorant+Garamond`
- **Archivo de licencia verificado**: `https://github.com/google/fonts/blob/main/ofl/cormorantgaramond/OFL.txt`
- **Licencia**: **SIL Open Font License (OFL), Versión 1.1** (*Copyright 2015 The Cormorant Project Authors*).

### 6.2 Familia para texto e interfaz: `Plus Jakarta Sans`
- **Rol**: Párrafos, navegación, botones (`Solicitar cotización`), etiquetas de formulario, tarjetas y fichas técnicas (`font-variant-numeric: tabular-nums` en medidas o cantidades).
- **Pesos previstos**: `400` (Regular), `500` (Medium), `600` (SemiBold) y `700` (Bold).
- **Ficha oficial**: `https://fonts.google.com/specimen/Plus+Jakarta+Sans`
- **Archivo de licencia verificado**: `https://github.com/google/fonts/blob/main/ofl/plusjakartasans/OFL.txt`
- **Licencia**: **SIL Open Font License (OFL), Versión 1.1** (*Copyright 2020 The Plus Jakarta Sans Project Authors*).

### 6.3 Escala tipográfica sugerida y condiciones de autoalojamiento local
- **Escala responsive (`clamp`)**:
  - `h1` (Portada): `clamp(2.35rem, 4.5vw, 4rem)` — `Cormorant Garamond` `500/600`, interlineado `1.08`.
  - `h2` (Secciones): `clamp(1.75rem, 3vw, 2.6rem)` — `Cormorant Garamond` `500`, interlineado `1.15`.
  - `h3` (Tarjetas / Subbloques): `clamp(1.25rem, 1.8vw, 1.65rem)` — `Cormorant Garamond` `600`, interlineado `1.22`.
  - Cuerpo (`body`): `1rem` (`16 px`) a `1.0625rem` (`17 px`) — `Plus Jakarta Sans` `400`, interlineado `1.6`, longitud máxima de lectura `65ch`.
  - Botones y etiquetas de interfaz: `0.875rem` a `0.9375rem` — `Plus Jakarta Sans` `600`, espaciado entre letras `0.02em`.
- **Condiciones de alojamiento local**:
  1. Guardar los paquetes originales descargados junto con su archivo `OFL.txt` dentro de `marca-y-activos/tipografias/`.
  2. Exportar o copiar los subconjuntos `.woff2` (latín / español) a `web/public/fonts/` y declararlos con `@font-face` y `font-display: swap`.
  3. Cumplir con SIL OFL 1.1: uso comercial y web permitido sin costo; prohibido vender las fuentes por separado como software independiente; conservar el aviso de copyright y no usar nombres reservados (*Reserved Font Name*, como `"Cormorant"`) si se llegaran a modificar los archivos de fuente.

## 7. Fotografía y dirección de arte

- **Estilo visual**: luz natural cálida o de estudio limpio, fondos neutros o entorno productivo real, foco nítido en textura del producto (grano fermentado, mazorca abierta, botón de rosa fresco, corte limpio de fruta, color real de pulpa).
- **Coherencia cromática**: evitar filtros fríos o saturación artificial que distorsionen el tono real del cacao, las rosas o las frutas ecuatorianas.
- **Veracidad documental**: toda fotografía definitiva en producción debe corresponder a producto real de HQP Ecuador. Si durante una demo temporal se utiliza material ilustrativo con licencia comercial, debe declararse explícitamente como referencia visual no perteneciente a fincas o lotes reales de HQP.

## 8. Movimiento e interacción

- **Carácter**: fluido, contenido y natural (inspirado en el peso orgánico del grano y el ritmo editorial; nunca rebote lúdico ni aceleraciones bruscas).
- **Curva y tiempos**: transiciones de interfaz entre `200 ms` y `360 ms` con curva `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Apertura audiovisual de cacao**: duración breve (`4–6 s`), silenciosa, sin bloquear nunca el contenido inicial.
- **Accesibilidad obligatoria (`prefers-reduced-motion: reduce`)**: desactivar la reproducción automática de video (mostrando el `poster` estático), eliminar desplazamientos de entrada y mantener únicamente cambios instantáneos o de opacidad mínima.
