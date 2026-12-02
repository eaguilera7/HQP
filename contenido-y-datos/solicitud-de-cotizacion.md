# Flujo de Solicitud de Cotización — HQP Ecuador

## 1. Objetivo comercial del flujo

Facilitar que compradores e importadores interesados en la oferta de **HQP Ecuador** hacia los **Países Bajos** envíen un requerimiento comercial claro, permitiendo al equipo de HQP continuar la conversación para confirmar disponibilidad, especificaciones y condiciones de exportación.

## 2. Puntos de entrada y conservación de contexto

La llamada a la acción unificada en toda la web es **`Solicitar cotización`**.

| Origen del visitante | URL / Contexto enviado | Comportamiento en `/cotizacion` |
| :--- | :--- | :--- |
| **Navegación principal o portada** | `/cotizacion` | El campo **Producto de interés** aparece listo para elegir entre las 4 categorías confirmadas (`Cacao`, `Rosas`, `Frutas frescas`, `Pulpas de fruta`). |
| **Página de categoría** | `/cotizacion?categoria=cacao` *(ejemplo)* | Preselecciona automáticamente la categoría correspondiente (`Cacao`) y muestra una etiqueta resumen visible del contexto elegido. |
| **Ficha individual de producto** | `/cotizacion?categoria=cacao&producto=<slug>` | Preselecciona tanto la categoría como el producto específico para que el comprador no deba volver a escribirlo. |

El usuario siempre puede cambiar manualmente su selección dentro del formulario si desea consultar por otra línea o por un pedido combinado.

## 3. Campos propuestos del formulario

| Campo | Tipo | Obligatorio | Etiqueta propuesta (ES) | Ayuda / Validación |
| :--- | :--- | :--- | :--- | :--- |
| `nombre` | Texto | Sí | Nombre completo | Mínimo 2 caracteres. |
| `empresa` | Texto | Sí | Empresa / Importadora | Razón social o nombre comercial del comprador. |
| `correo` | Email | Sí | Correo comercial | Formato de correo corporativo válido. |
| `productoInteres` | Selector (con soporte preseleccionado) | Sí | Producto o categoría de interés | Opciones base: `Cacao`, `Rosas`, `Frutas frescas`, `Pulpas de fruta` (+ fichas validadas cuando existan). |
| `volumenEstimado` | Texto | No *(recomendado)* | Volumen estimado | Ej.: kg, toneladas, cajas o frecuencia aproximada. |
| `mensaje` | Área de texto | No *(recomendado)* | Mensaje y requerimientos | Puerto/ciudad de destino en Países Bajos, presentación esperada o consultas técnicas. |

- **Etiqueta del botón de envío:** `Solicitar cotización` (manteniendo consistencia con la CTA del sitio).

## 4. Comportamiento esperado tras el envío

### 4.1 En producción futura *(después de validar e integrar con correo/CRM de HQP)*
1. Confirmación clara de recepción del requerimiento.
2. Indicación honesta de que el equipo comercial de HQP Ecuador revisará el requerimiento y se comunicará directamente para confirmar disponibilidad, especificaciones técnicas y condiciones comerciales (nunca prometer confirmación automática de compra ni cierre inmediato de pedido).

### 4.2 En la futura demo local *(obligatorio)*
Dado que la demo local en `web/` operará sin servidor de correo ni servicios externos, **toda solicitud enviada en la demo local debe mostrar de manera explícita e inequívoca que fue simulada y que no se envió**.

Texto modelo obligatorio para la respuesta en la demo local:

> **Solicitud simulada en demo local (no enviada)**
> Esta demostración no está conectada a un servidor de correo ni a los canales comerciales de HQP Ecuador, por lo que **tu solicitud fue simulada localmente y no se envió**.
> En la versión productiva, el equipo de HQP revisará tu requerimiento sobre *[Producto seleccionado]* y se comunicará contigo para confirmar disponibilidad y condiciones.

Además, la pantalla mostrará un resumen de los datos ingresados en la prueba y un botón para editar o iniciar una nueva simulación.
