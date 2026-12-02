# Campos de Ficha de Producto — HQP Ecuador

Este documento define los campos previstos para las fichas individuales (`/catalogo/:categoria/:producto`). **Ninguna ficha individual debe mostrarse con valores ficticios:** los campos solo se renderizan cuando el equipo de HQP Ecuador haya confirmado su información real.

## 1. Regla de publicación y omisión limpia

- Si un campo aún no cuenta con dato validado, **se omite de la ficha** en lugar de rellenarlo con textos genéricos o aproximaciones.
- Todas las categorías comparten la misma plantilla visual de ficha, variando únicamente el bloque de parámetros técnicos específicos de cada rubro.

## 2. Campos comunes para toda ficha

| Campo | Clave sugerida | Descripción | Obligatorio al publicar ficha |
| :--- | :--- | :--- | :--- |
| **Identificador único** | `id` | Slug único en minúsculas (ej. `cacao-fino-aroma` cuando exista). | Sí |
| **Categoría** | `categoriaId` | Uno de los 4 valores en `categorias.json`: `cacao`, `rosas`, `frutas-frescas`, `pulpas-de-fruta`. | Sí |
| **Nombre comercial** | `nombre` | Denominación oficial validada por HQP. | Sí |
| **Resumen B2B** | `resumen` | Descripción breve de 2 a 3 líneas enfocada al importador. | Sí |
| **Variedad / Tipo** | `variedad` | Variedad botánica o clasificación comercial confirmada. | Según validación |
| **Procedencia** | `procedencia` | Provincia, cantón o zona productiva confirmada en Ecuador. | Según validación |
| **Presentación y empaque** | `empaque` | Unidad de exportación, peso neto, tipo de caja, saco o tambor. | Según validación |
| **Volumen mínimo / referencia** | `volumenReferencia` | Referencia orientativa para cotización (ej. kg, cajas, contenedores, sin precio). | Según validación |
| **Disponibilidad / Estacionalidad** | `disponibilidad` | Meses de cosecha o disponibilidad anual continua. | Según validación |
| **Certificaciones verificables** | `certificaciones` | Lista de sellos o estándares vigentes y demostrables. | Solo si están vigentes |
| **Galería real** | `imagenes` | Rutas optimizadas en `web/public/` provenientes de `marca-y-activos/`. | Sí |
| **Llamada a la acción** | `cta` | Enlace fijo `"Solicitar cotización"` hacia `/cotizacion?categoria=<id>&producto=<nombre>`. | Sí |

## 3. Especificaciones técnicas adicionales por categoría *(opcionales según validación)*

- **Cacao (`cacao`)**: estado del producto (grano seco, licor, manteca, polvo), porcentaje de fermentación, humedad máxima, clasificación de calibre/grado.
- **Rosas (`rosas`)**: color, longitud de tallo (cm), tamaño de botón, tallos por ramo y por caja, vida en florero estimada.
- **Frutas frescas (`frutas-frescas`)**: calibre, grado de madurez de exportación, temperatura de cadena de frío, ventana estacional.
- **Pulpas de fruta (`pulpas-de-fruta`)**: sabor/fruta base, grados Brix, pH, tipo de conservación (congelada o aséptica), porcentaje de fruta, vida útil.

## 4. Elementos explícitamente excluidos de la ficha

- Precios unitarios, precios por volumen o listas de tarifas.
- Botones de `"Añadir al carrito"`, `"Comprar"`, selectores de método de pago o cálculos de impuestos/envío en línea.
- Inventario en tiempo real no respaldado por sistema interno.
