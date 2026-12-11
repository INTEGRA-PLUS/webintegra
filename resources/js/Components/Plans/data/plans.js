/**
 * Planes de Belcom: fuente única para el inicio y para /planes.
 *
 * Datos confirmados por el cliente (diciembre de 2026):
 * - Radio: Light 4 Mb $50.000, Plus 6 Mb $80.000, Business 8 Mb $120.000.
 * - Fibra: Aprendiz $50.000 (prioridad baja), Héroe $80.000 (prioridad media),
 *   Titán $120.000 (prioridad alta); los tres con reúso. El cliente no dio
 *   velocidades de fibra: la tarjeta muestra la prioridad en su lugar.
 * - TV Digital: canales nacionales y locales, $10.000.
 * Precios en COP. Belcom publica que no incluyen impuestos (ver `period`).
 *
 * Campos de un plan:
 *   name, tagline, price, period, popular, features[]
 *   speed     velocidad en Mb (radio). Si falta, la tarjeta no muestra megas.
 *   priority  1 baja · 2 media · 3 alta (fibra). Se muestra como medidor.
 *   badge     texto grande cuando no hay velocidad ni prioridad (TV).
 */

const PERIODO = '/mes + IVA';

export const PRIORIDAD = { 1: 'baja', 2: 'media', 3: 'alta' };

const RADIO = [
  {
    name: 'Plan Light',
    tagline: 'Para lo esencial del día a día',
    speed: '4',
    price: '50.000',
    period: PERIODO,
    features: ['Internet por radioenlace', 'Navegación, correo y redes sociales', 'Videollamadas'],
  },
  {
    name: 'Plan Plus',
    tagline: 'Para toda la familia',
    speed: '6',
    price: '80.000',
    period: PERIODO,
    popular: true,
    features: ['Internet por radioenlace', 'Clases y trabajo en casa', 'Video en línea'],
  },
  {
    name: 'Plan Business',
    tagline: 'Para fincas y negocios',
    speed: '8',
    price: '120.000',
    period: PERIODO,
    features: ['Internet por radioenlace', 'Varios equipos conectados', 'Pagos y facturación en línea'],
  },
];

const FIBRA = [
  {
    name: 'Plan Aprendiz',
    tagline: 'Fibra óptica para empezar',
    priority: 1,
    price: '50.000',
    period: PERIODO,
    features: ['Fibra óptica', 'Prioridad baja en la red', 'Con reúso'],
  },
  {
    name: 'Plan Héroe',
    tagline: 'Fibra óptica para el hogar',
    priority: 2,
    price: '80.000',
    period: PERIODO,
    popular: true,
    features: ['Fibra óptica', 'Prioridad media en la red', 'Con reúso'],
  },
  {
    name: 'Plan Titán',
    tagline: 'Fibra óptica sin esperas',
    priority: 3,
    price: '120.000',
    period: PERIODO,
    features: ['Fibra óptica', 'Prioridad alta en la red', 'Con reúso'],
  },
];

const TV = [
  {
    name: 'TV Digital',
    tagline: 'Canales nacionales y locales',
    badge: 'TV',
    price: '10.000',
    period: PERIODO,
    features: ['Canales nacionales', 'Canales locales'],
  },
];

// Pestañas de /planes y del inicio, en este orden.
export const PLAN_GROUPS = {
  fibra: { label: 'Fibra óptica', plans: FIBRA },
  radio: { label: 'Radio', plans: RADIO },
  tv: { label: 'TV Digital', plans: TV },
};
