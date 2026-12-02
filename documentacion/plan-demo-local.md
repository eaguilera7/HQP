# Plan de Demo Local — HQP Ecuador (Fase 2)

## 1. Objetivo de la demo local

Construir en `web/` una demostración funcional, navegable y visualmente fiel a la identidad de **HQP Ecuador**, que pueda ejecutarse localmente en el navegador del equipo revisor **sin depender de WordPress, servidores en la nube, bases de datos externas ni APIs de envío de correo**.

## 2. Principios técnicos propuestos

1. **Autonomía local**: arquitectura estática o SPA ligera dentro de `web/src/` que cargue el catálogo directamente desde los datos estructurados aprobados (derivados de [categorias.json](../contenido-y-datos/categorias.json)) y sirva fuentes, imágenes y video desde `web/public/`.
2. **Separación de activos**:
   - Los originales recibidos permanecen sin alterarse en `marca-y-activos/`.
   - Solo las versiones optimizadas (`.woff2`, `.webp`, `.mp4`/`.webm`, SVG minificado del logo) se copian a `web/public/`.
3. **Alineación obligatoria con la skill de diseño**: todo desarrollo en `web/` debe seguir la skill [hqp-diseno-catalogo-cotizaciones](../.agents/skills/hqp-diseno-catalogo-cotizaciones/SKILL.md) y los criterios de [qa-y-pruebas/README.md](../qa-y-pruebas/README.md).
4. **Portabilidad futura**: mantener la estructura semántica y los tokens CSS desacoplados para que, en una etapa posterior fuera del alcance actual, puedan integrarse fácilmente a un CMS, framework o infraestructura productiva que el equipo elija.

## 3. Alcance funcional de la demo local

- **Vistas incluidas**:
  - Inicio (`/`) con apertura de cacao (respetando `prefers-reduced-motion: reduce` y `poster` estático), presentación hacia Países Bajos y accesos a las 4 categorías.
  - Catálogo general (`/catalogo`) y vistas por categoría (`/catalogo/cacao`, `/catalogo/rosas`, `/catalogo/frutas-frescas`, `/catalogo/pulpas-de-fruta`).
  - Fichas individuales (`/catalogo/:categoria/:producto`) únicamente para productos cuyos datos hayan sido validados por HQP antes de la demo.
  - Vista de Solicitud de Cotización (`/cotizacion`) con conservación del producto o categoría seleccionada desde el flujo previo.
  - Vista Sobre HQP y contacto (`/sobre-hqp`).
- **Comportamiento simulado del formulario de cotización**:
  - Validación de campos obligatorios en el cliente (`nombre`, `empresa`, `correo comercial`, `producto de interés`).
  - Al enviar en la demo local, se muestra un resumen de los datos ingresados acompañado de un **aviso explícito y visible**: *"Solicitud simulada para demostración local: este requerimiento no fue enviado a HQP Ecuador."*
- **Fuera de alcance en la demo local**: envío real de correos, almacenamiento persistente en servidor, WordPress, CMS externos, precios, carrito de compras y pasarelas de pago.

## 4. Hitos para iniciar la Fase 2

| Hito | Descripción | Dependencia previa |
| :--- | :--- | :--- |
| **Hito 0 — Validación de insumos** | Revisión de `guia-de-marca.md`, entrega de logo, fotos/video reales y respuesta a [pendientes-de-validacion.md](../contenido-y-datos/pendientes-de-validacion.md). | Equipo de HQP Ecuador |
| **Hito 1 — Preparación de `web/public/`** | Optimización de tipografías locales (`OFL`), imágenes `.webp` y video de apertura sin audio con `poster`. | Activos en `marca-y-activos/` |
| **Hito 2 — Sistema visual y rutas** | Tokens CSS de color/tipografía/espaciado, cabecera, pie y navegación por las 4 categorías. | Hito 0 y Hito 1 |
| **Hito 3 — Portada de cacao y cotización** | Integración de secuencia de apertura no bloqueante y formulario con contexto persistente y respuesta simulada. | Hito 2 |
| **Hito 4 — Auditoría QA** | Verificación en móvil, teclado, contraste, movimiento reducido y ausencia total de datos no confirmados. | Hito 3 + [qa-y-pruebas/README.md](../qa-y-pruebas/README.md) |
