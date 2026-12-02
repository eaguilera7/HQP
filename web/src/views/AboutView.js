export function renderAboutView() {
  return `
    <section class="section" aria-labelledby="about-title">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Ruta de navegación">
          <a href="/" data-link>Inicio</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Sobre HQP y contacto</span>
        </nav>

        <span class="eyebrow">Identidad confirmada</span>
        <h1 id="about-title">HQP Ecuador — High Quality Products</h1>
        <p class="hero__lead">
          Emprendimiento ecuatoriano enfocado en la exportación B2B hacia los Países Bajos,
          con el cacao como producto protagonista junto a rosas, frutas frescas y pulpas
          de fruta.
        </p>

        <div class="detail-grid" style="margin-top: 2.5rem;">
          <div class="panel">
            <h2>Historia del emprendimiento</h2>
            <p style="margin-top: 0.75rem; color: var(--color-slate);">
              Sección reservada. El relato oficial sobre el origen, los fundadores y los
              acuerdos con productores ecuatorianos se incorporará una vez que el equipo de
              HQP valide su redacción definitiva.
            </p>
          </div>

          <div class="panel panel--plain">
            <h2>Canales comerciales oficiales</h2>
            <p style="margin-top: 0.75rem; color: var(--color-slate);">
              Correo corporativo, teléfono empresarial, razón social y dirección comercial
              en Ecuador se encuentran pendientes de validación oficial por parte de HQP.
              Mientras tanto, puedes probar el recorrido completo de solicitud de
              cotización en esta demo local.
            </p>
            <div class="actions-row" style="margin-top: 1.5rem;">
              <a class="btn btn--primary" href="/cotizacion" data-link>
                Solicitar cotización
              </a>
              <a class="btn btn--secondary" href="/catalogo" data-link>
                Explorar el catálogo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
