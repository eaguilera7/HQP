# Flujo de Solicitud de Cotización — HQP Ecuador

## 1. Objetivo comercial y recorrido

El flujo B2B de **HQP Ecuador** guía al comprador sin fricción a través de cinco pasos claros:

**catálogo → categoría o producto → solicitud → resumen editable → confirmación de demo**

En producción futura, tras recibir la solicitud, el equipo de HQP contactará al comprador para revisar disponibilidad y condiciones comerciales. La web no muestra precios, carrito, pagos ni servicios externos.

## 2. Conservación de selección

- Al llegar desde una categoría o ficha mediante `"Solicitar cotización"` (`/cotizacion?categoria=pulpas-de-fruta` o con `&producto=<slug>`), el selector **Producto o categoría de interés** aparece preseleccionado con esa opción.
- El visitante puede cambiar la selección en cualquier momento dentro del formulario.

## 3. Campos del formulario de solicitud

| Campo | Clave | Tipo | Obligatorio | Regla de validación |
| :--- | :--- | :--- | :--- | :--- |
| **Nombre** | `nombre` | Texto | Sí | No vacío (mínimo 2 caracteres). |
| **Empresa** | `empresa` | Texto | Sí | No vacío. |
| **Correo comercial** | `correo` | Email | Sí | Formato de correo válido. |
| **Teléfono** | `telefono` | Teléfono (`tel`) | Sí | No vacío (mínimo 6 caracteres/dígitos). |
| **Producto o categoría de interés** | `categoriaId` | Selector | Sí | Una de las categorías confirmadas en `categorias.json` (o ficha validada cuando exista). |
| **Cantidad** | `cantidad` | Numérico (`number`) | Sí | Campo **separado** de la unidad; debe ser un número estrictamente positivo (`> 0`). |
| **Unidad** | `unidad` | Selector (`select`) | Sí | Campo **separado** de la cantidad: `kg`, `t`, `cajas`, `tallos`, `pallets`, `contenedores`. |
| **Ciudad de destino** | `ciudadDestino` | Texto | Sí | No vacío (ej. `Róterdam`). |
| **País de destino** | `paisDestino` | Texto | Sí | No vacío (ej. `Países Bajos`). |
| **Mensaje** | `mensaje` | Área de texto | No *(opcional)* | Notas sobre presentación, frecuencia o requerimientos adicionales. |

## 4. Resumen editable y confirmación de demo

1. **Resumen editable (`solicitud → resumen`)**:
   - Al enviar el formulario validado, se muestra una vista previa ordenada con todos los datos capturados (contacto, producto o categoría, `cantidad` + `unidad`, `ciudad, país` de destino y mensaje si existe).
   - Incluye la explicación comercial: *«En la versión final, el equipo de HQP Ecuador revisará tu requerimiento y te contactará para confirmar disponibilidad y condiciones.»*
   - Incluye el botón **`Editar datos`** para regresar al formulario conservando cada valor y permitir correcciones antes de confirmar.
2. **Confirmación de demo (`resumen → confirmación de demo`)**:
   - Al pulsar **`Confirmar solicitud`**, se muestra de forma explícita y literal:
     > **Solicitud simulada. No se envió ningún dato**
   - Reitera que esta es una demostración local sin conexión a servicios externos y que en la versión final el equipo de HQP contactará al comprador para revisar disponibilidad y condiciones.
   - Permite iniciar una nueva solicitud o volver al catálogo.
