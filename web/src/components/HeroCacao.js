import { HERO_CACAO_MEDIA } from '../data/siteConfig.js';
import { escapeHtml, prefersReducedMotion } from '../utils/dom.js';

export function renderHeroCacao() {
  const useVideo = HERO_CACAO_MEDIA.videoAvailable && !prefersReducedMotion();

  const mediaMarkup = useVideo
    ? `
      <video
        class="hero__media-asset"
        data-hero-video
        muted
        playsinline
        autoplay
        preload="metadata"
        poster="${escapeHtml(HERO_CACAO_MEDIA.posterSrc)}"
        aria-label="${escapeHtml(HERO_CACAO_MEDIA.posterAlt)}"
      >
        <source src="${escapeHtml(HERO_CACAO_MEDIA.videoSrc)}" type="video/mp4" />
      </video>
      <img
        class="hero__media-asset"
        data-hero-fallback
        src="${escapeHtml(HERO_CACAO_MEDIA.posterSrc)}"
        alt="${escapeHtml(HERO_CACAO_MEDIA.posterAlt)}"
        hidden
      />
    `
    : `
      <img
        class="hero__media-asset"
        data-hero-fallback
        src="${escapeHtml(HERO_CACAO_MEDIA.posterSrc)}"
        alt="${escapeHtml(HERO_CACAO_MEDIA.posterAlt)}"
      />
    `;

  return `
    <section class="hero" aria-labelledby="hero-title">
      <div class="container hero__grid">
        <div>
          <span class="eyebrow">Ecuador → Países Bajos · Comercio B2B</span>
          <h1 id="hero-title">Cacao ecuatoriano y oferta exportable seleccionada.</h1>
          <p class="hero__lead">
            <strong>HQP Ecuador</strong> (<em>High Quality Products</em>) conecta productos
            agrícolas y florícolas ecuatorianos con compradores e importadores en los
            Países Bajos, con el cacao como protagonista y atención comercial directa por
            cotización.
          </p>

          <div class="actions-row hero__actions">
            <a class="btn btn--primary" href="/catalogo" data-link>
              Explorar el catálogo
            </a>
            <a class="btn btn--secondary" href="/cotizacion?categoria=cacao" data-link>
              Solicitar cotización
            </a>
          </div>

          <div class="hero__meta">
            <span><strong>Producto protagonista:</strong> Cacao</span>
            <span><strong>Destino confirmado:</strong> Países Bajos</span>
            <span><strong>Modalidad:</strong> Catálogo B2B por cotización</span>
          </div>
        </div>

        <div class="hero__media">
          <div class="hero__frame">
            ${mediaMarkup}
          </div>
          <p class="media-caption">
            <span>${escapeHtml(HERO_CACAO_MEDIA.caption)}</span>
            <span data-hero-media-state>Portada activa: imagen fija de cacao</span>
          </p>
        </div>
      </div>
    </section>
  `;
}

export function bindHeroCacaoMedia() {
  const video = document.querySelector('[data-hero-video]');
  const fallback = document.querySelector('[data-hero-fallback]');
  const stateLabel = document.querySelector('[data-hero-media-state]');
  if (!video || !fallback) return;

  const showFallback = (reason) => {
    video.hidden = true;
    fallback.hidden = false;
    if (stateLabel) {
      stateLabel.textContent = reason;
    }
  };

  if (prefersReducedMotion()) {
    showFallback('Modo de movimiento reducido: imagen fija activa');
    return;
  }

  if (stateLabel) {
    stateLabel.textContent = 'Apertura audiovisual sin sonido (una reproducción)';
  }

  video.addEventListener('error', () => {
    showFallback('Respaldo automático: imagen fija de cacao');
  });

  const playPromise = video.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      showFallback('Respaldo automático: imagen fija de cacao');
    });
  }
}
