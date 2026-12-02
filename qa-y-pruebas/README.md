# QA y Pruebas — HQP Ecuador

## Propósito del área

`qa-y-pruebas/` concentra los criterios de verificación, listas de chequeo, reportes de revisión visual, pruebas de accesibilidad y auditorías funcionales que se ejecutarán sobre la futura demo local en `web/` y sobre los datos del proyecto.

## Qué corresponde guardar aquí

- Planes y listas de verificación manual y automatizada por vista (`/`, `/catalogo`, `/catalogo/:categoria`, `/catalogo/:categoria/:producto`, `/cotizacion`, `/sobre-hqp`).
- Evidencias de prueba en escritorio y móvil, resultados de contraste WCAG y navegación por teclado.
- Registro de incidencias previas a la aprobación de HQP Ecuador.

## Matriz mínima de criterios de aceptación para la demo local (Fase 2)

1. **Fidelidad al modelo comercial B2B**:
   - Verificar que no existan precios, símbolos monetarios de venta, carrito de compras, pasarelas de pago ni confirmaciones automáticas de compra.
   - Confirmar que la CTA principal sea `"Solicitar cotización"` de forma consistente en todo el sitio.
2. **Integridad de las cuatro categorías y veracidad de datos**:
   - Verificar orden y presencia exacta de `Cacao` (protagonista en inicio), `Rosas`, `Frutas frescas` y `Pulpas de fruta` según [categorias.json](../contenido-y-datos/categorias.json).
   - Confirmar que no aparezcan variedades, certificaciones, procedencias o contactos inventados y que cualquier material ilustrativo temporal esté claramente identificado según [licencias.md](../marca-y-activos/licencias.md).
3. **Apertura audiovisual de cacao**:
   - El video reproduce sin sonido (`muted`, `playsinline`).
   - Titular, navegación principal y botón `"Solicitar cotización"` son visibles e interactivos desde `t = 0s`, sin bloqueo.
   - Con `prefers-reduced-motion: reduce` activado o ante fallo/demora de red, se muestra la imagen `poster` estática.
4. **Flujo de cotización y simulación local**:
   - Al navegar desde una categoría o ficha a `/cotizacion`, el producto o categoría seleccionada se conserva preseleccionada en el formulario.
   - Al enviar en la demo local, se muestra de forma visible e inequívoca que **la solicitud fue simulada y no se envió**.
5. **Accesibilidad y vista móvil**:
   - Navegación completa con teclado (`Tab`, `Shift+Tab`, `Enter`, `Space`) con foco visible (`#8C6214` / contraste verificable).
   - Sin desbordamiento horizontal desde `320 px` de ancho y contraste conforme a [guia-de-marca.md](../marca-y-activos/guia-de-marca.md).

Volver al [README raíz](../README.md).
