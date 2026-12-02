import { CATEGORIES } from '../data/siteConfig.js';
import { renderHeroCacao } from '../components/HeroCacao.js';
import { renderCategoryCard } from '../components/CategoryCard.js';

export function renderHomeView() {
  const categoryCards = CATEGORIES.map((cat) =>
    renderCategoryCard(cat, { featured: cat.esProtagonista })
  ).join('');

  return `
    ${renderHeroCacao()}

    <section class="section section--surface" aria-labelledby="home-catalog-title">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">Oferta exportable</span>
            <h2 id="home-catalog-title">Cuatro líneas de exportación ecuatoriana</h2>
            <p class="section-header__copy">
              El cacao encabeza nuestra propuesta comercial, acompañado de rosas,
              frutas frescas y pulpas de fruta para compradores B2B.
            </p>
          </div>
          <a class="btn btn--secondary" href="/catalogo" data-link>
            Explorar el catálogo
          </a>
        </div>

        <div class="category-grid">
          ${categoryCards}
        </div>
      </div>
    </section>

    <section class="section section--dark" aria-labelledby="home-process-title">
      <div class="container">
        <span class="eyebrow">Modelo comercial B2B</span>
        <h2 id="home-process-title">Cotización consultiva sin precios cerrados en línea</h2>
        <p class="footer-copy" style="margin-top: 0.75rem;">
          HQP Ecuador trabaja cada requerimiento de exportación de forma directa con el
          comprador para validar especificaciones técnicas, volumen y condiciones hacia
          los Países Bajos.
        </p>

        <div class="steps-grid">
          <div class="step-item">
            <div class="step-item__num">01</div>
            <h3>Explora el catálogo</h3>
            <p>
              Selecciona la categoría de interés entre Cacao, Rosas, Frutas frescas o
              Pulpas de fruta.
            </p>
          </div>
          <div class="step-item">
            <div class="step-item__num">02</div>
            <h3>Detalla tu requerimiento</h3>
            <p>
              Indica cantidad, unidad, ciudad y país de destino junto con los datos de
              tu empresa importadora.
            </p>
          </div>
          <div class="step-item">
            <div class="step-item__num">03</div>
            <h3>Revisión con HQP</h3>
            <p>
              En la versión final, el equipo de HQP contactará al comprador para revisar
              disponibilidad y condiciones comerciales.
            </p>
          </div>
        </div>

        <div class="actions-row" style="margin-top: 2.5rem;">
          <a class="btn btn--accent-light" href="/cotizacion" data-link>
            Solicitar cotización
          </a>
        </div>
      </div>
    </section>
  `;
}
