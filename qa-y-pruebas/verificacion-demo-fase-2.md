# Verificación de Demo Local (Fase 2) — HQP Ecuador

**Fecha de ejecución:** 2026-12-01
**Entorno:** Windows · Node `v26.13.0` · `npm.cmd` `11.20.0` · Vite `6.4.6`

## 1. Resumen de verificaciones ejecutadas

| Escenario | Método de prueba | Resultado | Detalle observado |
| :--- | :--- | :--- | :--- |
| **Compilación de producción (`vite build`)** | Ejecución real `npm.cmd run build` | **Aprobado** | 26 módulos transformados; `web/dist/` generado (66 archivos, `0` errores, `427 ms`). |
| **Cero dependencias externas en tiempo de ejecución** | Auditoría sobre `web/dist/assets/*` | **Aprobado** | `0` URLs externas (`fonts.googleapis`, `fonts.gstatic`, APIs); fuentes Google Fonts (`Cormorant Garamond` y `Plus Jakarta Sans`) servidas localmente vía `@fontsource`. |
| **Servidor local y entrega de activos estáticos** | Servidor `vite --host 127.0.0.1 --port 5173` + peticiones HTTP | **Aprobado** | `HTTP 200` en `/`, `/catalogo`, `/catalogo/pulpas-de-fruta`, `/cotizacion?categoria=pulpas-de-fruta`, `/sobre-hqp`, los 3 PNG de logos en `/logos/` y las 5 imágenes en `/images/`. |
| **Portada de cacao y acciones iniciales** | Inspección de código y renderizado funcional en Node (`HomeView` + `HeroCacao`) | **Aprobado** | Presenta a HQP Ecuador hacia Países Bajos, cacao como protagonista con imagen fija `/images/apertura-cacao-poster.jpg` (porque no existe clip en `marca-y-activos/videos/apertura-cacao/`), botones `Explorar el catálogo` y `Solicitar cotización`, sin precios ni carrito. |
| **Identidad visual y uso de logotipos** | Verificación WCAG de tokens + renderizado `Header`/`Footer` | **Aprobado** | Fondo marfil `#FAF7F2`, azul marino `#061039` (`17.22:1` AAA), naranja `#FD5800`/`#B83D00`. Logo a color en cabecera clara y logo blanco en pie oscuro. |
| **Preferencia `prefers-reduced-motion: reduce`** | Simulación `matchMedia` en Node + reglas CSS en `tokens.css` | **Aprobado** | Con movimiento reducido activo, `HeroCacao` omite el elemento `<video>` y muestra la imagen fija sin animaciones de desplazamiento. |
| **Recorrido de cotización: 500 kg de pulpa a Róterdam, Países Bajos** | Ejecución automatizada del flujo sobre `QuoteView.js` y `CategoryDetailView.js` | **Aprobado** | Preselección de `Pulpas de fruta` desde `/cotizacion?categoria=pulpas-de-fruta`; rechazo de cantidad `0`; campos separados `cantidad = 500` y `unidad = kg`; destino `Róterdam, Países Bajos`; edición desde resumen conservando valores; confirmación con mensaje literal **`Solicitud simulada. No se envió ningún dato`** y explicación sobre contacto posterior del equipo de HQP. |
| **Inspección visual interactiva en Chrome (escritorio `1280×800`, móvil `375×812` y Tab en vivo)** | Subagente `browser` (Chrome DevTools MCP) | **No ejecutada (bloqueada)** | Chrome no tenía habilitado el puerto de depuración remota (`DevToolsActivePort` no encontrado en el equipo). Se recomienda abrir `http://localhost:5173/` en su navegador para la revisión visual final en pantalla. |

## 2. Escenario de prueba verificado paso a paso (`500 kg` de pulpa → Róterdam, Países Bajos)

1. Desde `/catalogo` se accede a `/catalogo/pulpas-de-fruta` (misma plantilla compartida que Cacao, Rosas y Frutas frescas, sin fichas individuales inventadas).
2. Al pulsar `Solicitar cotización`, `/cotizacion?categoria=pulpas-de-fruta` preselecciona `Pulpas de fruta` en `<select id="q-categoria">`, manteniendo disponibles las 4 categorías para cambiar si se desea.
3. Al intentar enviar `cantidad = 0`, el formulario bloquea el avance y muestra: `La cantidad debe ser un número mayor que 0.`.
4. Con `cantidad = 500`, `unidad = kg`, `ciudadDestino = Róterdam`, `paisDestino = Países Bajos` y datos de contacto válidos, avanza al paso **2. Resumen editable**.
5. Al pulsar **Editar datos**, regresa al formulario manteniendo `500`, `kg`, `Róterdam`, `Países Bajos` y permite modificar el mensaje antes de volver al resumen.
6. Al pulsar **Confirmar solicitud**, muestra literalmente **`Solicitud simulada. No se envió ningún dato`** y aclara que en la versión final el equipo de HQP contactará al comprador para revisar disponibilidad y condiciones.

## 3. Revisiones recomendadas al abrir la demo localmente

1. Confirmar visualmente en Chrome/Edge en escritorio (`≥ 1280 px`) y móvil (`375 px`) la apertura de cacao, la barra superior y el menú desplegable móvil (`Menú` / `Escape`).
2. Probar la navegación por teclado (`Tab`, `Shift+Tab`, `Enter`) desde el enlace oculto `Saltar al contenido principal` hasta el botón de confirmación.
