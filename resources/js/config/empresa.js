/**
 * Datos de contacto y legales de la empresa.
 *
 * Única fuente para teléfono, WhatsApp, correo, dirección, NIT, redes y
 * cobertura: los componentes importan de aquí en lugar de repetir los valores.
 * El nombre comercial sigue en VITE_NOMBRE_EMPRESA (vite.config.js / .env).
 */
const WHATSAPP_NUMERO = '573224852783';

/** Enlace de WhatsApp con un mensaje ya escrito (el visitante solo pulsa Enviar). */
export function waLink(mensaje) {
  if (!mensaje) return `https://wa.me/${WHATSAPP_NUMERO}`;
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

const empresa = {
  razonSocial: 'Grupo Belcom de Colombia S.A.S.',
  nit: '900994246-4',
  eslogan: 'Acercando al mundo',

  telefono: '322 485 2783',
  telefonoHref: 'tel:+573224852783',
  whatsapp: '322 485 2783',
  whatsappUrl: waLink(),
  correo: 'contactenos@belcom.net.co',
  // Correos para trámites regulatorios (publicados por Belcom en belcom.net.co)
  correoDatos: 'protecciondedatos@belcom.net.co', // Ley 1581: consultas y reclamos de datos
  correoAbuso: 'abuso@belcom.net.co', // Ley 679: denuncias de contenido ilegal

  // Portales de Integra (tenant belcomit.online/software)
  portalClientes: 'https://belcomit.online/software/portal',
  portalPagos: 'https://belcomit.online/software/portal-pagos',

  direccion: 'Avenida 3 # 1-45, Pandi, Cundinamarca',

  // Cobertura. Coordenadas aproximadas de cada cabecera (lat, lon): se usan en
  // el globo y en el esquema de cobertura, no como mapa exacto.
  sede: { nombre: 'Pandi', lat: 4.1906, lon: -74.4872 },
  cobertura: [
    { nombre: 'Pandi', departamento: 'Cundinamarca', lat: 4.1906, lon: -74.4872, sede: true },
    { nombre: 'Chinauta', departamento: 'Cundinamarca', lat: 4.2667, lon: -74.4667 },
    // proximamente: se muestra con asterisco («* Próximamente»).
    { nombre: 'Venecia', departamento: 'Cundinamarca', lat: 4.0889, lon: -74.4778, proximamente: true },
    { nombre: 'Cabrera', departamento: 'Cundinamarca', lat: 3.9856, lon: -74.4836, proximamente: true },
    { nombre: 'Icononzo', departamento: 'Tolima', lat: 4.1773, lon: -74.5328 },
  ],

  redes: {
    facebook: 'https://www.facebook.com/belcom.int/',
    instagram: 'https://www.instagram.com/belcom_it/',
    tiktok: 'https://www.tiktok.com/@belcom.it/',
    x: 'https://www.x.com/belcomit/',
  },
};

// Nombre con asterisco si el municipio está «próximamente».
empresa.etiqueta = (m) => (m.proximamente ? `${m.nombre}*` : m.nombre);

// Lista simple de nombres (textos como "Pandi, Chinauta, Venecia*…").
empresa.municipios = empresa.cobertura.map(empresa.etiqueta);
empresa.hayProximamente = empresa.cobertura.some((m) => m.proximamente);
empresa.notaProximamente = '* Próximamente';

// Frase para textos corridos: "Pandi, Chinauta, Venecia*, Cabrera* e Icononzo (* próximamente)".
empresa.municipiosTexto =
  empresa.municipios.slice(0, -1).join(', ') + ' e ' + empresa.municipios.at(-1) +
  (empresa.hayProximamente ? ' (* próximamente)' : '');

export default empresa;
