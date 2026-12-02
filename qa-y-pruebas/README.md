# QA y Pruebas — HQP Ecuador

## Propósito del área

`qa-y-pruebas/` concentra los criterios de verificación, reportes de pruebas ejecutadas sobre la demo local en `web/` y listas de chequeo de accesibilidad, diseño y fidelidad comercial B2B.

## Documentos disponibles

- [verificacion-demo-fase-2.md](./verificacion-demo-fase-2.md) — Registro detallado de los escenarios verificados en la Fase 2 (compilación de producción, servidor local, flujo de `500 kg` de pulpa a Róterdam, Países Bajos, movimiento reducido y observaciones pendientes de revisión visual en navegador).

## Matriz base de criterios de aceptación

1. **Fidelidad al modelo comercial B2B**: sin precios, carrito de compras, pagos ni conexiones externas; CTA unificada `"Solicitar cotización"`.
2. **Cuatro categorías confirmadas**: `Cacao` (protagonista), `Rosas`, `Frutas frescas` y `Pulpas de fruta` leídas desde [categorias.json](../contenido-y-datos/categorias.json).
3. **Apertura de cacao**: reproducción única en silencio cuando exista el clip y respaldo obligatorio con imagen fija ante ausencia del video, fallo o `prefers-reduced-motion: reduce`.
4. **Recorrido de cotización**: `catálogo → categoría/producto → solicitud → resumen editable → confirmación de demo` (`Solicitud simulada. No se envió ningún dato`), con cantidad positiva separada de unidad.
5. **Accesibilidad y responsividad**: navegación por teclado, foco visible, contraste verificado y diseño adaptable a escritorio y móvil.

Volver al [README raíz](../README.md).
