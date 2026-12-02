import { CATEGORIES, getCategoryById } from '../data/siteConfig.js';
import { escapeHtml } from '../utils/dom.js';

export function renderCategoryDetailView(categoryId) {
  const category = getCategoryById(categoryId);

  if (!category) {
    return `
      <section class="section" aria-labelledby="not-found-title">
        <div class="container">
          <span class="eyebrow">Catálogo B2B</span>
          <h1 id="not-found-title">Categoría no encontrada</h1>
          <p class="hero__lead">
            La categoría consultada no corresponde a las líneas confirmadas de HQP Ecuador.
          </p>
          <div class="actions-row" style="margin-top: 1.5rem;">
            <a class="btn btn--primary" href="/catalogo" data-link>Explorar el catálogo</a>
          </div>
        </div>
      </section>
    `;
  }

  const quoteHref = `/cotizacion?categoria=${encodeURIComponent(category.id)}`;
  const hasValidatedCards =
    category.fichasValidadasDisponibles === true &&
    Array.isArray(category.productosConfirmados) &&
    category.productosConfirmados.length > 0;

  const paramsMarkup = category.parametrosCotizables
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');

  const validatedProductsBlock = hasValidatedCards
    ? `
      <section class="section section--surface" aria-labelledby="validated-products-title">
        <div class="container">
          <h2 id="validated-products-title">Productos confirmados</h2>
          <div class="category-grid" style="margin-top: 1.5rem;">
            ${category.productosConfirmados
              .map(
                (prod) => `
                  <article class="category-card">
                    <div class="category-card__body">
                      <h3>${escapeHtml(prod.nombre)}</h3>
                      <p class="category-card__desc">${escapeHtml(prod.resumen)}</p>
                      <div class="actions-row" style="margin-top: 1rem;">
                        <a
                          class="btn btn--primary btn--sm"
                          href="${escapeHtml(
                            `/cotizacion?categoria=${encodeURIComponent(category.id)}&producto=${encodeURIComponent(prod.nombre)}`
                          )}"
                          data-link
                        >
                          Solicitar cotización
                        </a>
                      </div>
                    </div>
                  </article>
                `
              )
              .join('')}
          </div>
        </div>
      </section>
    `
    : `
      <div class="info-box" role="note">
        <strong>Fichas individuales en validación por HQP Ecuador</strong>
        <p style="margin-top: 0.4rem; color: var(--color-slate);">
          Para evitar datos no confirmados, las fichas técnicas específicas de
          <strong>${escapeHtml(category.nombre)}</strong> se publicarán una vez validadas por
          HQP. Puedes iniciar directamente tu cotización indicando la presentación y volumen
          estimado que requieres.
        </p>
      </div>
    `;

  const otherCategories = CATEGORIES.filter((c) => c.id !== category.id)
    .map(
      (c) => `
        <a class="btn btn--secondary btn--sm" href="${escapeHtml(c.slug)}" data-link>
          ${escapeHtml(c.nombre)}
        </a>
      `
    )
    .join('');

  return `
    <section class="section" aria-labelledby="category-detail-title">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Ruta de navegación">
          <a href="/" data-link>Inicio</a>
          <span aria-hidden="true">/</span>
          <a href="/catalogo" data-link>Catálogo</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">${escapeHtml(category.nombre)}</span>
        </nav>

        <div class="detail-grid">
          <div class="detail-media">
            <img
              src="${escapeHtml(category.imagenDemo.src)}"
              alt="${escapeHtml(category.imagenDemo.alt)}"
            />
            <p class="media-caption" style="padding: 0.75rem 1rem; margin: 0;">
              <span>${escapeHtml(category.imagenDemo.leyenda)}</span>
              <span>No atribuida a finca o lote real</span>
            </p>
          </div>

          <div>
            <span class="eyebrow">
              Categoría ${String(category.orden).padStart(2, '0')} ·
              ${category.esProtagonista ? 'Producto protagonista' : 'Línea exportable'}
            </span>
            <h1 id="category-detail-title">${escapeHtml(category.nombre)}</h1>
            <p class="hero__lead">${escapeHtml(category.introduccionBreve)}</p>

            <div class="info-box">
              <strong>Aspectos que puedes detallar al cotizar</strong>
              <ul>${paramsMarkup}</ul>
            </div>

            ${validatedProductsBlock}

            <div class="actions-row" style="margin-top: 2rem;">
              <a class="btn btn--primary" href="${escapeHtml(quoteHref)}" data-link>
                Solicitar cotización
              </a>
              <a class="btn btn--secondary" href="/catalogo" data-link>
                Volver al catálogo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--surface" aria-labelledby="other-categories-title">
      <div class="container">
        <h2 id="other-categories-title" style="font-size: 1.65rem;">
          Otras categorías de exportación
        </h2>
        <div class="actions-row" style="margin-top: 1.25rem;">
          ${otherCategories}
        </div>
      </div>
    </section>
  `;
}
