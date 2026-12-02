import { CATEGORIES } from '../data/siteConfig.js';
import { escapeHtml } from '../utils/dom.js';

export function renderFooter() {
  const categoryLinks = CATEGORIES.map(
    (cat) => `
      <li>
        <a href="${escapeHtml(cat.slug)}" data-link>${escapeHtml(cat.nombre)}</a>
      </li>
    `
  ).join('');

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <img
              class="footer-logo"
              src="/logos/logo-hqp-blanco.png"
              alt="HQP Ecuador — High Quality Products"
            />
            <p class="footer-copy">
              High Quality Products. Emprendimiento ecuatoriano orientado a la exportación
              de cacao, rosas, frutas frescas y pulpas de fruta hacia los Países Bajos.
            </p>
          </div>

          <div>
            <p class="footer-title">Oferta exportable</p>
            <ul class="footer-list">
              ${categoryLinks}
            </ul>
          </div>

          <div>
            <p class="footer-title">Gestión B2B</p>
            <ul class="footer-list">
              <li><a href="/catalogo" data-link>Explorar el catálogo</a></li>
              <li><a href="/cotizacion" data-link>Solicitar cotización</a></li>
              <li><a href="/sobre-hqp" data-link>Sobre HQP y contacto</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>HQP Ecuador — Demo local B2B (sin precios ni pagos en línea).</span>
          <span>Español (demo) · Versión en inglés prevista para compradores internacionales.</span>
        </div>
      </div>
    </footer>
  `;
}
