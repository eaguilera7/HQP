# Contenido y Datos — HQP Ecuador

## Propósito del área

`contenido-y-datos/` define la estructura de datos del catálogo B2B, las especificaciones de fichas de producto, el flujo de solicitud de cotización y la lista maestra de información que el equipo de **HQP Ecuador** (*High Quality Products*) debe validar antes de implementar o publicar fichas detalladas.

## Reglas de contenido

1. **Cuatro categorías confirmadas**: toda la web se organiza estrictamente alrededor de `Cacao` (protagonista), `Rosas`, `Frutas frescas` y `Pulpas de fruta` definidas en [categorias.json](./categorias.json).
2. **Solo datos confirmados**: ningún archivo de datos puede contener variedades, regiones, certificaciones, volúmenes o plazos inventados.
3. **Sin comercio electrónico transaccional**: el catálogo no incluye precios, descuentos, carrito de compras, pagos ni confirmaciones automáticas de pedido.
4. **Llamada a la acción única**: `"Solicitar cotización"`.

## Archivos del área

- [categorias.json](./categorias.json) — Fuente estructurada de las cuatro categorías confirmadas, su identificador, orden de aparición y estado de fichas.
- [campos-de-ficha.md](./campos-de-ficha.md) — Esquema de campos habilitados cuando HQP valide fichas individuales.
- [solicitud-de-cotizacion.md](./solicitud-de-cotizacion.md) — Flujo de cotización, conservación del producto elegido y aviso de simulación local.
- [pendientes-de-validacion.md](./pendientes-de-validacion.md) — Lista de verificación para recopilar información comercial, técnica y legal con HQP.

Volver al [README raíz](../README.md).
