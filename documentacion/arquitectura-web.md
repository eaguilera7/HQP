# Arquitectura Web y Experiencia — HQP Ecuador

Este documento define la estructura de vistas, los recorridos B2B, la estrategia idiomática y el diseño conceptual de la apertura audiovisual de cacao para la futura implementación en `web/`.

## 1. Principios de arquitectura B2B

- **Claridad desde el primer segundo**: cualquier importador debe comprender al instante qué exporta HQP Ecuador, hacia dónde (Países Bajos) y cómo iniciar una solicitud de cotización.
- **Arquitectura uniforme por categoría**: las cuatro categorías (`Cacao`, `Rosas`, `Frutas frescas` y `Pulpas de fruta`) comparten exactamente los mismos componentes, retícula y jerarquía visual, con el cacao ocupando el protagonismo en la portada.
- **Cero fricción transaccional falsa**: no existen precios, carrito, botones de pago ni promesas de envío inmediato. Toda intención comercial converge en `"Solicitar cotización"`.
- **Integridad de datos**: las fichas individuales de producto solo se habilitan cuando HQP haya validado sus datos reales; mientras tanto, el flujo opera a nivel de categoría confirmada sin inventar especificaciones.

## 2. Mapa de vistas y rutas previstas

| Vista | Ruta prevista (demo) | Propósito principal |
| :--- | :--- | :--- |
| **Inicio** | `/` | Presentar a HQP Ecuador, el destino Países Bajos, el protagonismo del cacao y el acceso directo a las 4 categorías y a cotización. |
| **Catálogo general** | `/catalogo` | Mostrar la estructura completa de la oferta exportable en las cuatro categorías confirmadas. |
| **Página de categoría** | `/catalogo/:categoria` | Profundizar en una categoría (`cacao`, `rosas`, `frutas-frescas`, `pulpas-de-fruta`), listar sus fichas confirmadas (cuando existan) y ofrecer acceso directo a cotización con la categoría preseleccionada. |
| **Ficha individual** *(condicional)* | `/catalogo/:categoria/:producto` | Mostrar detalle técnico validado de un producto específico y el CTA `"Solicitar cotización"` conservando el producto seleccionado. |
| **Solicitud de cotización** | `/cotizacion` | Recoger requerimientos comerciales B2B manteniendo el contexto de la categoría o producto de origen. |
| **Sobre HQP y contacto** | `/sobre-hqp` (con ancla o ruta `/contacto`) | Presentar la historia del emprendimiento (cuando se valide), el enfoque exportador hacia Países Bajos y los canales oficiales de contacto. |

## 3. Detalle de vistas y recorridos

### 3.1 Inicio (`/`)
1. **Cabecera persistente**: logotipo de HQP Ecuador (o marca tipográfica provisional documentada), navegación clara (`Inicio`, `Catálogo`, `Sobre HQP y contacto`), selector idiomático previsto (`ES` activo; `EN` planificado) y botón destacado `"Solicitar cotización"`.
2. **Apertura / Portada protagonista de cacao**: secuencia audiovisual breve (mazorca de cacao abriéndose en dos con caída de granos) integrada detrás o junto al bloque hero, dejando ver desde la primera carga el titular principal, el contexto exportador Ecuador → Países Bajos, la navegación y el CTA `"Solicitar cotización"`.
3. **Exploración de oferta exportable (4 categorías)**:
   - Bloque destacado para **Cacao** (protagonista).
   - Accesos claros y simétricos para **Rosas**, **Frutas frescas** y **Pulpas de fruta**, respetando el orden definido en [categorias.json](../contenido-y-datos/categorias.json).
4. **Modelo de trabajo B2B**: explicación breve en tres pasos (Explora la oferta → Envía tu requerimiento → El equipo de HQP revisa disponibilidad y condiciones).
5. **Cierre hacia cotización y pie de página**: recordatorio de contacto B2B hacia Países Bajos y enlaces directos a las cuatro categorías.

### 3.2 Catálogo, categorías y fichas (`/catalogo`, `/catalogo/:categoria`, `/catalogo/:categoria/:producto`)
- **Vista `/catalogo`**: resumen curado de las 4 categorías con fotografía, breve descripción confirmada y enlace a cada categoría y a `"Solicitar cotización"`.
- **Vista `/catalogo/:categoria`**:
  - Encabezado de categoría consistente para `cacao`, `rosas`, `frutas-frescas` y `pulpas-de-fruta`.
  - Si existen fichas confirmadas por HQP: grilla uniforme de tarjetas hacia `/catalogo/:categoria/:producto`.
  - Si las fichas aún están en validación: estado informativo transparente que explica qué especificaciones pueden consultarse y un botón `"Solicitar cotización"` que preselecciona esa categoría.
- **Vista `/catalogo/:categoria/:producto`**:
  - Se construirá siguiendo el esquema de [campos-de-ficha.md](../contenido-y-datos/campos-de-ficha.md), omitiendo cualquier campo no confirmado y evitando placeholders con datos ficticios.
  - Botón principal `"Solicitar cotización"` que lleva a `/cotizacion` conservando la categoría y el producto exacto.

### 3.3 Cotización (`/cotizacion`)
- **Llamada a la acción única**: `"Solicitar cotización"` en toda la web.
- **Conservación de contexto**:
  - Al navegar desde una ficha o categoría, la URL transporta parámetros explícitos (por ejemplo `/cotizacion?categoria=cacao` o `/cotizacion?categoria=cacao&producto=cacao-en-grano`) o estado equivalente para preseleccionar el campo **Producto de interés** y mostrar un resumen visible del ítem elegido.
- **Campos propuestos del formulario**:
  1. `Nombre` *(texto obligatorio)*
  2. `Empresa` *(texto obligatorio)*
  3. `Correo comercial` *(email obligatorio)*
  4. `Producto de interés` *(selector obligatorio con las 4 categorías confirmadas y subproductos validados, preseleccionado si viene de navegación previa)*
  5. `Volumen estimado` *(texto o rango orientativo)*
  6. `Mensaje` *(área de texto para detalles de destino, presentación o consulta)*
- **Continuación del proceso**: una vez recibido un requerimiento real en producción, el equipo de HQP Ecuador revisa internamente el pedido y se comunica por correo o canal acordado para confirmar disponibilidad, especificaciones y condiciones comerciales. En la **demo local**, el envío muestra un aviso explícito de que la solicitud fue simulada y no se envió (ver [solicitud-de-cotizacion.md](../contenido-y-datos/solicitud-de-cotizacion.md)).

### 3.4 Sobre HQP y contacto (`/sobre-hqp`)
- Espacio estructurado para la **Historia de HQP Ecuador** (pendiente de relato oficial), valores operativos hacia los Países Bajos y bloque de **Contacto comercial oficial** (correo, teléfono/WhatsApp, razón social y ubicación en Ecuador cuando sean confirmados).

## 4. Estrategia de idiomas (Español e Inglés)

- **Primera demo local**: idioma **español (`es`)** en toda la interfaz, etiquetas, categorías y validaciones del formulario.
- **Previsión bilingüe (`en`)**: dado que el mercado de destino confirmado son los **Países Bajos**, toda la arquitectura de textos, rutas y archivos de datos (`categorias.json` y futuros diccionarios de interfaz) debe estructurarse desde el inicio para admitir traducción limpia al **inglés (`en`)** en una iteración posterior sin rehacer componentes.

## 5. Secuencia audiovisual de apertura — Mazorca de cacao (Diseño para Fase 2)

> **Alcance:** Esta secuencia pertenece al diseño e implementación de la fase siguiente (`web/`). En la fase actual se documentan el guion visual, los requisitos de accesibilidad/rendimiento y los activos necesarios.

### 5.1 Concepto y guion visual breve
- **Duración total recomendada**: `4 a 6 segundos` (reproducción fluida, sin cortes bruscos; bucle suave opcional o pausa elegante en el plano final de granos).
- **Tramo 1 (`0.0s – 1.5s`) — Tensión y origen**: plano cercano (*close-up*) de una mazorca de cacao madura con iluminación lateral cálida que resalta su textura natural sobre fondo oscuro/profundo controlado.
- **Tramo 2 (`1.5s – 3.5s`) — Apertura**: la mazorca se parte limpiamente en dos mitades revelando el interior y los granos con mucílago o granos seleccionados según la toma final aprobada por HQP.
- **Tramo 3 (`3.5s – 5.5s`) — Caída y revelación del inicio**: los granos caen en cámara sutilmente ralentizada mientras un velo de contraste garantiza la legibilidad continua del titular, la navegación y el botón `"Solicitar cotización"`.

### 5.2 Reglas funcionales y de accesibilidad obligatorias
1. **Silencio estricto**: el video se reproduce siempre sin pista de audio (`muted`, `playsinline`, sin controles intrusivos).
2. **Disponibilidad inmediata desde la primera carga**: el titular principal, la barra de navegación y el botón `"Solicitar cotización"` **no esperan a que termine la animación ni a que cargue el video**. Deben estar pintados, legibles e interactivos desde el primer render (`t = 0s`).
3. **Imagen de portada (`poster`) y degradación elegante**: si el video tarda en descargar, falla la reproducción, el navegador restringe la reproducción automática o el usuario tiene activada la preferencia del sistema **`prefers-reduced-motion: reduce`**, se muestra automáticamente una fotografía fija de alta calidad (`poster`) sin movimiento.
4. **Contraste garantizado**: sobre la zona donde apoya la tipografía del hero debe existir un gradiente o área limpia con contraste mínimo WCAG AA (`≥ 4.5:1` en cuerpo y `≥ 3:1` en titular grande).

### 5.3 Encuadre para escritorio y móvil
- **Escritorio (`16:9`, ≥ 1024 px)**: encuadre horizontal con la mazorca y la caída de granos desplazadas ligeramente hacia el tercio derecho o inferior derecho, reservando una **zona segura limpia a la izquierda** para el titular en `Cormorant Garamond`, el subtítulo B2B y el botón `"Solicitar cotización"`.
- **Móvil (`< 768 px`, relación `4:5` o `9:16`)**: encuadre vertical específico (o recorte centrado inteligente) con la acción de apertura en la mitad superior/central y gradiente inferior en `#163024` / `#FAF7F2` para que el titular y el CTA queden cómodos al alcance del pulgar sin tapar el momento de apertura de la mazorca.

### 5.4 Activos necesarios en Fase 2
- Original maestro en `marca-y-activos/videos/apertura-cacao/` (formato de edición sin comprimir / ProRes o MP4 maestro 4K/1080p).
- Versiones optimizadas en `web/public/videos/` (cuando exista el video real):
  - `apertura-cacao-desktop.mp4` (H.264, sin pista de audio) y `apertura-cacao-desktop.webm` (VP9/AV1, sin audio).
  - `apertura-cacao-mobile.mp4` y `apertura-cacao-mobile.webm` (encuadre vertical ligero).
  - `apertura-cacao-poster-desktop.webp` (y `.jpg` respaldo) y `apertura-cacao-poster-mobile.webp` en `web/public/images/` como portada estática inmediata y respaldo de movimiento reducido.
