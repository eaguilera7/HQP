import { renderHeader, bindHeaderEvents } from './components/Header.js';
import { renderFooter } from './components/Footer.js';
import { bindHeroCacaoMedia } from './components/HeroCacao.js';
import { renderHomeView } from './views/HomeView.js';
import { renderCatalogView } from './views/CatalogView.js';
import { renderCategoryDetailView } from './views/CategoryDetailView.js';
import {
  renderQuoteView,
  bindQuoteEvents,
  syncQuoteContextFromUrl
} from './views/QuoteView.js';
import { renderAboutView } from './views/AboutView.js';
import { prefersReducedMotion } from './utils/dom.js';

function resolveView(pathname) {
  if (pathname === '/' || pathname === '') {
    return {
      title: 'HQP Ecuador — High Quality Products | Catálogo B2B',
      html: renderHomeView(),
      bind: () => bindHeroCacaoMedia()
    };
  }

  if (pathname === '/catalogo') {
    return {
      title: 'Catálogo de exportación — HQP Ecuador',
      html: renderCatalogView()
    };
  }

  if (pathname.startsWith('/catalogo/')) {
    const parts = pathname.split('/').filter(Boolean);
    const categoryId = parts[1] || '';
    return {
      title: `Categoría ${categoryId} — HQP Ecuador`,
      html: renderCategoryDetailView(categoryId)
    };
  }

  if (pathname === '/cotizacion') {
    return {
      title: 'Solicitar cotización — HQP Ecuador',
      html: renderQuoteView(),
      bind: (rerender) => bindQuoteEvents(rerender)
    };
  }

  if (pathname === '/sobre-hqp') {
    return {
      title: 'Sobre HQP Ecuador — High Quality Products',
      html: renderAboutView()
    };
  }

  return {
    title: 'HQP Ecuador — Catálogo B2B',
    html: renderHomeView(),
    bind: () => bindHeroCacaoMedia()
  };
}

export function createRouter(rootElement) {
  function render({ scrollToTop = true, focusMain = false } = {}) {
    const pathname = window.location.pathname;
    if (pathname === '/cotizacion') {
      syncQuoteContextFromUrl(window.location.search);
    }

    const view = resolveView(pathname);
    document.title = view.title;

    rootElement.innerHTML = `
      <div class="site-shell">
        <a class="skip-link" href="#main-content">Saltar al contenido principal</a>
        ${renderHeader(pathname)}
        <main id="main-content" class="site-main" tabindex="-1">
          ${view.html}
        </main>
        ${renderFooter()}
      </div>
    `;

    bindHeaderEvents();
    if (typeof view.bind === 'function') {
      view.bind(() => render({ scrollToTop: true, focusMain: true }));
    }

    if (scrollToTop) {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    }

    if (focusMain) {
      const mainEl = document.getElementById('main-content');
      if (mainEl) mainEl.focus({ preventScroll: true });
    }
  }

  function navigate(href) {
    const url = new URL(href, window.location.origin);
    if (url.pathname === '/cotizacion') {
      syncQuoteContextFromUrl(url.search);
    }
    window.history.pushState({}, '', `${url.pathname}${url.search}`);
    render({ scrollToTop: true, focusMain: true });
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-link]');
    if (!link) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(link.getAttribute('href'));
  });

  window.addEventListener('popstate', () => {
    render({ scrollToTop: true, focusMain: false });
  });

  render({ scrollToTop: false, focusMain: false });
}
