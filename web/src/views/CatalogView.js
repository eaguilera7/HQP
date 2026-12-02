import { CATEGORIES } from '../data/siteConfig.js';
import { renderCategoryCard } from '../components/CategoryCard.js';

export function renderCatalogView() {
  const cards = CATEGORIES.map((cat) => renderCategoryCard(cat)).join('');

  return `
    <section class="section" aria-labelledby="catalog-title">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Ruta de navegación">
          <a href="/" data-link>Inicio</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Catálogo</span>
        </nav>

        <div class="section-header">
          <div>
            <span class="eyebrow">Catálogo B2B · Ecuador → Países Bajos</span>
            <h1 id="catalog-title">Categorías de exportación</h1>
            <p class="section-header__copy">
              Explora nuestras cuatro categorías confirmadas. Cada acceso conserva tu
              selección al pasar a solicitud de cotización.
            </p>
          </div>
          <a class="btn btn--primary" href="/cotizacion" data-link>
            Solicitar cotización
          </a>
        </div>

        <div class="category-grid">
          ${cards}
        </div>
      </div>
    </section>
  `;
}
