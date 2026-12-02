import { escapeHtml } from '../utils/dom.js';

export function renderHeader(currentPath) {
  const isHome = currentPath === '/';
  const isCatalog = currentPath.startsWith('/catalogo');
  const isAbout = currentPath === '/sobre-hqp';

  return `
    <header class="site-header">
      <div class="container site-header__inner">
        <a class="brand-link" href="/" data-link aria-label="HQP Ecuador, ir al inicio">
          <img
            class="brand-logo"
            src="/logos/logo-hqp-color.png"
            alt="HQP Ecuador — High Quality Products"
          />
        </a>

        <button
          type="button"
          class="nav-toggle"
          aria-expanded="false"
          aria-controls="main-navigation"
          data-nav-toggle
        >
          Menú
        </button>

        <nav id="main-navigation" class="site-nav" aria-label="Navegación principal">
          <ul class="site-nav__links">
            <li>
              <a
                class="site-nav__link"
                href="/"
                data-link
                ${isHome ? 'aria-current="page"' : ''}
              >
                Inicio
              </a>
            </li>
            <li>
              <a
                class="site-nav__link"
                href="/catalogo"
                data-link
                ${isCatalog ? 'aria-current="page"' : ''}
              >
                Catálogo
              </a>
            </li>
            <li>
              <a
                class="site-nav__link"
                href="/sobre-hqp"
                data-link
                ${isAbout ? 'aria-current="page"' : ''}
              >
                Sobre HQP
              </a>
            </li>
          </ul>
          <a
            class="btn btn--primary btn--sm"
            href="${escapeHtml('/cotizacion')}"
            data-link
          >
            Solicitar cotización
          </a>
        </nav>
      </div>
    </header>
  `;
}

export function bindHeaderEvents() {
  const toggleBtn = document.querySelector('[data-nav-toggle]');
  const nav = document.getElementById('main-navigation');
  if (!toggleBtn || !nav) return;

  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.textContent = 'Menú';
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.textContent = isOpen ? 'Cerrar' : 'Menú';
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}
