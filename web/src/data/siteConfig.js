import catalogoData from '../../../contenido-y-datos/categorias.json' with { type: 'json' };

export const CATALOG_DATA = catalogoData;

export const CATEGORIES = [...catalogoData.categorias].sort(
  (a, b) => a.orden - b.orden
);

export const HERO_CACAO_MEDIA = {
  // Cambiar a true cuando se agregue el clip real en web/public/videos/apertura-cacao.mp4
  videoAvailable: false,
  videoSrc: '/videos/apertura-cacao.mp4',
  posterSrc: '/images/apertura-cacao-poster.jpg',
  posterAlt:
    'Imagen ilustrativa de mazorca de cacao madura abierta en dos mitades con granos frescos y secos',
  masterExpectedPath: 'marca-y-activos/videos/apertura-cacao/apertura-cacao-master.mp4',
  caption:
    'Imagen fija ilustrativa de referencia para la demo (en espera del clip de apertura en marca-y-activos/videos/apertura-cacao/).'
};

export const QUOTE_UNITS = [
  { value: 'kg', label: 'kg (kilogramos)' },
  { value: 't', label: 't (toneladas)' },
  { value: 'cajas', label: 'cajas' },
  { value: 'tallos', label: 'tallos' },
  { value: 'pallets', label: 'pallets' },
  { value: 'contenedores', label: 'contenedores' }
];

export function getCategoryById(id) {
  return CATEGORIES.find((cat) => cat.id === id) || null;
}
