# Demo Web Local — HQP Ecuador (`web/`)

Aplicación web local construida con **Vite**, **HTML**, **CSS** y **JavaScript** modular en español para **HQP Ecuador** (*High Quality Products*), manteniendo independencia total de WordPress, hosting y servicios externos.

## 1. Requisitos e instalación

- **Node.js** (probado en `v26.13.0`) y **npm** (`11.20.0`).
- Desde la raíz del proyecto, instala las dependencias una sola vez:

```bash
cd web
npm install
```

> **Nota para Windows PowerShell:** si la política de ejecución bloquea `npm.ps1`, utiliza `npm.cmd` en su lugar:
>
> ```powershell
> npm.cmd install --prefix web
> ```

## 2. Comandos para abrir y compilar la demo en tu PC

| Acción | Comando (Terminal / Bash) | Comando alternativo (Windows PowerShell) |
| :--- | :--- | :--- |
| **Iniciar servidor local de desarrollo** | `cd web && npm run dev` | `npm.cmd run dev --prefix web` |
| **Compilar versión de producción (`dist/`)** | `cd web && npm run build` | `npm.cmd run build --prefix web` |
| **Previsualizar compilación de producción** | `cd web && npm run preview` | `npm.cmd run preview --prefix web` |

Al iniciar `npm run dev`, abre en tu navegador la URL local indicada por Vite (por defecto `http://localhost:5173/`).

## 3. Estructura de `web/`

| Ruta | Contenido |
| :--- | :--- |
| `index.html` | Documento raíz en `lang="es"` y favicon provisional. |
| `vite.config.js` | Configuración de Vite con acceso a `../contenido-y-datos/categorias.json`. |
| `src/styles/` | `tokens.css` (marfil `#FAF7F2`, azul marino `#061039`, naranja `#FD5800` / `#B83D00`), `layout.css` y `components.css`. |
| `src/data/siteConfig.js` | Lectura directa de `categorias.json`, unidades de cotización y configuración de portada de cacao. |
| `src/components/` | `Header.js`, `Footer.js`, `HeroCacao.js` y `CategoryCard.js`. |
| `src/views/` | `HomeView.js`, `CatalogView.js`, `CategoryDetailView.js`, `QuoteView.js` y `AboutView.js`. |
| `public/logos/` | Copias web de los tres PNG de logotipo (`logo-hqp-color.png`, `logo-hqp-blanco.png`, `logo-hqp-negro.png`). |
| `public/images/` | Imágenes optimizadas de portada y categorías (ilustrativas de referencia para la demo). |

## 4. Cómo incorporar posteriormente el video de apertura de cacao

Actualmente `marca-y-activos/videos/apertura-cacao/` no contiene el clip final, por lo que la portada muestra la imagen fija `/images/apertura-cacao-poster.jpg`. Para activarlo en la siguiente etapa:

1. Guarda el archivo maestro en `marca-y-activos/videos/apertura-cacao/apertura-cacao-master.mp4`.
2. Exporta una versión optimizada sin pista de audio (`4–6 s`, H.264) a `web/public/videos/apertura-cacao.mp4`.
3. Cambia `videoAvailable: true` en [siteConfig.js](./src/data/siteConfig.js). La portada reproducirá el clip una sola vez en silencio y en línea, conservando la imagen fija como respaldo ante fallo o preferencia `prefers-reduced-motion: reduce`.

Volver al [README raíz](../README.md).
