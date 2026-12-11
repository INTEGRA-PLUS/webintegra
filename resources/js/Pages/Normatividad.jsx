import React from 'react';
import { Head, Link } from '@inertiajs/react';
import {
  Scale, Building2, MessagesSquare, FileText, Network, Gauge, ShieldAlert,
  Dices, Lock, Landmark, ExternalLink, ArrowRight, Mail, Phone, MapPin,
} from 'lucide-react';
import Navbar from '../Components/Home/Navbar';
import Footer from '../Components/Home/Footer';
import PageHeader from '../Components/Home/PageHeader';
import empresa from '../config/empresa';

/**
 * Normatividad (/normatividad) - Información que un proveedor de internet en
 * Colombia debe tener a la vista de sus usuarios: identificación del
 * prestador, PQR (régimen de protección de usuarios, Res. CRC 5050 de 2016),
 * condiciones del servicio, neutralidad de red (Res. CRC 3502 de 2011),
 * calidad, protección de menores (Ley 679 de 2001), juegos de azar ilegales
 * (Ley 643 de 2001) y datos personales (Ley 1581 de 2012).
 *
 * Los textos salen de lo que Belcom publica en belcom.net.co (dic. 2025), salvo
 * «Neutralidad de red», redactado a partir de la norma: Belcom debe validarlo.
 * Cada sección tiene un id para enlazarla desde el pie (#pqr, #menores, #datos).
 */

const SECCIONES = [
  { id: 'prestador', label: 'Prestador del servicio', icon: Building2 },
  { id: 'pqr', label: 'Derechos y PQR', icon: MessagesSquare },
  { id: 'condiciones', label: 'Condiciones del servicio', icon: FileText },
  { id: 'neutralidad', label: 'Neutralidad de red', icon: Network },
  { id: 'calidad', label: 'Calidad del servicio', icon: Gauge },
  { id: 'menores', label: 'Protección de menores', icon: ShieldAlert },
  { id: 'juegos', label: 'Juegos de azar ilegales', icon: Dices },
  { id: 'datos', label: 'Datos personales', icon: Lock },
  { id: 'entidades', label: 'Entidades de control', icon: Landmark },
];

const INDICADORES = [
  ['Velocidad de descarga', 'Datos que recibes por segundo.', 'Permite descargas rápidas y video sin cortes. Usa cable cuando puedas y no satures la red con muchos equipos.'],
  ['Velocidad de carga', 'Datos que envías por segundo.', 'Clave para subir archivos, usar la nube y hacer videollamadas.'],
  ['Latencia', 'Tiempo de ida y vuelta de un paquete hasta un servidor.', 'Si es baja (en milisegundos), los juegos y videollamadas fluyen mejor.'],
  ['Jitter', 'Variación del tiempo de respuesta entre paquetes.', 'Un jitter alto produce saltos en audio y video. Evita interferencias Wi-Fi.'],
  ['Pérdida de paquetes', 'Porcentaje de datos que no llegan.', 'Se debe a interferencias o saturación. Revisa cables y actualiza el router.'],
];

const FACTORES = [
  'Aplicaciones abiertas en el computador o el celular.',
  'Características del equipo: procesador, memoria y sistema operativo.',
  'Interferencias: otros equipos inalámbricos, microondas, paredes gruesas.',
  'Congestión del sitio web o del servidor al que te conectas.',
  'Horas de alto tráfico en la red.',
  'Número de dispositivos conectados a la vez.',
  'Límites de velocidad del propio sitio web.',
  'Calidad del cableado interno de la casa u oficina.',
];

const LINEAS_MENORES = [
  ['MinTIC', 'Línea gratuita 01 800 091 4014 · Bogotá (601) 344 3460', 'https://www.enticconfio.gov.co/'],
  ['Te Protejo', 'Denuncia en línea de contenido de abuso sexual infantil', 'https://www.teprotejo.org/'],
  ['ICBF', 'Línea gratuita 1 800 091 8080 · Prevención de abuso sexual 01 800 011 2440', 'https://www.icbf.gov.co/'],
  ['Fiscalía General de la Nación', 'Línea gratuita 01 8000 91 6111', null],
  ['Policía Nacional – Delitos informáticos', 'Línea gratuita 1 800 091 0112 · lineadirecta@policia.gov.co', null],
];

const ENTIDADES = [
  { image: '/images/normatividad/logo-mintic.png', alt: 'Ministerio de Tecnologías de la Información y las Comunicaciones', href: 'https://www.mintic.gov.co/portal/inicio/' },
  { image: '/images/normatividad/logo-crc.png', alt: 'Comisión de Regulación de Comunicaciones', href: 'https://crcom.gov.co/es' },
  { image: '/images/normatividad/logo-sic.png', alt: 'Superintendencia de Industria y Comercio', href: 'https://sedeelectronica.sic.gov.co/' },
  { image: '/images/normatividad/logo-ane.jpg', alt: 'Agencia Nacional del Espectro', href: 'https://www.ane.gov.co/SitePages/inicio.aspx' },
  { image: '/images/normatividad/logo-entic-confio.jpg', alt: 'En TIC Confío', href: 'https://www.enticconfio.gov.co/' },
  { image: '/images/normatividad/logo-denuncia-masi.jpg', alt: 'Denuncia contenido de abuso sexual infantil – Te Protejo', href: 'https://www.teprotejo.org/' },
  { image: '/images/normatividad/logo-colcert.png', alt: 'ColCERT – Reporte de incidentes de seguridad digital', href: 'https://www.colcert.gov.co/800/w3-channel.html' },
];

/* ---------- piezas de presentación ---------- */

function Seccion({ id, icon: Icon, title, norma, children }) {
  return (
    <section id={id} className="scroll-mt-28 rounded-3xl border border-gray-200 bg-white p-7 sm:p-10">
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-tevesat-ink text-tevesat-glow">
          <Icon size={22} strokeWidth={1.8} />
        </span>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-tevesat-ink">{title}</h2>
          {norma && <p className="mt-1 text-sm text-tevesat-primary">{norma}</p>}
        </div>
      </div>
      <div className="mt-7 space-y-4 leading-relaxed text-gray-600">{children}</div>
    </section>
  );
}

function Lista({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tevesat-primary" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

function Enlace({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-tevesat-primary underline-offset-4 hover:underline">
      {children}
      <ExternalLink size={13} />
    </a>
  );
}

function Dato({ label, children }) {
  return (
    <div className="rounded-2xl bg-gray-50 p-4">
      <dt className="text-xs font-semibold uppercase tracking-widest text-gray-400">{label}</dt>
      <dd className="mt-1 font-medium text-tevesat-ink">{children}</dd>
    </div>
  );
}

/* ---------- página ---------- */

export default function Normatividad() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Head title="Normatividad" />
      <Navbar />

      <PageHeader
        icon={Scale}
        eyebrow="Información al usuario"
        title={<>Normatividad</>}
        text="Tus derechos como usuario, cómo presentar una PQR, las condiciones del servicio y las políticas que cumplimos como proveedor de internet en Colombia."
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-20">
        {/* Índice */}
        <nav aria-label="Contenido" className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">Contenido</p>
            <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1">
              {SECCIONES.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-white hover:text-tevesat-ink">
                    <s.icon size={16} className="shrink-0 text-tevesat-primary" />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="space-y-6 lg:col-span-9">
          {/* 1. Prestador */}
          <Seccion id="prestador" icon={Building2} title="Prestador del servicio">
            <p>
              {empresa.razonSocial} presta servicios de acceso a internet fijo, habilitado por el
              Ministerio de Tecnologías de la Información y las Comunicaciones (MinTIC) e inscrito en
              el Registro Único de TIC. Está sujeto a la regulación de la Comisión de Regulación de
              Comunicaciones (CRC) y a la vigilancia de la Superintendencia de Industria y Comercio (SIC).
            </p>
            <dl className="grid gap-3 sm:grid-cols-2">
              <Dato label="Razón social">{empresa.razonSocial}</Dato>
              <Dato label="NIT">{empresa.nit}</Dato>
              <Dato label="Sede principal">{empresa.direccion}</Dato>
              <Dato label="Municipios con servicio">{empresa.municipios.join(', ')}</Dato>
            </dl>
            <p className="pt-2 font-semibold text-tevesat-ink">Canales de atención</p>
            <div className="grid gap-3 sm:grid-cols-3">
              <a href={empresa.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-gray-200 p-4 hover:border-tevesat-primary/40">
                <MessagesSquare size={18} className="text-tevesat-primary" />
                <span>WhatsApp<br /><strong className="text-tevesat-ink">{empresa.whatsapp}</strong></span>
              </a>
              <a href={empresa.telefonoHref} className="flex items-center gap-3 rounded-2xl border border-gray-200 p-4 hover:border-tevesat-primary/40">
                <Phone size={18} className="text-tevesat-primary" />
                <span>Teléfono<br /><strong className="text-tevesat-ink">{empresa.telefono}</strong></span>
              </a>
              <a href={`mailto:${empresa.correo}`} className="flex items-center gap-3 rounded-2xl border border-gray-200 p-4 hover:border-tevesat-primary/40">
                <Mail size={18} className="text-tevesat-primary" />
                <span className="min-w-0">Correo<br /><strong className="break-all text-sm text-tevesat-ink xl:break-normal">{empresa.correo}</strong></span>
              </a>
            </div>
            <p className="flex items-start gap-2 text-sm">
              <MapPin size={16} className="mt-1 shrink-0 text-tevesat-primary" />
              Atención presencial en la sede principal: {empresa.direccion}.
            </p>
          </Seccion>

          {/* 2. PQR */}
          <Seccion
            id="pqr"
            icon={MessagesSquare}
            title="Derechos del usuario y PQR"
            norma="Régimen de Protección de los Derechos de los Usuarios – Res. CRC 5050 de 2016 · Ley 1755 de 2015"
          >
            <p>
              Puedes presentar peticiones, quejas, reclamos y sugerencias (PQRS) por la página web, por
              correo electrónico, por WhatsApp o de forma presencial en nuestra sede. Cada solicitud
              recibe un número de radicado para hacerle seguimiento.
            </p>
            <Lista
              items={[
                <><strong className="text-tevesat-ink">Petición:</strong> solicitud para obtener un servicio, información o ejercer un derecho del contrato.</>,
                <><strong className="text-tevesat-ink">Queja:</strong> inconformidad con la facturación, la forma en que se presta el servicio o la calidad de la atención.</>,
                <><strong className="text-tevesat-ink">Reclamo (recurso de reposición):</strong> inconformidad con una decisión de Belcom sobre una petición o queja, para que la aclare, modifique o revoque.</>,
                <><strong className="text-tevesat-ink">Recurso de apelación:</strong> se presenta junto con el de reposición para que la decisión la revise la Superintendencia de Industria y Comercio (SIC).</>,
                <><strong className="text-tevesat-ink">Sugerencia:</strong> propuesta para mejorar el servicio.</>,
              ]}
            />
            <div className="rounded-2xl border border-tevesat-primary/20 bg-tevesat-primary/5 p-5">
              <p className="font-semibold text-tevesat-ink">Tiempo de respuesta: hasta 15 días hábiles</p>
              <p className="mt-1 text-sm">
                Contados desde el día siguiente a la radicación, para peticiones, quejas, reclamos y
                recursos. Si excepcionalmente se necesita más tiempo, te lo informaremos antes de que
                venza el plazo. Las sugerencias se responden dentro de los 15 días calendario siguientes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/pqrs" className="inline-flex items-center gap-2 rounded-xl bg-tevesat-ink px-5 py-3 text-sm font-bold text-white hover:bg-tevesat-primary">
                Radicar una PQRS
                <ArrowRight size={16} />
              </Link>
              <a href={empresa.portalClientes} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-3 text-sm font-bold text-tevesat-ink hover:border-tevesat-primary">
                Portal de clientes
                <ExternalLink size={14} />
              </a>
            </div>
          </Seccion>

          {/* 3. Condiciones */}
          <Seccion id="condiciones" icon={FileText} title="Condiciones del servicio" norma="Ley 1341 de 2009 · Res. CRC 5050 de 2016">
            <Lista
              items={[
                'Belcom presta acceso a internet fijo por fibra óptica y por radioenlace. La velocidad anunciada es la máxima disponible del plan y puede variar según la capacidad de la red y las condiciones técnicas de la zona.',
                'Los precios de los planes se publican en pesos colombianos y no incluyen impuestos. Cualquier cambio de tarifa se informa con al menos 30 días de anticipación.',
                'Instalación en planes residenciales: $150.000, pago único. En planes empresariales depende de la viabilidad técnica.',
                'Router Wi-Fi: lo puedes comprar por $120.000 o alquilar por $10.000 al mes. El equipo alquilado es de Belcom y se devuelve al terminar el contrato.',
                'Los planes residenciales no tienen cláusula de permanencia mínima.',
                'Los planes no tienen límite de consumo de datos. En momentos de congestión, Belcom puede aplicar gestión de tráfico razonable para preservar la calidad para todos (ver Neutralidad de red).',
                'El servicio puede suspenderse por falta de pago, fraude o uso indebido de la red. Belcom te informará la causa y cómo restablecerlo.',
              ]}
            />
            <p className="text-sm">
              El contrato y los formatos del servicio están en{' '}
              <Link href="/documentos" className="font-semibold text-tevesat-primary underline-offset-4 hover:underline">Documentos</Link>.
              Para comparar planes de distintos operadores puedes usar el{' '}
              <Enlace href="https://comparador.crcom.gov.co/">comparador de la CRC</Enlace>.
            </p>
          </Seccion>

          {/* 4. Neutralidad */}
          <Seccion id="neutralidad" icon={Network} title="Neutralidad de red" norma="Ley 1450 de 2011, art. 56 · Res. CRC 3502 de 2011">
            <p>
              Belcom no bloquea, interfiere, discrimina ni restringe tu derecho a usar, enviar, recibir u
              ofrecer cualquier contenido, aplicación o servicio lícito en internet. Puedes conectar a tu
              servicio los equipos que elijas, siempre que sean legales y no dañen la red.
            </p>
            <Lista
              items={[
                'Solo se bloquea contenido por orden legal: material de abuso sexual infantil (Ley 679 de 2001) y sitios de juegos de azar no autorizados que ordene Coljuegos.',
                'La gestión de tráfico se usa únicamente ante congestión, de manera razonable y sin discriminar contenidos, aplicaciones o servicios.',
                'La prioridad de los planes de fibra (baja, media o alta) depende del plan contratado y no del contenido que consultes.',
                'Si quieres filtros o control parental en tu conexión, puedes solicitarlos por nuestros canales de atención.',
              ]}
            />
          </Seccion>

          {/* 5. Calidad */}
          <Seccion id="calidad" icon={Gauge} title="Calidad del servicio de internet" norma="Indicadores de calidad definidos por la CRC (Res. CRC 6890 de 2022)">
            <p>
              La calidad de la conexión no depende solo de la velocidad contratada. Estos son los
              indicadores con los que se mide:
            </p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Indicador</th>
                    <th className="px-4 py-3 font-semibold">Qué mide</th>
                    <th className="px-4 py-3 font-semibold">Recomendación</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {INDICADORES.map(([n, q, r]) => (
                    <tr key={n}>
                      <td className="px-4 py-3 font-semibold text-tevesat-ink">{n}</td>
                      <td className="px-4 py-3">{q}</td>
                      <td className="px-4 py-3">{r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="pt-2 font-semibold text-tevesat-ink">Factores que pueden limitar tu velocidad</p>
            <Lista items={FACTORES} />
            <p>
              Si tu velocidad es muy inferior a la contratada,{' '}
              <Link href="/speedtest" className="font-semibold text-tevesat-primary underline-offset-4 hover:underline">haz el test de velocidad</Link>{' '}
              y comunícate con soporte para revisar la red y el equipo instalado.
            </p>
          </Seccion>

          {/* 6. Menores */}
          <Seccion id="menores" icon={ShieldAlert} title="Protección de niños, niñas y adolescentes" norma="Ley 679 de 2001 · Decreto 1524 de 2002">
            <p>
              Belcom rechaza cualquier forma de explotación sexual de menores. Se compromete a prevenir,
              bloquear y denunciar el alojamiento o la publicación de contenido de abuso sexual infantil, y
              colabora con las autoridades para eliminarlo. Usar la conexión para acceder a este contenido
              es un delito y puede llevar a la suspensión del servicio y a acciones legales.
            </p>
            <p className="font-semibold text-tevesat-ink">Recomendaciones para padres y cuidadores</p>
            <Lista
              items={[
                'Acompaña y supervisa el uso de internet de los menores.',
                'Usa contraseñas seguras y restringe el acceso a contenido para adultos.',
                'Instala antivirus, antispam y control parental. Puedes pedirnos filtros adicionales para tu conexión.',
              ]}
            />
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
              <p className="font-semibold text-red-900">Denuncia el contenido de abuso sexual infantil</p>
              <p className="mt-1 text-sm text-red-900/80">
                Escríbenos a{' '}
                <a href={`mailto:${empresa.correoAbuso}`} className="font-semibold underline">{empresa.correoAbuso}</a>{' '}
                o usa los canales oficiales:
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {LINEAS_MENORES.map(([n, d, href]) => (
                <div key={n} className="rounded-2xl bg-gray-50 p-4 text-sm">
                  <p className="font-semibold text-tevesat-ink">{n}</p>
                  <p className="mt-1">{d}</p>
                  {href && <p className="mt-2"><Enlace href={href}>Ir al sitio</Enlace></p>}
                </div>
              ))}
            </div>
          </Seccion>

          {/* 7. Juegos de azar */}
          <Seccion id="juegos" icon={Dices} title="Juegos de azar no autorizados" norma="Ley 643 de 2001 · Decreto 175 de 2025 · Circular MinTIC 017 de 2025">
            <p>
              Belcom cumple las órdenes de bloqueo de Coljuegos sobre páginas y canales que ofrecen juegos
              de suerte y azar no autorizados en Colombia, y revisa periódicamente los listados para
              mantenerlas vigentes sin afectar sitios legítimos.
            </p>
            <p>
              No accedas ni participes en apuestas de sitios no autorizados: implican riesgos financieros y
              legales. Si un sitio legal quedó bloqueado por error, o uno ilegal sigue disponible, avísanos o
              escribe a <a href="mailto:info_seguridad@mintic.gov.co" className="font-semibold text-tevesat-primary">info_seguridad@mintic.gov.co</a>.
              Consulta los operadores autorizados en <Enlace href="https://www.coljuegos.gov.co/">coljuegos.gov.co</Enlace>.
            </p>
          </Seccion>

          {/* 8. Datos personales */}
          <Seccion id="datos" icon={Lock} title="Tratamiento de datos personales" norma="Ley 1581 de 2012 · Decreto 1377 de 2013 · Ley 1266 de 2008">
            <p>
              {empresa.razonSocial} (NIT {empresa.nit}) es responsable del tratamiento de tus datos. Los
              usa para prestar y facturar el servicio, atender PQRS, cumplir obligaciones legales, proteger
              la red y, solo si lo autorizas, enviarte información comercial. Sus bases de datos están
              inscritas en el Registro Nacional de Bases de Datos de la SIC.
            </p>
            <p className="font-semibold text-tevesat-ink">Tus derechos como titular</p>
            <Lista
              items={[
                'Conocer, actualizar y rectificar tus datos.',
                'Pedir la supresión de tus datos o revocar la autorización, salvo que exista un deber legal o contractual de conservarlos.',
                'Pedir prueba de la autorización que diste.',
                'Presentar quejas ante la Superintendencia de Industria y Comercio.',
              ]}
            />
            <div className="rounded-2xl bg-gray-50 p-5 text-sm">
              <p>
                Escribe a{' '}
                <a href={`mailto:${empresa.correoDatos}`} className="font-semibold text-tevesat-primary">{empresa.correoDatos}</a>{' '}
                o usa el formulario de PQRS. Las consultas se responden en máximo 10 días hábiles y los
                reclamos en máximo 15 días hábiles.
              </p>
            </div>
          </Seccion>

          {/* 9. Entidades */}
          <Seccion id="entidades" icon={Landmark} title="Entidades de regulación y control">
            <p>Organismos que regulan, vigilan y protegen a los usuarios del sector TIC en Colombia.</p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {ENTIDADES.map((e) => (
                <a
                  key={e.alt}
                  href={e.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={e.alt}
                  className="flex h-28 items-center justify-center rounded-2xl border border-gray-100 bg-white p-4 transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <img src={e.image} alt={e.alt} className="max-h-full max-w-full object-contain" loading="lazy" />
                </a>
              ))}
            </div>
          </Seccion>
        </div>
      </div>

      <Footer />
    </div>
  );
}
