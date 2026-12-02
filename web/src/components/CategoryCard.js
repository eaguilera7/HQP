import { escapeHtml } from '../utils/dom.js';

export function renderCategoryCard(category, { featured = false } = {}) {
  const orderFormatted = String(category.orden).padStart(2, '0');
  const cardClasses = featured ? 'category-card category-card--featured' : 'category-card';
  const quoteHref = `/cotizacion?categoria=${encodeURIComponent(category.id)}`;

  return `
    <article class="${cardClasses}">
      <div class="category-card__media">
        <img
          src="${escapeHtml(category.imagenDemo.src)}"
          alt="${escapeHtml(category.imagenDemo.alt)}"
          loading="lazy"
        />
      </div>

      <div class="category-card__body">
        <div>
          <div class="category-card__top">
            <span class="category-card__order">Categoría ${orderFormatted}</span>
            ${
              category.esProtagonista
                ? '<span class="badge-accent">Producto protagonista</span>'
                : ''
            }
          </div>
          <h3>${escapeHtml(category.nombre)}</h3>
          <p class="category-card__desc">${escapeHtml(category.introduccionBreve)}</p>
        </div>

        <div>
          <p class="category-card__note">${escapeHtml(category.imagenDemo.leyenda)}</p>
          <div class="actions-row" style="margin-top: 1rem;">
            <a class="btn btn--secondary btn--sm" href="${escapeHtml(category.slug)}" data-link>
              Ver categoría
            </a>
            <a class="btn btn--primary btn--sm" href="${escapeHtml(quoteHref)}" data-link>
              Solicitar cotización
            </a>
          </div>
        </div>
      </div>
    </article>
  `;
}
