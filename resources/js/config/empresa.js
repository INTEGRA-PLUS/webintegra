/**
 * Datos de contacto y legales de la empresa.
 *
 * Única fuente para teléfono, WhatsApp, correo, dirección, NIT y redes:
 * los componentes importan de aquí en lugar de repetir los valores.
 * El nombre comercial sigue en VITE_NOMBRE_EMPRESA (vite.config.js / .env).
 */
const empresa = {
  razonSocial: 'Grupo Belcom de Colombia S.A.S.',
  nit: '900994246-4',
  eslogan: 'Acercando el Mundo',

  telefono: '322 485 2783',
  telefonoHref: 'tel:+573224852783',
  whatsapp: '322 485 2783',
  whatsappUrl: 'https://wa.me/573224852783',
  correo: 'contactenos@belcom.net.co',

  direccion: 'Avenida 3 # 1-45, Pandi, Cundinamarca',
  municipios: ['Pandi', 'Chinauta', 'San Bernardo', 'Cabrera', 'Icononzo'],

  redes: {
    facebook: 'https://www.facebook.com/belcom.int/',
    instagram: 'https://www.instagram.com/belcom_it/',
    tiktok: 'https://www.tiktok.com/@belcom.it/',
    x: 'https://www.x.com/belcomit/',
  },
};

export default empresa;
