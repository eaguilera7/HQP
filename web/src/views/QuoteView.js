import { CATEGORIES, QUOTE_UNITS, getCategoryById } from '../data/siteConfig.js';
import { escapeHtml } from '../utils/dom.js';

const quoteState = {
  step: 'form', // 'form' | 'summary' | 'confirmed'
  errors: {},
  form: {
    nombre: '',
    empresa: '',
    correo: '',
    telefono: '',
    categoriaId: CATEGORIES[0].id,
    productoNombre: '',
    cantidad: '',
    unidad: 'kg',
    ciudadDestino: '',
    paisDestino: 'Países Bajos',
    mensaje: ''
  }
};

export function syncQuoteContextFromUrl(searchString) {
  const params = new URLSearchParams(searchString);
  const catParam = params.get('categoria');
  const prodParam = params.get('producto');

  if (catParam && getCategoryById(catParam)) {
    quoteState.form.categoriaId = catParam;
    quoteState.step = 'form';
    quoteState.errors = {};
  }

  if (prodParam !== null) {
    quoteState.form.productoNombre = prodParam;
  }
}

function getSelectedLabel() {
  const cat = getCategoryById(quoteState.form.categoriaId);
  const catName = cat ? cat.nombre : quoteState.form.categoriaId;
  if (quoteState.form.productoNombre) {
    return `${catName} — ${quoteState.form.productoNombre}`;
  }
  return catName;
}

function validateForm(data) {
  const errors = {};
  if (!data.nombre || data.nombre.trim().length < 2) {
    errors.nombre = 'Ingresa tu nombre completo.';
  }
  if (!data.empresa || data.empresa.trim().length < 2) {
    errors.empresa = 'Ingresa el nombre de tu empresa o importadora.';
  }
  if (!data.correo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.correo.trim())) {
    errors.correo = 'Ingresa un correo comercial válido.';
  }
  if (!data.telefono || data.telefono.trim().length < 6) {
    errors.telefono = 'Ingresa un teléfono de contacto válido.';
  }
  if (!data.categoriaId || !getCategoryById(data.categoriaId)) {
    errors.categoriaId = 'Selecciona un producto o categoría de interés.';
  }

  const parsedQty = Number(data.cantidad);
  if (!data.cantidad || Number.isNaN(parsedQty) || parsedQty <= 0) {
    errors.cantidad = 'La cantidad debe ser un número mayor que 0.';
  }

  if (!data.unidad) {
    errors.unidad = 'Selecciona una unidad de medida.';
  }
  if (!data.ciudadDestino || data.ciudadDestino.trim().length < 2) {
    errors.ciudadDestino = 'Ingresa la ciudad de destino.';
  }
  if (!data.paisDestino || data.paisDestino.trim().length < 2) {
    errors.paisDestino = 'Ingresa el país de destino.';
  }
  return errors;
}

function renderStepper(step) {
  const stepClass = (target) => {
    const order = { form: 1, summary: 2, confirmed: 3 };
    if (order[step] === order[target]) return 'stepper__item is-active';
    if (order[step] > order[target]) return 'stepper__item is-done';
    return 'stepper__item';
  };

  return `
    <ol class="stepper" aria-label="Pasos de solicitud de cotización">
      <li class="${stepClass('form')}" ${step === 'form' ? 'aria-current="step"' : ''}>
        1. Solicitud de datos
      </li>
      <li class="${stepClass('summary')}" ${step === 'summary' ? 'aria-current="step"' : ''}>
        2. Resumen editable
      </li>
      <li class="${stepClass('confirmed')}" ${step === 'confirmed' ? 'aria-current="step"' : ''}>
        3. Confirmación de demo
      </li>
    </ol>
  `;
}

function renderFormStep() {
  const { form, errors } = quoteState;
  const hasErrors = Object.keys(errors).length > 0;

  const categoryOptions = CATEGORIES.map(
    (cat) => `
      <option value="${escapeHtml(cat.id)}" ${
      form.categoriaId === cat.id ? 'selected' : ''
    }>
        ${escapeHtml(cat.nombre)}${cat.esProtagonista ? ' (Producto protagonista)' : ''}
      </option>
    `
  ).join('');

  const unitOptions = QUOTE_UNITS.map(
    (u) => `
      <option value="${escapeHtml(u.value)}" ${form.unidad === u.value ? 'selected' : ''}>
        ${escapeHtml(u.label)}
      </option>
    `
  ).join('');

  const errorFor = (key) =>
    errors[key]
      ? `<span class="field__error" id="error-${key}" role="alert">${escapeHtml(errors[key])}</span>`
      : '';

  return `
    <form class="panel" data-quote-form novalidate>
      <h2 style="margin-bottom: 0.5rem;">Datos del requerimiento</h2>
      <p style="color: var(--color-slate); margin-bottom: 1.5rem;">
        Completa los datos comerciales. Si llegaste desde una categoría, la selección ya
        viene marcada y puedes cambiarla aquí.
      </p>

      ${
        hasErrors
          ? '<div class="error-banner" role="alert">Revisa los campos marcados antes de continuar al resumen.</div>'
          : ''
      }

      <div class="form-grid">
        <div class="field">
          <label for="q-nombre">Nombre completo *</label>
          <input
            id="q-nombre"
            name="nombre"
            type="text"
            autocomplete="name"
            required
            value="${escapeHtml(form.nombre)}"
            aria-invalid="${errors.nombre ? 'true' : 'false'}"
            ${errors.nombre ? 'aria-describedby="error-nombre"' : ''}
          />
          ${errorFor('nombre')}
        </div>

        <div class="field">
          <label for="q-empresa">Empresa / Importadora *</label>
          <input
            id="q-empresa"
            name="empresa"
            type="text"
            autocomplete="organization"
            required
            value="${escapeHtml(form.empresa)}"
            aria-invalid="${errors.empresa ? 'true' : 'false'}"
            ${errors.empresa ? 'aria-describedby="error-empresa"' : ''}
          />
          ${errorFor('empresa')}
        </div>

        <div class="field">
          <label for="q-correo">Correo comercial *</label>
          <input
            id="q-correo"
            name="correo"
            type="email"
            autocomplete="email"
            required
            value="${escapeHtml(form.correo)}"
            aria-invalid="${errors.correo ? 'true' : 'false'}"
            ${errors.correo ? 'aria-describedby="error-correo"' : ''}
          />
          ${errorFor('correo')}
        </div>

        <div class="field">
          <label for="q-telefono">Teléfono *</label>
          <input
            id="q-telefono"
            name="telefono"
            type="tel"
            autocomplete="tel"
            required
            value="${escapeHtml(form.telefono)}"
            aria-invalid="${errors.telefono ? 'true' : 'false'}"
            ${errors.telefono ? 'aria-describedby="error-telefono"' : ''}
          />
          ${errorFor('telefono')}
        </div>

        <div class="field field--full">
          <label for="q-categoria">Producto o categoría de interés *</label>
          <select
            id="q-categoria"
            name="categoriaId"
            required
            aria-invalid="${errors.categoriaId ? 'true' : 'false'}"
            ${errors.categoriaId ? 'aria-describedby="error-categoriaId"' : ''}
          >
            ${categoryOptions}
          </select>
          <span class="field__hint">
            Puedes cambiar entre Cacao, Rosas, Frutas frescas o Pulpas de fruta en
            cualquier momento.
          </span>
          ${errorFor('categoriaId')}
        </div>

        <div class="field">
          <label for="q-cantidad">Cantidad *</label>
          <input
            id="q-cantidad"
            name="cantidad"
            type="number"
            min="0.01"
            step="any"
            inputmode="decimal"
            required
            placeholder="Ej. 500"
            value="${escapeHtml(form.cantidad)}"
            aria-invalid="${errors.cantidad ? 'true' : 'false'}"
            ${errors.cantidad ? 'aria-describedby="error-cantidad"' : ''}
          />
          ${errorFor('cantidad')}
        </div>

        <div class="field">
          <label for="q-unidad">Unidad *</label>
          <select
            id="q-unidad"
            name="unidad"
            required
            aria-invalid="${errors.unidad ? 'true' : 'false'}"
            ${errors.unidad ? 'aria-describedby="error-unidad"' : ''}
          >
            ${unitOptions}
          </select>
          ${errorFor('unidad')}
        </div>

        <div class="field">
          <label for="q-ciudad">Ciudad de destino *</label>
          <input
            id="q-ciudad"
            name="ciudadDestino"
            type="text"
            required
            placeholder="Ej. Róterdam"
            value="${escapeHtml(form.ciudadDestino)}"
            aria-invalid="${errors.ciudadDestino ? 'true' : 'false'}"
            ${errors.ciudadDestino ? 'aria-describedby="error-ciudadDestino"' : ''}
          />
          ${errorFor('ciudadDestino')}
        </div>

        <div class="field">
          <label for="q-pais">País de destino *</label>
          <input
            id="q-pais"
            name="paisDestino"
            type="text"
            required
            placeholder="Ej. Países Bajos"
            value="${escapeHtml(form.paisDestino)}"
            aria-invalid="${errors.paisDestino ? 'true' : 'false'}"
            ${errors.paisDestino ? 'aria-describedby="error-paisDestino"' : ''}
          />
          ${errorFor('paisDestino')}
        </div>

        <div class="field field--full">
          <label for="q-mensaje">Mensaje adicional (opcional)</label>
          <textarea
            id="q-mensaje"
            name="mensaje"
            placeholder="Indica presentación preferida, frecuencia estimada o consultas técnicas."
          >${escapeHtml(form.mensaje)}</textarea>
        </div>
      </div>

      <div class="actions-row" style="margin-top: 1.5rem;">
        <button class="btn btn--primary" type="submit">
          Revisar resumen de solicitud
        </button>
      </div>
    </form>
  `;
}

function renderSummaryRows() {
  const { form } = quoteState;
  const selectedLabel = getSelectedLabel();

  return `
    <dl class="summary-list">
      <div class="summary-list__item">
        <dt>Nombre</dt>
        <dd>${escapeHtml(form.nombre)}</dd>
      </div>
      <div class="summary-list__item">
        <dt>Empresa</dt>
        <dd>${escapeHtml(form.empresa)}</dd>
      </div>
      <div class="summary-list__item">
        <dt>Correo comercial</dt>
        <dd>${escapeHtml(form.correo)}</dd>
      </div>
      <div class="summary-list__item">
        <dt>Teléfono</dt>
        <dd>${escapeHtml(form.telefono)}</dd>
      </div>
      <div class="summary-list__item">
        <dt>Producto o categoría de interés</dt>
        <dd>${escapeHtml(selectedLabel)}</dd>
      </div>
      <div class="summary-list__item">
        <dt>Cantidad y unidad</dt>
        <dd>${escapeHtml(form.cantidad)} ${escapeHtml(form.unidad)}</dd>
      </div>
      <div class="summary-list__item summary-list__item--full">
        <dt>Destino</dt>
        <dd>${escapeHtml(form.ciudadDestino)}, ${escapeHtml(form.paisDestino)}</dd>
      </div>
      ${
        form.mensaje.trim()
          ? `
            <div class="summary-list__item summary-list__item--full">
              <dt>Mensaje opcional</dt>
              <dd>${escapeHtml(form.mensaje)}</dd>
            </div>
          `
          : ''
      }
    </dl>
  `;
}

function renderSummaryStep() {
  return `
    <div class="panel" data-quote-summary>
      <h2>Resumen de tu solicitud de cotización</h2>
      <p style="color: var(--color-slate); margin-top: 0.5rem;">
        Verifica los datos antes de confirmar. Puedes editar cualquier campo si necesitas
        corregir la categoría, el volumen o el destino.
      </p>

      ${renderSummaryRows()}

      <div class="info-box" style="margin-top: 0; margin-bottom: 1.5rem;">
        <strong>Cómo continúa el proceso comercial</strong>
        <p style="margin-top: 0.35rem; color: var(--color-slate);">
          En la versión final, el equipo de HQP Ecuador contactará al comprador para
          revisar disponibilidad, especificaciones técnicas y condiciones de exportación.
        </p>
      </div>

      <div class="actions-row">
        <button type="button" class="btn btn--secondary" data-quote-edit>
          Editar datos
        </button>
        <button type="button" class="btn btn--primary" data-quote-confirm>
          Confirmar solicitud
        </button>
      </div>
    </div>
  `;
}

function renderConfirmedStep() {
  return `
    <div class="panel" data-quote-confirmed>
      <div class="simulation-banner" role="status" aria-live="polite">
        <p class="simulation-banner__title">Solicitud simulada. No se envió ningún dato</p>
        <p>
          Esta demo local funciona sin conexión a servidores ni correo electrónico. En la
          versión final, el equipo de HQP contactará al comprador para revisar
          disponibilidad y condiciones.
        </p>
      </div>

      <h3>Detalle registrado en la simulación</h3>
      ${renderSummaryRows()}

      <div class="actions-row">
        <button type="button" class="btn btn--secondary" data-quote-edit>
          Editar y simular otra vez
        </button>
        <button type="button" class="btn btn--primary" data-quote-reset>
          Nueva solicitud
        </button>
        <a class="btn btn--secondary" href="/catalogo" data-link>
          Volver al catálogo
        </a>
      </div>
    </div>
  `;
}

export function renderQuoteView() {
  let activePanel = '';
  if (quoteState.step === 'form') activePanel = renderFormStep();
  if (quoteState.step === 'summary') activePanel = renderSummaryStep();
  if (quoteState.step === 'confirmed') activePanel = renderConfirmedStep();

  const selectedLabel = getSelectedLabel();

  return `
    <section class="section" aria-labelledby="quote-title">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Ruta de navegación">
          <a href="/" data-link>Inicio</a>
          <span aria-hidden="true">/</span>
          <a href="/catalogo" data-link>Catálogo</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Solicitar cotización</span>
        </nav>

        <span class="eyebrow">Flujo B2B · Sin precios ni pagos en línea</span>
        <h1 id="quote-title">Solicitar cotización</h1>
        <p class="hero__lead">
          Recorrido comercial: catálogo → categoría o producto → solicitud → resumen
          editable → confirmación de demo.
        </p>

        ${renderStepper(quoteState.step)}

        <div class="quote-layout">
          <div>${activePanel}</div>

          <aside class="panel panel--plain" aria-label="Contexto de cotización">
            <span class="eyebrow">Selección actual</span>
            <h3>${escapeHtml(selectedLabel)}</h3>
            <p style="margin-top: 0.75rem; color: var(--color-slate); font-size: 0.9375rem;">
              Este catálogo B2B no muestra precios públicos ni carrito. En la versión final,
              el equipo de HQP contactará al comprador para revisar disponibilidad y
              condiciones hacia el destino indicado.
            </p>
            <div class="info-box">
              <strong>Demo local autónoma</strong>
              <p style="margin-top: 0.35rem; color: var(--color-slate); font-size: 0.875rem;">
                Ningún dato se envía a servicios externos durante esta demostración local.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
}

export function bindQuoteEvents(rerender) {
  const formEl = document.querySelector('[data-quote-form]');
  if (formEl) {
    formEl.addEventListener('submit', (event) => {
      event.preventDefault();
      const fd = new FormData(formEl);
      quoteState.form = {
        ...quoteState.form,
        nombre: String(fd.get('nombre') || '').trim(),
        empresa: String(fd.get('empresa') || '').trim(),
        correo: String(fd.get('correo') || '').trim(),
        telefono: String(fd.get('telefono') || '').trim(),
        categoriaId: String(fd.get('categoriaId') || ''),
        cantidad: String(fd.get('cantidad') || '').trim(),
        unidad: String(fd.get('unidad') || 'kg'),
        ciudadDestino: String(fd.get('ciudadDestino') || '').trim(),
        paisDestino: String(fd.get('paisDestino') || '').trim(),
        mensaje: String(fd.get('mensaje') || '').trim()
      };

      const validationErrors = validateForm(quoteState.form);
      quoteState.errors = validationErrors;

      if (Object.keys(validationErrors).length === 0) {
        quoteState.step = 'summary';
      }
      rerender();
    });
  }

  const editBtn = document.querySelector('[data-quote-edit]');
  if (editBtn) {
    editBtn.addEventListener('click', () => {
      quoteState.step = 'form';
      quoteState.errors = {};
      rerender();
    });
  }

  const confirmBtn = document.querySelector('[data-quote-confirm]');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      quoteState.step = 'confirmed';
      rerender();
    });
  }

  const resetBtn = document.querySelector('[data-quote-reset]');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      quoteState.step = 'form';
      quoteState.errors = {};
      quoteState.form = {
        nombre: '',
        empresa: '',
        correo: '',
        telefono: '',
        categoriaId: CATEGORIES[0].id,
        productoNombre: '',
        cantidad: '',
        unidad: 'kg',
        ciudadDestino: '',
        paisDestino: 'Países Bajos',
        mensaje: ''
      };
      rerender();
    });
  }
}
