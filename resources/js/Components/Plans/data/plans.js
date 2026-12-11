import empresa from '../../../config/empresa';
/**
 * Datos de planes - fuente única reutilizada por la sección destacada del Home
 * (FeaturedPlans) y por la página completa de planes (/planes).
 *
 * Cada plan: { name, tagline, speed, unit, price, period, popular, features[], tech }
 * Planes y precios publicados por Belcom (precios en COP, sin IVA).
 */

const WHATSAPP_URL = empresa.whatsappUrl;
export { WHATSAPP_URL };

// Planes que se muestran en el Home ("Planes diseñados para ti").
export const HOME_PLANS = [
  {
    name: 'Plan Light',
    tagline: 'Para lo esencial del día a día',
    speed: '2',
    unit: 'MEGAS',
    price: '50.000',
    period: '/mes + IVA',
    popular: false,
    tech: 'Internet rural',
    features: [
      'Navegación, correo y redes sociales',
      'Videollamadas básicas',
      'Atención por WhatsApp',
    ],
  },
  {
    name: 'Plan Plus',
    tagline: 'Para toda la familia',
    speed: '4',
    unit: 'MEGAS',
    price: '80.000',
    period: '/mes + IVA',
    popular: true,
    tech: 'Internet rural',
    features: [
      'Clases y trabajo en casa',
      'Video en línea',
      'Atención por WhatsApp',
    ],
  },
  {
    name: 'Plan Business',
    tagline: 'Para fincas y negocios',
    speed: '6',
    unit: 'MEGAS',
    price: '120.000',
    period: '/mes + IVA',
    popular: false,
    tech: 'Internet rural',
    features: [
      'Varios equipos conectados',
      'Pagos y facturación en línea',
      'Atención por WhatsApp',
    ],
  },
];

// Planes por categoría para la página /planes. Con una sola categoría
// la página no muestra pestañas.
export const PLAN_GROUPS = {
  todos: {
    label: 'Planes',
    plans: HOME_PLANS,
  },
};
