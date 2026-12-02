# HQP Ecuador — High Quality Products

Proyecto digital B2B para **HQP Ecuador** (*High Quality Products*), emprendimiento ecuatoriano orientado a la exportación agrícola y florícola hacia los **Países Bajos**.

## Qué es HQP Ecuador y a quién sirve

HQP Ecuador conecta la oferta exportable ecuatoriana con **compradores mayoristas, importadores, distribuidores y transformadores B2B** interesados en productos de origen trazable y estándar internacional, con foco confirmado en el mercado de los **Países Bajos**.

## Oferta de productos confirmada

El catálogo se estructura en cuatro categorías oficiales, con el cacao como producto protagonista:

1. **Cacao** *(producto protagonista en portada y apertura audiovisual)*.
2. **Rosas**.
3. **Frutas frescas**.
4. **Pulpas de fruta**.

## Objetivo comercial de la web

La plataforma funciona exclusivamente como **catálogo B2B con solicitud de cotización** (`Solicitar cotización`):

- El comprador explora una categoría o una ficha confirmada, indica el producto y volumen estimado de interés y deja sus datos comerciales para que el equipo de HQP revise el requerimiento y continúe la conversación directa.
- **Sin comercio electrónico transaccional**: no incluye precios públicos, carrito de compras, pasarelas de pago ni confirmaciones automáticas de pedido.
- **Posicionamiento premium**: se expresa mediante dirección de arte sobria, fotografía botánica real, tipografía editorial y claridad técnica, usando únicamente hechos confirmados.
- **Fase independiente**: esta etapa de arquitectura, identidad y documentación es independiente de WordPress, hosting y servicios externos, pensada para validar una demo local en la siguiente fase.

## Organización del proyecto

| Área | Propósito | Acceso |
| :--- | :--- | :--- |
| **Documentación** | Diagnóstico, identidad del negocio, arquitectura web y plan de demo local | [documentacion/README.md](./documentacion/README.md) |
| **Marca y activos** | Guía de marca, originales maestros (logos, fuentes, fotos, videos) y licencias | [marca-y-activos/README.md](./marca-y-activos/README.md) |
| **Contenido y datos** | Categorías confirmadas, esquema de fichas, flujo de cotización y pendientes | [contenido-y-datos/README.md](./contenido-y-datos/README.md) |
| **Web (Fase 2)** | Código fuente (`web/src/`) y versiones optimizadas para el sitio (`web/public/`) | [web/README.md](./web/README.md) |
| **QA y pruebas** | Criterios de calidad, accesibilidad, rendimiento y validación de flujo | [qa-y-pruebas/README.md](./qa-y-pruebas/README.md) |
| **Skill de diseño** | Reglas verificables de diseño para vistas comerciales y cotizaciones | [SKILL.md](./.agents/skills/hqp-diseno-catalogo-cotizaciones/SKILL.md) |

> **Regla de gestión de activos:** los archivos originales proporcionados por HQP o sus fuentes maestras se conservan intactos dentro de `marca-y-activos/`. En `web/public/` únicamente se colocan versiones optimizadas para la web.

## Qué falta para iniciar la demo local

Al revisar la carpeta de trabajo al inicio del proyecto no existían archivos previos (ni logotipos, ni fotografías, ni video ni fichas técnicas). Antes de construir la demo en `web/`, el equipo de HQP Ecuador debe validar y entregar:

- **Identidad visual y activos maestros**: logotipo oficial (o aprobación de la propuesta de marca sin logo previo), banco fotográfico real por categoría y material para el video de apertura de mazorca de cacao.
- **Información comercial y técnica**: variedades, procedencias específicas, presentaciones, volúmenes mínimos/estimados, certificaciones verificables, disponibilidad estacional, plazos e Incoterms.
- **Historia y contacto oficial**: relato del emprendimiento, correo comercial receptor de cotizaciones, teléfono/WhatsApp empresarial, razón social y aviso legal.

El detalle completo de preguntas abiertas y pendientes se encuentra en [contenido-y-datos/pendientes-de-validacion.md](./contenido-y-datos/pendientes-de-validacion.md).
